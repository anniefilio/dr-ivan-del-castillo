const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../assets/cookie-consent.js'),'utf8');
const pluginSource=fs.readFileSync(path.join(__dirname,'../integrations/ivan-consent/assets/cookie-consent.js'),'utf8');
function browser({hostname='drcolumnavertebral.com',route='/',storageFails=false}={}) {
 const scripts=[],writes=[],events={},redirects=[];
 let removed=false,createdBanner=false;
 const document={
  head:{appendChild:s=>scripts.push(s.src)},
  body:{appendChild:()=>{createdBanner=true;}},
  createElement:tag=>{if(tag!=='script')createdBanner=true;return {};},
  addEventListener:(name,fn)=>{events[name]=fn;},
  set cookie(value){writes.push(value);}
 };
 const window={location:{hostname,href:'https://'+hostname+route,protocol:'https:',assign:url=>redirects.push(url)},localStorage:{removeItem:()=>{if(storageFails)throw Error('blocked');removed=true;}}};
 const run=()=>vm.runInNewContext(source,{window,document,Date,URL});
 run();
 return {window,scripts,writes,events,redirects,run,banner:()=>createdBanner,removed:()=>removed};
}
test('automatic measurement loads once on every public page type, including both thank-you pages',()=>{
 for(const hostname of ['drcolumnavertebral.com','www.drcolumnavertebral.com'])for(const route of ['/','/blog/degeneracion-discal/','/agendar-cita/','/agendar-cita/gracias/','/primera-consulta/gracias/','/cancelar-cita/']){
  const b=browser({hostname,route});b.run();
  assert.deepEqual(b.scripts,['https://www.googletagmanager.com/gtm.js?id=GTM-MQMHWNXK']);
  assert.equal(b.banner(),false);
  assert.equal(b.window['ga-disable-G-F9YPDKJ64X'],false);
  const first=b.window.dataLayer[0];assert.equal(first[0],'consent');assert.equal(first[1],'default');
  assert.equal(first[2].analytics_storage,'granted');assert.equal(first[2].ad_storage,'granted');assert.equal(first[2].ad_user_data,'granted');assert.equal(first[2].ad_personalization,'denied');
  assert.equal(b.window.dataLayer.filter(x=>x.event==='gtm.js').length,1);
  assert.equal(b.window.dataLayer.filter(x=>x.event==='ivan_analytics_consent_granted').length,1);
 }
});
test('old choice is retired without creating an acceptance cookie; storage failure cannot block GTM',()=>{
 for(const storageFails of [false,true]){
  const b=browser({storageFails});assert.equal(b.scripts.length,1);
  assert.ok(b.writes.length>0);assert.ok(b.writes.every(x=>x.includes('ivan_cookie_consent_v1=; Max-Age=0;')));
  assert.equal(b.removed(),!storageFails);
 }
});
test('preview and unrelated domains never load production measurement',()=>{
 for(const hostname of ['localhost','anniefilio.github.io','drcolumnavertebral.com.evil.invalid']){
  const b=browser({hostname});assert.equal(b.scripts.length,0);assert.equal(b.writes.length,0);assert.equal(b.window.IvanMeasurement.enabled,false);
 }
});
test('contact events contain only event names, never patient or URL data',()=>{
 const b=browser();
 for(const [href,label,event] of [['tel:+525500000000','Llamar','phone_click'],['https://wa.me/525500000000?text=private','WhatsApp','whatsapp_click'],['/agendar-cita/','Agendar cita','appointment_click']]){
  const link={getAttribute:()=>href,dataset:{},textContent:label};
  b.events.click({target:{closest:s=>s==='a[href]'?link:null}});
  assert.equal(JSON.stringify(b.window.dataLayer.at(-1)),JSON.stringify({event}));
 }
 const count=b.window.dataLayer.length;b.events.click({target:{closest:()=>null}});assert.equal(b.window.dataLayer.length,count);
});
test('cached preferences open privacy information without reintroducing the banner',()=>{
 const b=browser();let prevented=false;
 b.events.click({preventDefault:()=>{prevented=true;},target:{closest:s=>s==='[data-cookie-preferences]'?{}:null}});
 assert.equal(prevented,true);assert.deepEqual(b.redirects,['/privacidad/#cookies']);assert.equal(b.banner(),false);
});
test('static and WordPress loaders match, and Analytics remains exclusively managed by GTM',()=>{
 assert.equal(source,pluginSource);assert.ok(!source.includes('googletagmanager.com/gtag/js'));assert.ok(!source.includes("gtag('config'"));assert.ok(!source.includes('google-analytics.com'));
});
