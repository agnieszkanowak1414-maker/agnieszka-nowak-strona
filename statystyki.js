// Baner cookies i statystyki dla całej strony. Google Analytics ładuje się dopiero po zgodzie.
(function(){
  var GA_ID=''; // identyfikator pomiaru z Google Analytics, np. G-XXXXXXXXXX. Puste = statystyki wyłączone.
  var K='zgoda-cookies', wlaczone=false;

  function wlaczStatystyki(){
    if(!GA_ID||wlaczone) return;
    wlaczone=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    gtag('js',new Date());
    // Bez danych reklamowych. Cookies najwyżej 13 miesięcy (polityka prywatności: do 14).
    gtag('config',GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:34128000,cookie_update:false});
    var s=document.createElement('script');
    s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
    document.head.appendChild(s);
  }
  function wylaczStatystyki(){
    if(GA_ID) window['ga-disable-'+GA_ID]=true;
    var host=location.hostname, domeny=['','; domain='+host,'; domain=.'+host.replace(/^www\./,'')];
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();
      if(!/^_ga(_|$)/.test(n)) return;
      domeny.forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d;});
    });
    if(wlaczone) location.reload();
  }

  var box=document.createElement('div');
  box.id='cookies';
  box.setAttribute('role','dialog');
  box.setAttribute('aria-label','Pliki cookies');
  box.style.cssText='display:none;position:fixed;left:16px;right:16px;bottom:16px;z-index:999;max-width:560px;margin:0 auto;background:#FFFFFF;color:#3E1636;border-radius:22px;padding:20px 22px;box-shadow:0 18px 50px rgba(112,38,72,.15);font-size:16px;line-height:1.5';
  box.innerHTML='<p style="margin:0 0 14px">Strona używa plików cookies niezbędnych do działania. Za Twoją zgodą włączę też statystyki odwiedzin (Google Analytics, Microsoft Clarity). Więcej w <a href="/polityka-prywatnosci.html" style="color:#3E1636">polityce prywatności</a>.</p>'+
    '<div style="display:flex;flex-wrap:wrap;gap:10px">'+
    '<button type="button" id="cookies-tak" style="font:inherit;font-weight:600;padding:12px 20px;border-radius:999px;border:0;background:#F6C448;color:#702648;cursor:pointer">Akceptuję</button>'+
    '<button type="button" id="cookies-nie" style="font:inherit;font-weight:600;padding:12px 20px;border-radius:999px;border:1px solid #3E1636;background:transparent;color:#3E1636;cursor:pointer">Tylko niezbędne</button></div>';
  document.body.appendChild(box);

  // Przycisk „Ustawienia cookies” na dole strony, jeśli strona nie ma własnego.
  var ustaw=document.getElementById('cookies-ustaw');
  if(!ustaw){
    ustaw=document.createElement('button');
    ustaw.type='button'; ustaw.id='cookies-ustaw'; ustaw.textContent='Ustawienia cookies';
    ustaw.style.cssText='font:inherit;background:none;border:0;padding:8px 0;color:inherit;text-decoration:underline;cursor:pointer';
    (document.querySelector('footer .wrap')||document.querySelector('footer')||document.querySelector('main')||document.body).appendChild(ustaw);
  }

  function wybor(v){
    try{localStorage.setItem(K,v);}catch(x){}
    box.style.display='none';
    if(v==='tak') wlaczStatystyki(); else wylaczStatystyki();
  }
  var v=null; try{v=localStorage.getItem(K);}catch(x){}
  if(v==='tak') wlaczStatystyki(); else if(!v) box.style.display='block';
  document.getElementById('cookies-tak').addEventListener('click',function(){wybor('tak');});
  document.getElementById('cookies-nie').addEventListener('click',function(){wybor('nie');});
  ustaw.addEventListener('click',function(){box.style.display='block';});
})();
