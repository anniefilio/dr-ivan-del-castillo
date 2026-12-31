import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from '../supabase/functions/agenda/gateway.mjs';
const origin='https://drcolumnavertebral.com';
const env={BOOKING_PROVIDER:'google',BOOKING_ENABLED:'true',ALLOWED_ORIGINS:origin,SUPABASE_URL:'https://example.supabase.co',SUPABASE_SERVICE_ROLE_KEY:'server-only',
 BOOKING_SIGNING_SECRET:'fake-private-signing-secret-with-at-least-32-characters',TURNSTILE_SECRET_KEY:'fake',TURNSTILE_EXPECTED_HOSTNAME:'drcolumnavertebral.com',GOOGLE_SCHEDULE_REVIEWED:'true',
 GOOGLE_CLIENT_ID:'c',GOOGLE_CLIENT_SECRET:'s',GOOGLE_REFRESH_TOKEN:'r',GOOGLE_CALENDAR_ID:'ivan@example.invalid',GOOGLE_CALENDAR_BUSY_IDS:'["ivan@example.invalid"]'};
async function reserve(source,saving=async()=>true) {
 const future=new Date(Date.now()+3*86400000);future.setUTCHours(18,0,0,0);const start=future.toISOString(),day=start.slice(0,10),calls=[];
 const rpcOverride=async(name,args)=>{calls.push([name,args]);
  if(name==='agenda_google_source')return saving();
  if(name==='agenda_google_attempt')return {state:args.p_claim?'claimed':'new'};
  return ['agenda_blocked','agenda_google_candidates'].includes(name)?[]:true;};
 const handler=createHandler({env,rpcOverride,providerOverride:{availability:async()=>[start],book:async()=>'a'.repeat(64)},
  fetcher:async()=>Response.json({success:true,hostname:'drcolumnavertebral.com',action:'appointment'})});
 const req=(path,body)=>new Request('https://example.supabase.co/functions/v1/agenda/'+path,{method:body?'POST':'GET',headers:{Origin:origin,'Content-Type':'application/json','Idempotency-Key':crypto.randomUUID()},...(body?{body:JSON.stringify(body)}:{})});
 const slot=(await (await handler(req('availability?date='+day))).json()).slots[0];
 const response=await handler(req('appointments',{slotId:slot.id,privacyAccepted:true,humanToken:'t',patient:{name:'Prueba',surname:'Sistema',phone:'5512345678',email:'test@example.invalid'},...(source===undefined?{}:{source})}));
 return {status:response.status,body:await response.json(),calls,names:calls.map(c=>c[0]),saved:calls.find(c=>c[0]==='agenda_google_source')?.[1].p_source};
}
test('valid label is saved after the confirmation',async()=>{
 const r=await reserve('anuncio');assert.equal(r.status,200);assert.equal(r.saved,'anuncio');
 assert(r.names.indexOf('agenda_google_source')>r.names.indexOf('agenda_finish'));assert(!('source' in r.body));
});
test('old pages and altered labels still book, as sin_dato',async()=>{
 for(const bad of [undefined,'<script>',{a:1},'x'.repeat(500)]){const r=await reserve(bad);assert.equal(r.status,200);assert.equal(r.saved,'sin_dato');}
});
test('missing migration, failure or slow statistics never affect a confirmed booking',async()=>{
 const r=await reserve('google',async()=>{throw new Error('missing');});
 assert.equal(r.status,200);assert.equal(r.body.status,'confirmed');assert.equal(r.calls.filter(c=>c[0]==='agenda_finish').length,1);
 const began=Date.now(),slow=await reserve('google',()=>new Promise(()=>{}));assert.equal(slow.status,200);assert(Date.now()-began<4000);
});
