const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const coreCode=fs.readFileSync(path.join(__dirname,'../assets/booking-core.js'),'utf8');
const bookingCode=fs.readFileSync(path.join(__dirname,'../assets/booking.js'),'utf8');
const NOW=Date.parse('2026-11-30T16:00:00Z');
class FakeDate extends Date { constructor(...args){super(...(args.length?args:[NOW]));} static now(){return NOW;} }
function element(){return {events:{},children:[],hidden:false,disabled:false,dataset:{},textContent:'',value:'',checked:false,
 addEventListener(name,fn){this.events[name]=fn;},setAttribute(){},removeAttribute(){},setCustomValidity(){},
 append(child){this.children.push(child);},replaceChildren(){this.children=[];},querySelectorAll(){return this.children;},focus(){},reset(){},reportValidity(){return true;}};}
async function setup({status=200,payload,thanks='/agendar-cita/gracias/',privacy=true,networkError=false,analytics='granted'}={}){
 const nodes=new Map();const get=s=>{if(!nodes.has(s))nodes.set(s,element());return nodes.get(s);};
 const app=element();app.querySelector=get;app.dataset={bookingEndpoint:'https://example.supabase.co/functions/v1/agenda',bookingThanks:thanks,bookingHorizon:'60'};
 const fields={name:{value:'Prueba'},surname:{value:'Sistema'},phone:{value:'5512345678'},email:{value:'test@example.invalid'},privacy:{checked:privacy}};
 for(const value of Object.values(fields))value.setCustomValidity=()=>{};
 const form=get('[data-booking-form]');form.elements={namedItem:name=>fields[name]};form.querySelector=()=>get('submit');
 // Today (30 Nov) is never bookable: the agenda opens on the next clinic day, 1 Dec.
 const slot={id:'signed-test-slot',start:'2026-12-01T18:00:00.000Z'};const redirects=[],requests=[];
 const storage=new Map();
 const window={location:{href:'https://drcolumnavertebral.com/agendar-cita/',assign:url=>redirects.push(url)},sessionStorage:{setItem:(key,value)=>storage.set(key,value)},setTimeout,clearTimeout};
 const context=vm.createContext({window,document:{cookie:'ivan_cookie_consent_v1='+encodeURIComponent(JSON.stringify({version:2,analytics,expires:NOW+86400000})),querySelector:()=>app,createElement:element,head:element()},Date:FakeDate,Intl,URL,AbortController,crypto,console,
 fetch:async(url,options={})=>{requests.push({url,options});if(networkError && options.method==='POST')throw new TypeError('Network failure');return url.includes('/availability')?Response.json({date:'2026-12-01',timeZone:'America/Mexico_City',slots:[slot]}):Response.json(payload??{status:'confirmed',reference:'real-reference',slotId:slot.id,start:slot.start},{status});}});
 vm.runInContext(coreCode,context);vm.runInContext(bookingCode,context);await new Promise(setImmediate);
 const slots=get('[data-booking-slots]');assert.equal(slots.children.length,1);
 slots.events.click({target:{closest:selector=>selector==='[data-booking-slot]'?slots.children[0]:null}});
 await form.events.submit({preventDefault(){}});
 return {redirects,requests,form,nodes,storage,core:window.ClinicBookingCore};
}
test('only a verified response matching the selected slot redirects once',async()=>{
 const app=await setup();assert.deepEqual(app.redirects,['https://drcolumnavertebral.com/agendar-cita/gracias/']);
 await app.form.events.submit({preventDefault(){}});assert.equal(app.redirects.length,1);
 const posts=app.requests.filter(r=>r.options.method==='POST');assert.equal(posts.length,1);assert.equal(JSON.parse(posts[0].options.body).privacyAccepted,true);
 assert(!app.redirects[0].includes('test@'));
 assert.deepEqual(JSON.parse(app.storage.get('ivan_booking_confirmation_v1')),{version:1,expires:NOW+30*60*1000});
});
test('conflict, network errors, malformed success or wrong slot never redirect',async()=>{
 for(const options of [{networkError:true},{status:409},{status:503},{status:422},{payload:{status:'pending'}},{payload:{status:'confirmed',reference:'x',slotId:'other',start:'2026-11-30T18:00:00Z'}}]){const app=await setup(options);assert.equal(app.requests.filter(r=>r.options.method==='POST').length,1);assert.equal(app.redirects.length,0);assert.equal(app.storage.has('ivan_booking_confirmation_v1'),false);}
});
test('form privacy acceptance required and redirect restricted to same-origin thank-you path',async()=>{
 assert.equal((await setup({privacy:false})).requests.filter(r=>r.options.method==='POST').length,0);
 for(const thanks of ['https://evil.invalid/agendar-cita/gracias/','/otra/','/agendar-cita/gracias/?email=test@example.invalid','/agendar-cita/gracias/#x'])assert.equal((await setup({thanks})).redirects.length,0);
});

test('a confirmed booking redirects and measures without depending on an old cookie choice',async()=>{
 const app=await setup({analytics:'denied'});
 assert.deepEqual(app.redirects,['https://drcolumnavertebral.com/agendar-cita/gracias/']);
 assert.equal(app.storage.has('ivan_booking_confirmation_v1'),true);
});
