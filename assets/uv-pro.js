(function(){var en=document.documentElement.lang=='en',b=document.body,P=location.pathname.indexOf('/en/')>-1?'../':'';
var L=en?[['News','news.html'],['Admission','admission.html'],['Faculties','faculties.html'],['Contact','contact.html']]:[['الأخبار','news.html'],['القبول','admission.html'],['الكليات','faculties.html'],['تواصل معنا','contact.html']];
var t=document.createElement('div');t.id='uvtop';t.innerHTML='<div class="in"><div>'+L.map(function(x){return'<a href="'+P+x[1]+'">'+x[0]+'</a>'}).join('')+'</div><div><a href="'+P+'lms.html#reg">'+(en?'Course Registration':'تسجيل المواد')+'</a><a class="cta" href="'+P+'lms.html">'+(en?'Student Portal & LMS':'بوابة الطالب و LMS')+'</a></div></div>';
b.insertBefore(t,b.firstChild);
var bar=document.createElement('div');bar.id='uvbar';b.appendChild(bar);
var up=document.createElement('button');up.id='uvup';up.setAttribute('aria-label','top');up.textContent='↑';up.onclick=function(){scrollTo({top:0})};b.appendChild(up);
var h=document.querySelector('header');
function sc(){var y=scrollY,m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?y/m:0)+')';up.classList.toggle('on',y>500);if(h)h.classList.toggle('uv-s',y>20)}
addEventListener('scroll',sc,{passive:true});sc();
document.addEventListener('click',function(e){var a=e.target.closest('a[class*=btn],button[class*=btn],.go');if(!a)return;var r=a.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);s.className='ripple';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';a.appendChild(s);setTimeout(function(){s.remove()},600)});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('section:not(.rv):not([class*=hero]),.scard,.cat,.nit,.qac').forEach(function(n){if(n.closest('header')||n.classList.contains('rv'))return;n.classList.add('uv-in');io.observe(n)});
var co=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);var el=x.target,to=+el.dataset.count,s=null;(function f(ts){s=s||ts;var p=Math.min((ts-s)/1400,1);el.textContent=Math.round(to*p).toLocaleString();if(p<1)requestAnimationFrame(f)})(performance.now())})},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(function(n){co.observe(n)})}else{document.querySelectorAll('.uv-in').forEach(function(n){n.classList.add('on')})}
})();
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var hs=document.querySelectorAll('h2');if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');o.unobserve(x.target)}})},{threshold:.6});hs.forEach(function(h){if(!h.closest('header,footer')){h.classList.add('uv-h');o.observe(h)}})}
document.querySelectorAll('.scard,.cat,.nit,.qac').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(800px) rotateX('+(-y*5)+'deg) rotateY('+(x*5)+'deg) translateY(-6px)'});c.addEventListener('mouseleave',function(){c.style.transform=''})});
var hero=document.querySelectorAll('[class*=hero] img,[class*=hero] .ph');if(hero.length)addEventListener('scroll',function(){var y=Math.min(scrollY,700)*.12;hero.forEach(function(h){h.style.setProperty('--py',y+'px')})},{passive:true})})();
