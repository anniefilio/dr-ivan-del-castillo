const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'../assets',file),'utf8');
const NOW=Date.parse('2026-12-27T20:00:00Z');
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function element(){return {events:{},children:[],hidden:false,disabled:false,dataset:{},textContent:'',addEventListener(n,f){this.events[n]=f;},setAttribute(){},removeAttribute(){},
 append(c){this.children.push(c);},replaceChildren(){this.children=[];},querySelectorAll(){return this.children;},querySelector(){return element();},focus(){}};}
// open: days with times. failing: days that answer 503. slow: ms per day.
async function agenda({open=[],failing=[],slow={}}){
 class FakeDate extends Date{constructor(...a){super(...(a.length?a:[NOW]));}static now(){return NOW;}}
 const nodes=new Map(),get=s=>{if(!nodes.has(s))nodes.set(s,element());return nodes.get(s);};
 const app=element();app.querySelector=get;app.dataset={bookingEndpoint:'https://example.supabase.co/functions/v1/agenda',bookingHorizon:'60'};
 const asked=[];let active=0,peak=0;
 const window={location:{href:'https://drcolumnavertebral.com/agendar-cita/'},setTimeout,clearTimeout};
 const context=vm.createContext({window,document:{querySelector:()=>app,createElement:element,head:element()},Date:FakeDate,Intl,URL,AbortController,crypto,
  fetch:async(url,{signal})=>{
   const day=new URL(url).searchParams.get('date');asked.push(day);peak=Math.max(peak,++active);
   await wait(slow[day]??5);active--;
   if(signal.aborted)throw new Error('aborted');
   if(failing.includes(day))return new Response('{}',{status:503});
   return Response.json({date:day,timeZone:'America/Mexico_City',slots:open.includes(day)?[{id:'slot-'+day,start:day+'T23:00:00.000Z'}]:[]});
  }});
 vm.runInContext(read('booking-core.js'),context);vm.runInContext(read('booking.js'),context);
 return {asked,peak:()=>peak,slots:()=>get('[data-booking-slots]').children.map(b=>b.dataset.bookingSlot),
  title:()=>get('[data-booking-date]').textContent,status:()=>get('[data-booking-status]').textContent,
  pick:day=>get('[data-booking-days]').events.click({target:{closest:()=>({dataset:{bookingDay:day}})}})};
}
test('finds the first day with times, a few days at once, without asking for the whole calendar',async()=>{
 const app=await agenda({open:['2027-01-05','2027-01-06']});await wait(120);
 assert.deepEqual(app.slots(),['slot-2027-01-05']);assert.match(app.title(),/5 de enero/);
 assert.equal(app.peak(),4);assert(app.asked.length<=10);assert.match(app.status(),/próximo día con horarios/);
});
test('the earliest day wins even when a later day answers first',async()=>{
 const app=await agenda({open:['2026-12-29','2026-12-30'],slow:{'2026-12-28':40,'2026-12-29':60,'2026-12-30':1}});await wait(150);
 assert.deepEqual(app.slots(),['slot-2026-12-29']);
});
test('a failure after the first open day is ignored; a failure before it is reported',async()=>{
 const later=await agenda({open:['2026-12-28'],failing:['2026-12-29']});await wait(60);
 assert.deepEqual(later.slots(),['slot-2026-12-28']);
 const before=await agenda({open:['2026-12-30'],failing:['2026-12-29']});await wait(60);
 assert.deepEqual(before.slots(),[]);assert.match(before.status(),/No pudimos consultar/);
});
test('choosing a day during the search shows that day only',async()=>{
 const app=await agenda({open:['2027-01-05','2027-01-12'],slow:{'2026-12-28':50}});app.pick('2027-01-12');await wait(120);
 assert.deepEqual(app.slots(),['slot-2027-01-12']);assert.match(app.title(),/12 de enero/);
});
test('with no times anywhere it stops and offers the next search',async()=>{
 const app=await agenda({});await wait(200);
 assert.equal(app.asked.length,16);assert.match(app.status(),/No quedan horarios este día/);
});
