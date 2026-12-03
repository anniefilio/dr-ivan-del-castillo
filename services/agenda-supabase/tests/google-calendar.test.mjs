import { test } from 'node:test';
import assert from 'node:assert/strict';
import { googleConfiguration, googleSlotStarts, createGoogleProvider } from '../supabase/functions/agenda/google-calendar.mjs';
import { createHandler } from '../supabase/functions/agenda/gateway.mjs';
const now=Date.parse('2026-11-30T16:00:00Z');
const env={BOOKING_SIGNING_SECRET:'fake-private-signing-secret-with-at-least-32-characters',GOOGLE_CLIENT_ID:'fake-client',GOOGLE_CLIENT_SECRET:'fake-secret',GOOGLE_REFRESH_TOKEN:'fake-refresh',GOOGLE_CALENDAR_ID:'ivan@example.invalid',GOOGLE_CALENDAR_BUSY_IDS:JSON.stringify(['ivan@example.invalid','eleonor@example.invalid','docplanner@example.invalid','familia@example.invalid'])};
const start='2026-12-02T17:00:00.000Z',key='11111111-1111-4111-8111-111111111111';
const patient={name:'Prueba',surname:'Sistema',email:'test@example.invalid',phone:'5512345678'};
function fixture({busy={},missing,errors,insertFailure,mismatch,duplicate=false,tokenFailure=false,readEvent}={}) {
 const calls=[];let saved;
 const fetcher=async(url,options)=>{
  calls.push({url,options});
  if(url==='https://oauth2.googleapis.com/token')return tokenFailure?Response.json({error:'invalid_grant'},{status:400}):Response.json({access_token:'never-public-token',expires_in:3600});
  assert.equal(options.headers.Authorization,'Bearer never-public-token');
  if(url.endsWith('/freeBusy')) {
   const body=JSON.parse(options.body);assert.equal(body.items.length,4);
   return Response.json({calendars:Object.fromEntries(body.items.filter(({id})=>id!==missing).map(({id})=>[id,{busy:busy[id]||[],...(id===errors?{errors:[{reason:'notFound'}]}:{})}]))});
  }
  if(options.method==='POST') {
   saved=JSON.parse(options.body);if(insertFailure)throw new Error('network_after_send');
   if(duplicate)return Response.json({error:'duplicate'},{status:409});
   return Response.json(mismatch?{...saved,start:{dateTime:'2026-12-02T18:00:00Z'}}:saved);
  }
  return Response.json(readEvent??saved);
 };
 return {calls,provider:createGoogleProvider({env,fetcher,now:()=>now}),get saved(){return saved;}};
}
test('requires four explicit calendars, no primary alias and OAuth credentials',()=>{
 assert.equal(googleConfiguration(env).duration,60);
 for(const change of [{GOOGLE_CALENDAR_ID:'primary'},{GOOGLE_CALENDAR_BUSY_IDS:'[]'},{GOOGLE_REFRESH_TOKEN:''},{GOOGLE_CALENDAR_BUSY_IDS:JSON.stringify(Array(4).fill(env.GOOGLE_CALENDAR_ID))}])assert.throws(()=>googleConfiguration({...env,...change}));
});
test('60 minutes, weekdays, 24h lead time and 60-day horizon',()=>{
 const slots=googleSlotStarts('2026-12-02',now);assert.equal(slots.length,9);assert.equal(slots[0],start);assert.equal(slots.at(-1),'2026-12-03T01:00:00.000Z');
 assert.equal(googleSlotStarts('2026-12-22',now).length,9);assert.equal(googleSlotStarts('2027-01-29',now).length,9);
 for(const day of ['2026-12-05','2027-02-01','2026-02-30','2026-11-30'])assert.deepEqual(googleSlotStarts(day,now),[]);
 assert.equal(googleSlotStarts('2026-12-01',Date.parse('2026-11-30T18:30Z'))[0],'2026-12-01T19:00:00.000Z');
});
test('busy times on any calendar block overlaps, not exact boundaries',async()=>{
 const f=fixture({busy:{'familia@example.invalid':[{start,end:'2026-12-02T18:00:00Z'}],'docplanner@example.invalid':[{start:'2026-12-02T19:30:00Z',end:'2026-12-02T20:30:00Z'}]}});
 const slots=await f.provider.availability('2026-12-02');assert(!slots.includes(start));assert(slots.includes('2026-12-02T18:00:00.000Z'));assert(!slots.includes('2026-12-02T19:00:00.000Z'));assert(!slots.includes('2026-12-02T20:00:00.000Z'));
});
test('missing, inaccessible and malformed calendars fail closed',async()=>{
 for(const options of [{missing:'familia@example.invalid'},{errors:'eleonor@example.invalid'},{busy:{'familia@example.invalid':[{start:'bad',end:'bad'}]}}])await assert.rejects(fixture(options).provider.availability('2026-12-02'),{code:'provider_unavailable'});
});
test('verified confirmed event sends invitations and keeps credentials upstream',async()=>{
 const f=fixture(),ref=await f.provider.book(start,patient,key);assert.match(ref,/^[a-f0-9]{64}$/);assert.equal(f.saved.id,ref);assert.equal(f.saved.visibility,'private');assert.equal(f.saved.attendees[0].email,patient.email);assert.equal(f.saved.attendees[1].email,'info@drcolumnavertebral.com');assert.equal(f.saved.guestsCanSeeOtherGuests,false);assert.equal(f.saved.end.dateTime,'2026-12-02T18:00:00.000Z');assert.equal(f.calls.filter(c=>c.url.includes('oauth2')).length,1);assert(f.calls.some(c=>c.url.endsWith('?sendUpdates=all')));assert(!JSON.stringify(f.saved).includes(env.GOOGLE_CLIENT_SECRET));
});
test('conflicts, incorrect confirmation, OAuth failure and uncertainty never confirm',async()=>{
 await assert.rejects(fixture({busy:{[env.GOOGLE_CALENDAR_ID]:[{start,end:'2026-12-02T18:00:00Z'}]}}).provider.book(start,patient,key),{code:'slot_unavailable'});
 await assert.rejects(fixture({mismatch:true}).provider.book(start,patient,key),{code:'confirmation_unknown'});
 await assert.rejects(fixture({insertFailure:true}).provider.book(start,patient,key),{code:'provider_unavailable'});
 await assert.rejects(fixture({tokenFailure:true}).provider.availability('2026-12-02'),{code:'provider_unavailable'});
});
test('duplicate Google ID is verified, never inserted a second time',async()=>{
 const f=fixture({duplicate:true});assert.equal(await f.provider.book(start,patient,key),f.saved.id);assert.equal(f.calls.filter(c=>c.options.method==='POST'&&c.url.includes('/events?')).length,1);
});
test('Google gateway requires reviewed schedule and validates anti-bot host/action',async()=>{
 const origin='https://drcolumnavertebral.com';
 const req=(path,body)=>new Request('https://example.supabase.co/functions/v1/agenda/'+path,{method:body?'POST':'GET',headers:{Origin:origin,'Content-Type':'application/json','Idempotency-Key':key},...(body?{body:JSON.stringify(body)}:{})});
 const e={...env,BOOKING_PROVIDER:'google',BOOKING_ENABLED:'true',ALLOWED_ORIGINS:origin,SUPABASE_URL:'https://example.supabase.co',SUPABASE_SERVICE_ROLE_KEY:'server-only',BOOKING_SIGNING_SECRET:'test-secret-with-at-least-thirty-two-characters'};
 let calls=0;const providerOverride={availability:async()=>{calls++;return[];},book:async()=>{throw new Error('must_not_book');}};
 let handler=createHandler({env:e,providerOverride,rpcOverride:async()=>true});assert.equal((await handler(req('availability?date=2026-12-02'))).status,503);assert.equal(calls,0);
 const enabled={...e,TURNSTILE_SECRET_KEY:'fake-turnstile',TURNSTILE_EXPECTED_HOSTNAME:'drcolumnavertebral.com',GOOGLE_SCHEDULE_REVIEWED:'true'};
 for(const result of [{success:false},{success:true,hostname:'wrong.invalid',action:'appointment'},{success:true,hostname:'drcolumnavertebral.com',action:'wrong'}]) {
  handler=createHandler({env:enabled,providerOverride,rpcOverride:async(name)=>name==='agenda_google_attempt'?{state:'new'}:true,fetcher:async()=>Response.json(result)});
  const res=await handler(req('appointments',{slotId:'invalid',patient,privacyAccepted:true,humanToken:'fake-token'}));assert.equal(res.status,422);assert.equal((await res.json()).error,'human_verification_failed');
 }
});

test('only an explicitly cancelled or moved Google event releases a confirmed hold',async()=>{
 const id='a'.repeat(64);
 assert.equal(await fixture({readEvent:{id,status:'cancelled'}}).provider.reservationVacated(id,start),true);
 assert.equal(await fixture({readEvent:{id,status:'confirmed',start:{dateTime:'2026-12-02T18:00:00Z'},extendedProperties:{private:{bookingKey:id}}}}).provider.reservationVacated(id,start),true);
 for(const readEvent of [{id,status:'confirmed',start:{dateTime:start}},{id,status:'confirmed',start:{dateTime:'bad'}},{id:'other',status:'cancelled'}])assert.equal(await fixture({readEvent}).provider.reservationVacated(id,start),false);
});
