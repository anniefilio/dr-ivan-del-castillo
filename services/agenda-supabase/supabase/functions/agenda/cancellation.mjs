// Private, purpose-bound cancellation capability. Never log tokens.
const enc = new TextEncoder();
async function key(env,usage) {
 if (!env.BOOKING_SIGNING_SECRET || env.BOOKING_SIGNING_SECRET.length<32) throw new Error('not_configured');
 return crypto.subtle.importKey('raw',enc.encode(env.BOOKING_SIGNING_SECRET),{name:'HMAC',hash:'SHA-256'},false,[usage]);
}
const valid = p => p?.purpose==='cancel-google-v1' && /^[a-f0-9]{64}$/.test(p.reference) && /^[a-f0-9-]{36}$/.test(p.attempt) && Number.isFinite(Date.parse(p.start)) && p.expires===Date.parse(p.start);
export async function cancellationToken(env,reference,start,attempt) {
 const p={purpose:'cancel-google-v1',reference,start,attempt,expires:Date.parse(start)};
 if(!valid(p))throw new Error('invalid_cancellation');
 const value=btoa(JSON.stringify(p)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
 const bytes=new Uint8Array(await crypto.subtle.sign('HMAC',await key(env,'sign'),enc.encode(value)));
 return value+'.'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
}
export async function readCancellationToken(env,token,now=Date.now()) {
 if(typeof token!=='string'||token.length>1500)throw new Error('invalid_cancellation');
 const [value,sig,...rest]=token.split('.');
 if(!value||!/^[A-Za-z0-9_-]+$/.test(value)||!/^[a-f0-9]{64}$/.test(sig)||rest.length)throw new Error('invalid_cancellation');
 const bytes=new Uint8Array(sig.match(/../g).map(n=>parseInt(n,16)));
 if(!await crypto.subtle.verify('HMAC',await key(env,'verify'),bytes,enc.encode(value)))throw new Error('invalid_cancellation');
 const p=JSON.parse(atob(value.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-value.length%4)%4)));
 if(!valid(p)||p.expires<=now)throw new Error('expired_cancellation');
 return p;
}
export async function cancellationUrl(env,reference,start,attempt) {
 return 'https://drcolumnavertebral.com/cancelar-cita/#'+await cancellationToken(env,reference,start,attempt);
}
