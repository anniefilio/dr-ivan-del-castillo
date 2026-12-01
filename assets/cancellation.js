(function(){
 'use strict';
 const app=document.querySelector('[data-cancellation]');if(!app)return;
 const token=window.ClinicCancellationToken;delete window.ClinicCancellationToken;
 const status=app.querySelector('[role="status"]'),form=app.querySelector('form'),button=form.querySelector('button');
 let humanToken='',busy=false,widget=null;
 const endpoint='https://kpxchhavqhqwvsmzrbyo.supabase.co/functions/v1/agenda/cancellation';
 const message=text=>{status.textContent=text;};
 async function request(confirm){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),75000);
  try{const response=await fetch(endpoint,{method:'POST',credentials:'omit',cache:'no-store',signal:controller.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({token,confirm,...(confirm?{humanToken}:{})})});
   const body=await response.json();if(!response.ok)throw new Error(body.error||'unavailable');return body;
  }finally{clearTimeout(timeout);}
 }
 function cancelled(){form.hidden=true;app.dataset.state='cancelled';app.querySelector('h1').textContent='Tu cita ha sido cancelada';app.querySelector('.cancellation-return').textContent='Agendar otra cita';message('Gracias por avisarnos. Puedes elegir una nueva fecha cuando lo necesites.');}
 if(!token){message('Abre el enlace privado de cancelación incluido en la invitación de tu cita. Si no lo tienes, llama al 55 7533 9867.');return;}
 request(false).then(body=>{
  if(body.status==='cancelled'&&body.released===true){cancelled();return;}
  if(body.status!=='confirmed'||!Number.isFinite(Date.parse(body.start)))throw new Error();
  app.querySelector('[data-cancel-date]').hidden=false;app.querySelector('[data-cancel-date]').textContent=new Intl.DateTimeFormat('es-MX',{dateStyle:'full',timeStyle:'short',timeZone:'America/Mexico_City'}).format(new Date(body.start));
  message('¿Deseas cancelar esta cita? Seguirá confirmada hasta que lo indiques.');form.hidden=false;
  const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
  script.onload=()=>{widget=window.turnstile.render(app.querySelector('[data-cancel-human]'),{sitekey:'0x4AAAAAAGbiKEQ4cfsSH4Dr',action:'cancellation',callback:t=>{humanToken=t;},'expired-callback':()=>{humanToken='';},'error-callback':()=>{humanToken='';message('No pudimos verificar la solicitud. Recarga el enlace o llama al consultorio.');}});};
  script.onerror=()=>message('No pudimos cargar la verificación. Recarga el enlace o llama al consultorio.');document.head.append(script);
 }).catch(()=>message('No pudimos comprobar esta cita. El enlace puede haber vencido o la cita puede haber cambiado. Llama al 55 7533 9867; no se ha solicitado una cancelación desde esta página.'));
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(busy)return;if(!humanToken){message('Completa la verificación antes de cancelar.');return;}
  busy=true;button.disabled=true;message('Comprobando la cancelación…');
  try{const body=await request(true);if(body.status!=='cancelled'||body.released!==true)throw new Error();cancelled();}
  catch{humanToken='';if(widget!==null)window.turnstile?.reset(widget);button.disabled=false;message('No pudimos verificar todos los pasos de la cancelación. Puedes pulsar de nuevo para comprobarla sin crear otra cita, o llamar al 55 7533 9867.');}
  finally{busy=false;}
 });
})();
