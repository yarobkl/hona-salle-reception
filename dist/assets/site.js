'use strict';
const doc=document;
const cfg=Object.freeze({whatsapp:'33744797773',ga4:'',videos:[]});
const query=(s)=>doc.querySelector(s);
const toggle=query('.nav-toggle'),menu=query('#primary');
function nav(open){menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');}
toggle.addEventListener('click',()=>nav(toggle.getAttribute('aria-expanded')!=='true'));
menu.addEventListener('click',e=>{if(e.target.closest('a'))nav(false);});
doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){nav(false);toggle.focus();}});
const form=query('#booking'), date=form.elements.date;
const localDate=()=>{const t=new Date();return [t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-');};
date.min=localDate();
form.addEventListener('submit',e=>{
  e.preventDefault();
  date.min=localDate();
  if(!form.reportValidity())return;
  const [y,m,d]=date.value.split('-');
  const msg=['Bonjour HONA, je souhaite demander un devis et vérifier une disponibilité.','Événement : '+form.elements.event.value,'Date souhaitée : '+d+'/'+m+'/'+y,'Nombre d’invités : '+form.elements.guests.value,'Merci !'].join('\n');
  track('booking_whatsapp_click','formulaire');
  window.location.assign('https://wa.me/'+cfg.whatsapp+'?text='+encodeURIComponent(msg));
});
doc.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{form.elements.event.value=a.dataset.kind;}));
doc.querySelectorAll('[data-track]').forEach(a=>a.addEventListener('click',()=>track(a.dataset.track,a.dataset.position)));
const videos=query('#videos');
cfg.videos.forEach(({src,poster,label})=>{const v=doc.createElement('video');v.src=src;v.poster=poster||'';v.controls=true;v.playsInline=true;v.preload='none';v.setAttribute('aria-label',label||'Vidéo de la salle HONA');videos.append(v);v.addEventListener('play',()=>track('venue_video_play','inspiration'),{once:true});});
videos.hidden=!cfg.videos.length;
const consent=query('#consent'),settings=query('#cookie-settings'),key='hona-analytics-choice';
const validTag=/^G-[A-Z0-9]+$/.test(cfg.ga4);
let consentState='',analyticsLoaded=false;
try{consentState=localStorage.getItem(key)||'';}catch{}
function track(event,position){if(analyticsLoaded&&consentState==='allow')window.gtag('event',event,{cta_position:position});}
function initAnalytics(){
  if(analyticsLoaded||!validTag||consentState!=='allow')return;
  analyticsLoaded=true;window['ga-disable-'+cfg.ga4]=false;
  window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};
  window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('js',new Date());
  window.gtag('config',cfg.ga4,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:true});
  const tag=doc.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+cfg.ga4;doc.head.append(tag);
}
if(validTag){
 settings.hidden=false;
 consent.hidden=!!consentState;
 initAnalytics();
 settings.addEventListener('click',()=>{consent.hidden=false;query('#consent-deny').focus();});
 for(const choice of ['allow','deny']){
  query('#consent-'+choice).addEventListener('click',()=>{
   consentState=choice;try{localStorage.setItem(key,choice);}catch{}
   if(choice==='allow'){window['ga-disable-'+cfg.ga4]=false;if(analyticsLoaded)window.gtag('consent','update',{analytics_storage:'granted'});else initAnalytics();}
   else if(analyticsLoaded){window['ga-disable-'+cfg.ga4]=true; for(const part of doc.cookie.split(';')){const name=part.split('=')[0].trim();if(/^_ga($|_)/.test(name)){doc.cookie=name+'=; Max-Age=0; Path=/';doc.cookie=name+'=; Max-Age=0; Path=/; Domain='+location.hostname;}}}
   consent.hidden=true;
  });
 }
}
