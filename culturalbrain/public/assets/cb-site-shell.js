/* Cultural Brain single navigation + locale controller; no external runtime dependencies. */
(function(){
 'use strict';
 var STORAGE_KEY='culturalbrain-lang';
 function qs(sel,root){return (root||document).querySelector(sel);}
 var header=null, nav=null, toggle=null;
 function routeGroup(){
   var p=location.pathname.replace(/\/+$/,'')||'/';
   if(p==='/research-center')return 'research';
   if(p==='/pricing')return 'plans';
   if(p==='/resources')return 'resources';
   if(p==='/how-it-works')return 'how';
   if(p.indexOf('/solutions/')===0||p==='/audience-research'||p==='/buyer-persona')return 'solutions';
   if(p==='/platform'&&location.hash==='#solutions')return 'solutions';
   if(p==='/platform'||p==='/cerebro'||p==='/sofia'||p==='/pulse'||p==='/learning-loop')return 'platform';
   return '';
 }
 function setLanguage(locale){
   var l=locale==='es'?'es':'en';
   document.documentElement.lang=l;
   if(document.body)document.body.classList.toggle('lang-es',l==='es');
   document.querySelectorAll('[data-cb-locale]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-cb-locale')===l));});
   var html=document.documentElement;
   var title=html.getAttribute('data-title-'+l);
   if(title)document.title=title;
   var meta=qs('meta[name="description"]');
   if(meta&&meta.getAttribute('data-description-'+l))meta.setAttribute('content',meta.getAttribute('data-description-'+l));
   document.querySelectorAll('[data-placeholder-en]').forEach(function(el){var v=el.getAttribute('data-placeholder-'+l);if(v!==null)el.setAttribute('placeholder',v);});
   document.querySelectorAll('[data-alt-en][data-alt-es]').forEach(function(img){img.setAttribute('alt',img.getAttribute('data-alt-'+l));});
   if(location.pathname==='/pricing'){
     [['name','Your name','Tu nombre'],['company','Your company','Tu empresa'],['email','Your email','Tu email']].forEach(function(a){var el=document.getElementById(a[0]);if(el)el.placeholder=l==='es'?a[2]:a[1];});
     var select=qs('#contact select');
     if(select&&select.options.length===4){
       var en=['Guided Product Demo','Cultural Brain for Teams','Cultural Brain for Agencies','Cultural Brain Enterprise'];
       var es=['Demo guiada de producto','Cultural Brain para equipos','Cultural Brain para agencias','Cultural Brain Enterprise'];
       Array.prototype.forEach.call(select.options,function(option,i){option.textContent=(l==='es'?es:en)[i];});
     }
   }
   try{localStorage.setItem(STORAGE_KEY,l)}catch(err){/* privacy mode */}
   document.dispatchEvent(new CustomEvent('cb:languagechange',{detail:{language:l}}));
 }
 function closeNav(){if(nav)nav.classList.remove('cb-site-open');if(toggle)toggle.setAttribute('aria-expanded','false');}
 function init(){
   header=qs('#cb-site-shell-header');
   nav=qs('[data-cb-site-nav]',header);
   toggle=qs('[data-cb-menu-toggle]',header);
   if(!header||!nav||!toggle)return;
   document.body.classList.add('cb-site-unified');
   function syncActive(){var active=routeGroup();header.querySelectorAll('[data-cb-nav-id]').forEach(function(a){if(a.dataset.cbNavId===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
   syncActive();
   window.addEventListener('hashchange',syncActive);
   var explore=qs('#cb-site-explore');
   if(!explore){
     explore=document.createElement('nav');
     explore.id='cb-site-explore';
     explore.className='cb-site-explore';
     explore.setAttribute('aria-label','Explore Cultural Brain capabilities / Explorar capacidades de Cultural Brain');
     explore.innerHTML='<div class="cb-site-explore-inner"><span class="cb-site-explore-label"><span data-lang="en">Explore</span><span data-lang="es">Explorá</span></span><div class="cb-site-explore-links"><a href="/research-center" data-cb-explore-route="/research-center">Research Center</a><a href="/cerebro" data-cb-explore-route="/cerebro">CEREBRO</a><a href="/sofia" data-cb-explore-route="/sofia">Sofía</a><a href="/pulse" data-cb-explore-route="/pulse">Pulse</a><a href="/learning-loop" data-cb-explore-route="/learning-loop">Learning Loop</a></div></div>';
     header.insertAdjacentElement('afterend',explore);
   }
   if(explore){
     var path=location.pathname.replace(/\/+$/,'')||'/';
     var links=qs('.cb-site-explore-links',explore);
     if(links&&!links.querySelector('[data-cb-explore-route="/learning-loop"]')){var learn=document.createElement('a');learn.href='/learning-loop';learn.setAttribute('data-cb-explore-route','/learning-loop');learn.textContent='Learning Loop';links.appendChild(learn);}
     explore.querySelectorAll('[data-cb-explore-route]').forEach(function(link){
       if(link.getAttribute('data-cb-explore-route')===path)link.setAttribute('aria-current','page');
       else link.removeAttribute('aria-current');
     });
   }
   var jobLinks=[["/audience-research","Audience research","Investigación de audiencias"],["/buyer-persona","Buyer personas","Buyer personas"]];
   [qs('.cb-site-explore-links'),qs('.cb-site-footer-nav')].forEach(function(container){if(!container)return;jobLinks.forEach(function(job){if(container.querySelector('a[href="'+job[0]+'"]'))return;var a=document.createElement('a');a.href=job[0];a.innerHTML='<span data-lang="en">'+job[1]+'</span><span data-lang="es">'+job[2]+'</span>';if(location.pathname.replace(/\/$/,'')===job[0])a.setAttribute('aria-current','page');container.appendChild(a);});});
   header.querySelectorAll('[data-cb-locale]').forEach(function(b){b.addEventListener('click',function(){setLanguage(b.getAttribute('data-cb-locale'));});});
   toggle.addEventListener('click',function(){var open=nav.classList.toggle('cb-site-open');toggle.setAttribute('aria-expanded',String(open));});
   nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeNav);});
   document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('cb-site-open')){closeNav();toggle.focus();}});
   document.addEventListener('click',function(e){if(header&&!header.contains(e.target))closeNav();});
   window.addEventListener('resize',function(){if(innerWidth>1160)closeNav();});
   var saved='en';try{saved=localStorage.getItem(STORAGE_KEY)||document.documentElement.lang||'en'}catch(err){saved=document.documentElement.lang||'en';}
   setLanguage(saved);
 }
 window.CBSiteShell={setLanguage:setLanguage,closeNavigation:closeNav};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
