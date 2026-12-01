import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cancellationToken,readCancellationToken} from '../supabase/functions/agenda/cancellation.mjs';
import {createGoogleProvider} from '../supabase/functions/agenda/google-calendar.mjs';
import {createHandler} from '../supabase/functions/agenda/gateway.mjs';
const reference='a'.repeat(64),attempt='11111111-1111-4111-8111-111111111111',start='2099-12-03T00:00:00.000Z';
const env={BOOKING_SIGNING_SECRET:'test-private-signing-secret-with-more-than-32-characters',GOOGLE_CLIENT_ID:'fake',GOOGLE_CLIENT_SECRET:'fake',GOOGLE_REFRESH_TOKEN:'fake',GOOGLE_CALENDAR_ID:'doctor@example.invalid',GOOGLE_CALENDAR_BUSY_IDS:JSON.stringify(['doctor@example.invalid','a@example.invalid','b@example.invalid','c@example.invalid']),BOOKING_PROVIDER:'google',BOOKING_ENABLED:'false',ALLOWED_ORIGINS:'https://drcolumnavertebral.com',SUPABASE_URL:'https://example.invalid',SUPABASE_SERVICE_ROLE_KEY:'fake',TURNSTILE_SECRET_KEY:'fake',TURNSTILE_EXPECTED_HOSTNAME:'drcolumnavertebral.com',GOOGLE_SCHEDULE_REVIEWED:'true'};
test('cancellation capabilities reject tampering, expired, wrong key and slot tokens',async()=>{
 const token=await cancellationToken(env,reference,start,attempt);
 assert.equal((await readCancellationToken(env,token)).reference,reference);
 for(const bad of [token.slice(0,-1)+(token.endsWith('0')?'1':'0'),'bad',token+'.extra'])await assert.rejects(readCancellationToken(env,bad));
 await assert.rejects(readCancellationToken({...env,BOOKING_SIGNING_SECRET:'another-private-signing-secret-with-32-characters'},token));
 await assert.rejects(readCancellationToken(env,token,Date.parse(start)));
 const slot=btoa(JSON.stringify({start,exp:Date.parse(start)}));await assert.rejects(readCancellationToken(env,slot+'.'+'0'.repeat(64)));
});
function googleFixture({declined=false,changed=false,foreign=false,deleteFailure=false,unverified=false}={}){
 let removed=false;const calls=[];
 const fetcher=async(url,options={})=>{
  calls.push({url,method:options.method||'GET'});
  if(url.includes('oauth2'))return Response.json({access_token:'fake-access',expires_in:3600});
  if(options.method==='DELETE'){if(deleteFailure)return Response.json({error:'failed'},{status:500});removed=true;return new Response(null,{status:204});}
  return Response.json({id:reference,status:removed&&!unverified?'cancelled':'confirmed',start:{dateTime:changed?'2099-12-04T00:00:00Z':start},extendedProperties:{private:{source:foreign?'other':'ivan-website',bookingKey:reference}},attendees:[{responseStatus:declined?'declined':'accepted'}]});
 };
 return {calls,provider:createGoogleProvider({env,fetcher})};
}
test('declining does not cancel; preview never mutates Google',async()=>{
 const f=googleFixture({declined:true});assert.equal((await f.provider.manageCancellation(reference,start,false)).status,'confirmed');assert(!f.calls.some(c=>c.method==='DELETE'));
});
test('confirmation deletes organizer event, notifies guests and verifies cancelled status',async()=>{
 const f=googleFixture();assert.equal((await f.provider.manageCancellation(reference,start,true)).status,'cancelled');assert(f.calls.some(c=>c.method==='DELETE'&&c.url.endsWith('sendUpdates=all')));
});
test('rescheduled, foreign, failed or unverified deletions never claim cancellation',async()=>{
 for(const opts of [{changed:true},{foreign:true},{deleteFailure:true},{unverified:true}])await assert.rejects(googleFixture(opts).provider.manageCancellation(reference,start,true));
});
const req=body=>new Request('https://example.invalid/agenda/cancellation',{method:'POST',headers:{Origin:env.ALLOWED_ORIGINS,'Content-Type':'application/json'},body:JSON.stringify(body)});
test('gateway releases exact application attempt only after verified Google cancellation',async()=>{
 const token=await cancellationToken(env,reference,start,attempt),calls=[];
 const handler=createHandler({env,fetcher:async()=>Response.json({success:true,hostname:env.TURNSTILE_EXPECTED_HOSTNAME,action:'cancellation'}),providerOverride:{manageCancellation:async(r,s,confirm)=>{calls.push({r,s,confirm});return {status:confirm?'cancelled':'confirmed',start:s};}},rpcOverride:async(name,args)=>{calls.push({name,args});return true;}});
 let res=await handler(req({token,confirm:false}));assert.equal(res.status,200);assert(!calls.some(c=>c.name==='agenda_google_cancel'));
 res=await handler(req({token,confirm:true,humanToken:'fake'}));assert.equal(res.status,200);assert.equal((await res.json()).released,true);
 assert.deepEqual(calls.find(c=>c.name==='agenda_google_cancel').args,{p_key:attempt,p_reference:reference,p_slot:start});
});
test('invalid token, bot failure and provider error cannot release application holds',async()=>{
 const token=await cancellationToken(env,reference,start,attempt);
 for(const kind of ['token','bot','provider']){
  let releases=0;const handler=createHandler({env,fetcher:async()=>Response.json({success:kind!=='bot',hostname:env.TURNSTILE_EXPECTED_HOSTNAME,action:'cancellation'}),providerOverride:{manageCancellation:async()=>{throw new Error('provider-failure');}},rpcOverride:async name=>{if(name==='agenda_google_cancel')releases++;return true;}});
  const res=await handler(req({token:kind==='token'?'invalid':token,confirm:true,humanToken:'fake'}));assert.notEqual(res.status,200);assert.equal(releases,0);
 }
});
test('database release failure never reports a completed cancellation',async()=>{
 const token=await cancellationToken(env,reference,start,attempt);
 const handler=createHandler({env,fetcher:async()=>Response.json({success:true,hostname:env.TURNSTILE_EXPECTED_HOSTNAME,action:'cancellation'}),providerOverride:{manageCancellation:async()=>({status:'cancelled',start})},rpcOverride:async name=>name!=='agenda_google_cancel'});
 const res=await handler(req({token,confirm:true,humanToken:'fake'}));assert.equal(res.status,503);assert.equal((await res.json()).error,'cancellation_release_pending');
});
test('real bookings get a short link that maps back to the exact Google event',async()=>{
 const key='3f2a1b4c-5d6e-4f70-8a9b-0c1d2e3f4a5b',slot='2026-12-22T17:00:00.000Z';
 const ref=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))),b=>b.toString(16).padStart(2,'0')).join('');
 const token=await cancellationToken(env,ref,slot,key);
 assert(token.length<=93,`token too long: ${token.length}`);
 assert.match(token,/^[A-Za-z0-9_-]{1,1400}\.[a-f0-9]{64}$/);
 const p=await readCancellationToken(env,token,Date.parse('2026-12-01T00:00:00Z'));
 assert.deepEqual([p.reference,p.start,p.attempt],[ref,slot,key]);
 await assert.rejects(readCancellationToken(env,token.replace(/^./,c=>c==='A'?'B':'A'),Date.parse('2026-12-01T00:00:00Z')));
});
