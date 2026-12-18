/* THERAFIX - shared: accessibility menu, consent + analytics (GA4 / Meta Pixel), click tracking */
(function(){
var GA_ID = 'G-QP5V80DVWT';      // Google Analytics 4, e.g. 'G-XXXXXXXXXX'
var PX_ID = '1818220848685073';      // Meta Pixel, e.g. '1234567890'

var d=document, root=d.documentElement, LS=window.localStorage;
function get(k){try{return LS.getItem(k)}catch(e){return null}}
function set(k,v){try{v===null?LS.removeItem(k):LS.setItem(k,v)}catch(e){}}
var base=(d.currentScript&&d.currentScript.src||'').replace(/js\/site\.js.*$/,'');

/* ---------- styles ---------- */
var css=''+
'.skip{position:absolute;top:-60px;right:12px;background:#fff;color:#2f3350;padding:10px 16px;border-radius:10px;z-index:100;font-weight:700;text-decoration:none}.skip:focus{top:10px}'+
':focus-visible{outline:3px solid #f5b041!important;outline-offset:2px}'+
'.a11y-btn{position:fixed;right:16px;bottom:18px;width:50px;height:50px;border-radius:50%;background:#2f3350;border:2px solid #fff;box-shadow:0 6px 18px #0004;z-index:30;cursor:pointer;display:grid;place-items:center;padding:0}'+
'.a11y-btn svg{width:28px;height:28px;fill:#fff}'+
'.a11y-pan{position:fixed;right:16px;bottom:78px;width:300px;max-width:calc(100% - 32px);max-height:calc(100vh - 110px);overflow:auto;background:#fff;color:#23263a;border-radius:20px;box-shadow:0 20px 50px #0005;z-index:31;padding:16px;font-family:Heebo,Arial,sans-serif;direction:rtl}'+
'.a11y-pan[hidden]{display:none}'+
'.a11y-pan h2{font-size:18px;margin:0 0 10px;color:#3E4265}'+
'.a11y-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
'.a11y-grid button{font:inherit;font-size:14px;font-weight:700;color:#3E4265;background:#ECEDF8;border:2px solid transparent;border-radius:12px;padding:10px 6px;cursor:pointer;min-height:56px}'+
'.a11y-grid button[aria-pressed=true]{border-color:#3E4265;background:#dfe1f5}'+
'.a11y-grid button span{display:block;font-size:18px}'+
'.a11y-foot{display:flex;justify-content:space-between;align-items:center;margin-top:12px;font-size:14px}'+
'.a11y-foot a{color:#3E4265;font-weight:700}'+
'.a11y-foot button{font:inherit;font-size:14px;background:none;border:0;color:#b42318;font-weight:700;cursor:pointer}'+
'html.a11y-contrast{filter:contrast(1.4)}html.a11y-gray{filter:grayscale(1)}html.a11y-contrast.a11y-gray{filter:contrast(1.4) grayscale(1)}'+
'html.a11y-links a{text-decoration:underline!important;text-underline-offset:3px;outline:2px dashed #f5b041;outline-offset:2px}'+
'html.a11y-font body,html.a11y-font body *{font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.02em}'+
'html.a11y-still *,html.a11y-still *:before,html.a11y-still *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'+
'html.a11y-still .reveal{opacity:1!important;transform:none!important}'+
'.consent{position:fixed;right:12px;left:12px;bottom:12px;max-width:560px;margin:0 auto;background:#2f3350;color:#fff;border-radius:18px;padding:14px 16px;z-index:40;box-shadow:0 12px 34px #0006;font-family:Heebo,Arial,sans-serif;font-size:14.5px;direction:rtl}'+
'.consent p{margin:0 0 10px}.consent a{color:#c9ccf0}'+
'.consent div{display:flex;gap:8px}.consent button{font:inherit;font-weight:800;border:0;border-radius:999px;padding:9px 18px;cursor:pointer}'+
'.consent .ok{background:#9FA4DB;color:#2f3350}.consent .no{background:transparent;color:#fff;border:1px solid #ffffff55}'+
'@media (max-width:820px){.a11y-btn{bottom:74px;width:44px;height:44px}.a11y-btn svg{width:24px;height:24px}.a11y-pan{bottom:126px}.consent{bottom:70px}}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);

/* ---------- accessibility menu ---------- */
var main=d.querySelector('main')||d.querySelector('section');
if(main&&!main.id)main.id='content';
var skip=d.createElement('a');skip.className='skip';skip.href='#'+(main?main.id:'');skip.textContent='דלג לתוכן הראשי';
d.body.insertBefore(skip,d.body.firstChild);

var OPTS=[['zoom','גודל טקסט','A+'],['contrast','ניגודיות גבוהה','◐'],['gray','גווני אפור','▦'],['links','הדגשת קישורים','🔗'],['font','גופן קריא','Aa'],['still','עצירת אנימציות','⏸']];
var btn=d.createElement('button');btn.className='a11y-btn';btn.type='button';btn.setAttribute('aria-label','תפריט נגישות');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','a11yPan');
btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M19 9.2c-2.2.5-4.4.8-7 .8s-4.8-.3-7-.8l-.5 1.9c1.9.5 3.8.8 5.5.9V14l-2 7.2 1.9.6L12 15.6l2.1 6.2 1.9-.6-2-7.2v-2c1.7-.1 3.6-.4 5.5-.9z"/></svg>';
var pan=d.createElement('div');pan.className='a11y-pan';pan.id='a11yPan';pan.hidden=true;pan.setAttribute('role','dialog');pan.setAttribute('aria-label','הגדרות נגישות');
var h='<h2>נגישות</h2><div class="a11y-grid">';
OPTS.forEach(function(o){h+='<button type="button" data-o="'+o[0]+'" aria-pressed="false"><span aria-hidden="true">'+o[2]+'</span>'+o[1]+'<em class="lv" style="font-style:normal"></em></button>'});
h+='</div><div class="a11y-foot"><a href="'+base+'accessibility.html">הצהרת נגישות</a><button type="button" class="rst">איפוס</button></div>';
pan.innerHTML=h;d.body.appendChild(btn);d.body.appendChild(pan);

var S={};try{S=JSON.parse(get('a11y')||'{}')||{}}catch(e){S={}}
function apply(){
 ['contrast','gray','links','font','still'].forEach(function(k){root.classList.toggle('a11y-'+k,!!S[k])});
 var z=S.zoom||0;d.body.style.zoom=z?String(1+z*0.15):'';
 pan.querySelectorAll('[data-o]').forEach(function(b){var k=b.getAttribute('data-o'),on=k==='zoom'?!!z:!!S[k];b.setAttribute('aria-pressed',on?'true':'false');if(k==='zoom')b.querySelector('.lv').textContent=z?' ('+(100+z*15)+'%)':''});
 set('a11y',JSON.stringify(S));
}
pan.addEventListener('click',function(e){var b=e.target.closest('[data-o]');if(b){var k=b.getAttribute('data-o');if(k==='zoom'){S.zoom=((S.zoom||0)+1)%3}else{S[k]=!S[k]}apply()}
 if(e.target.closest('.rst')){S={};apply()}});
function open(o){pan.hidden=!o;btn.setAttribute('aria-expanded',o?'true':'false');if(o)pan.querySelector('button').focus()}
btn.addEventListener('click',function(e){e.stopPropagation();open(pan.hidden)});
d.addEventListener('click',function(e){if(!pan.hidden&&!pan.contains(e.target)&&e.target!==btn)open(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pan.hidden){open(false);btn.focus()}});
apply();
window.a11yStill=function(){return !!S.still};

/* ---------- analytics (only after consent, only if IDs set) ---------- */
function loadTrackers(){
 if(GA_ID){var s=d.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;d.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID)}
 if(PX_ID){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,d,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',PX_ID);fbq('track','PageView')}
}
window.track=function(name,params){
 try{if(window.gtag)gtag('event',name,params||{})}catch(e){}
 try{if(window.fbq){if(name==='booking_click')fbq('track','Schedule');else if(name==='whatsapp_click')fbq('track','Contact');else fbq('trackCustom',name,params||{})}}catch(e){}
};
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var u=a.href;
 if(u.indexOf('dibs-app.com')>-1)track('booking_click',{location:(a.className||'link')});
 else if(u.indexOf('wa.me')>-1)track('whatsapp_click',{location:(a.className||'link')});
 else if(u.indexOf('waze.com')>-1||u.indexOf('google.com/maps')>-1)track('directions_click')},true);

if(GA_ID||PX_ID){
 var c=get('consent');
 if(c==='yes')loadTrackers();
 else if(c!=='no'){
  var bx=d.createElement('div');bx.className='consent';bx.setAttribute('role','region');bx.setAttribute('aria-label','הודעת עוגיות');
  bx.innerHTML='<p>האתר משתמש בעוגיות לסטטיסטיקת ביקורים ולמדידת פרסום. <a href="'+base+'privacy.html">מדיניות פרטיות</a></p><div><button class="ok" type="button">מאשר/ת</button><button class="no" type="button">לא, תודה</button></div>';
  d.body.appendChild(bx);
  bx.querySelector('.ok').onclick=function(){set('consent','yes');bx.remove();loadTrackers()};
  bx.querySelector('.no').onclick=function(){set('consent','no');bx.remove()};
 }
}
})();
