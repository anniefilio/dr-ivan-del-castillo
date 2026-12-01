// Private, purpose-bound cancellation capability. Never log tokens.
const enc = new TextEncoder();
async function key(env,usage) {
 if (!env.BOOKING_SIGNING_SECRET || env.BOOKING_SIGNING_SECRET.length<32) throw new Error('not_configured');
 return crypto.subtle.importKey('raw',enc.encode(env.BOOKING_SIGNING_SECRET),{name:'HMAC',hash:'SHA-256'},false,[usage]);
}
const UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const valid = p => p?.purpose==='cancel-google-v1' && /^[a-f0-9]{64}$/.test(p.reference) && /^[a-f0-9-]{36}$/.test(p.attempt) && Number.isFinite(Date.parse(p.start)) && p.expires===Date.parse(p.start);
const b64 = bytes => btoa(String.fromCharCode(...bytes)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
const unb64 = value => Uint8Array.from(atob(value.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-value.length%4)%4)),c=>c.charCodeAt(0));
const hex = bytes => Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
// The Google event ID is SHA-256 of the attempt key (see google-calendar.mjs).
const referenceFor = async attempt => hex(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(attempt))));
// Compact v2 payload: 16-byte attempt UUID + 5-byte start (Unix seconds). The
// reference is recomputed from the attempt, so the link stays short.
function packV2(attempt,start) {
 const seconds=Date.parse(start)/1000;
 if(!UUID.test(attempt)||!Number.isInteger(seconds)||seconds<0||seconds>=2**40||new Date(seconds*1000).toISOString()!==start)return null;
 const bytes=new Uint8Array(21);
 attempt.replace(/-/g,'').match(/../g).forEach((n,i)=>{bytes[i]=parseInt(n,16);});
 for(let i=0,s=seconds;i<5;i++){bytes[20-i]=s%256;s=Math.floor(s/256);}
 return bytes;
}
function unpackV2(bytes) {
 const h=hex(bytes.slice(0,16));
 let seconds=0;for(let i=16;i<21;i++)seconds=seconds*256+bytes[i];
 return {attempt:`${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`,start:new Date(seconds*1000).toISOString()};
}
const signedV2 = value => enc.encode('cancel-google-v2.'+value);
export async function cancellationToken(env,reference,start,attempt) {
 const p={purpose:'cancel-google-v1',reference,start,attempt,expires:Date.parse(start)};
 if(!valid(p))throw new Error('invalid_cancellation');
 const packed=packV2(attempt,start);
 if(packed && await referenceFor(attempt)===reference){
  const value=b64(packed);
  return value+'.'+hex(new Uint8Array(await crypto.subtle.sign('HMAC',await key(env,'sign'),signedV2(value))));
 }
 const value=btoa(JSON.stringify(p)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
 return value+'.'+hex(new Uint8Array(await crypto.subtle.sign('HMAC',await key(env,'sign'),enc.encode(value))));
}
export async function readCancellationToken(env,token,now=Date.now()) {
 if(typeof token!=='string'||token.length>1500)throw new Error('invalid_cancellation');
 const [value,sig,...rest]=token.split('.');
 if(!value||!/^[A-Za-z0-9_-]+$/.test(value)||!/^[a-f0-9]{64}$/.test(sig)||rest.length)throw new Error('invalid_cancellation');
 const bytes=new Uint8Array(sig.match(/../g).map(n=>parseInt(n,16)));
 let p;
 if(value.length===28){
  if(!await crypto.subtle.verify('HMAC',await key(env,'verify'),bytes,signedV2(value)))throw new Error('invalid_cancellation');
  const {attempt,start}=unpackV2(unb64(value));
  p={purpose:'cancel-google-v1',reference:await referenceFor(attempt),start,attempt,expires:Date.parse(start)};
 } else {
  // Links issued before the compact format keep working.
  if(!await crypto.subtle.verify('HMAC',await key(env,'verify'),bytes,enc.encode(value)))throw new Error('invalid_cancellation');
  p=JSON.parse(new TextDecoder().decode(unb64(value)));
 }
 if(!valid(p)||p.expires<=now)throw new Error('expired_cancellation');
 return p;
}
export async function cancellationUrl(env,reference,start,attempt) {
 return 'https://drcolumnavertebral.com/cancelar-cita/#'+await cancellationToken(env,reference,start,attempt);
}
