(function(){
'use strict';
var $=function(s){return document.querySelector(s)},all=function(s){return document.querySelectorAll(s)};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var mobileView=matchMedia('(max-width:700px)').matches;
document.documentElement.classList.add('js');

/* loader: skip the wait when the visitor requests reduced motion */
var c=0,cn=$('#cnt'),ld=$('#ld');
if(reduce){ld.classList.add('off');document.body.classList.remove('lock')}
else{
  document.body.classList.add('lock');
  var iv=setInterval(function(){c+=Math.ceil(Math.random()*6);if(c>=100){c=100;clearInterval(iv);setTimeout(function(){ld.classList.add('off');document.body.classList.remove('lock');var g=$('.glitch');g.classList.add('gl-on');setTimeout(function(){g.classList.remove('gl-on')},600)},350)}cn.textContent=c},45);
}

/* Animated hero headline: concise service-focused phrases */
var roleNode=$('#roleText');
if(roleNode&&!reduce){
  var phrases=['MODERN WEBSITES','RESPONSIVE EXPERIENCES','CLEAN FRONTEND DESIGN','DIGITAL IDEAS INTO REALITY'];
  var phraseIndex=0,letter=phrases[0].length,removing=true;
  function typeRole(){
    var phrase=phrases[phraseIndex];
    if(removing){letter--;roleNode.textContent=phrase.slice(0,Math.max(0,letter));if(letter<=0){removing=false;phraseIndex=(phraseIndex+1)%phrases.length;setTimeout(typeRole,260);return}setTimeout(typeRole,38)}
    else{phrase=phrases[phraseIndex];letter++;roleNode.textContent=phrase.slice(0,letter);if(letter>=phrase.length){removing=true;setTimeout(typeRole,1450);return}setTimeout(typeRole,68)}
  }
  setTimeout(typeRole,1700);
}

/* nav */
var mt=$('#mt'),lk=$('#lk'),nav=$('#nav');
function closeMenu(){lk.classList.remove('o');mt.classList.remove('o');mt.setAttribute('aria-expanded','false');mt.setAttribute('aria-label','Open navigation menu')}
mt.onclick=function(){var o=lk.classList.toggle('o');mt.classList.toggle('o',o);mt.setAttribute('aria-expanded',String(o));mt.setAttribute('aria-label',o?'Close navigation menu':'Open navigation menu')};
all('.links a').forEach(function(a){a.onclick=closeMenu});
addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
$('#year').textContent=new Date().getFullYear();

/* Match the optional budget ranges to the selected client region */
var locationField=$('#client-location'),budgetField=$('#client-budget');
if(locationField&&budgetField){
  var budgetOptions={
    Pakistan:[['Not decided','Not decided yet'],['Under PKR 10,000','Under PKR 10,000'],['PKR 10,000–30,000','PKR 10,000–30,000'],['PKR 30,000–60,000','PKR 30,000–60,000'],['Above PKR 60,000','Above PKR 60,000']],
    'Outside Pakistan':[['Not decided','Not decided yet'],['Under US$50','Under US$50'],['US$50–150','US$50–150'],['US$150–300','US$150–300'],['Above US$300','Above US$300']]
  };
  function updateBudget(){
    var options=budgetOptions[locationField.value];
    if(!options)return;
    budgetField.replaceChildren();
    options.forEach(function(item){var option=document.createElement('option');option.value=item[0];option.textContent=item[1];budgetField.appendChild(option)});
    budgetField.disabled=false;
  }
  locationField.addEventListener('change',updateBudget);
}


/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('v');io.unobserve(x.target)}})},{threshold:.12});
all('.rv').forEach(function(e,i){e.style.transitionDelay=(i%4)*70+'ms';io.observe(e);e.addEventListener('transitionend',function(){e.style.transitionDelay='0ms'},{once:true})});

/* active link */
var secs=[].slice.call(all('main section[id]')),als=[].slice.call(all('.links a'));
var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){als.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+x.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(function(s){so.observe(s)});

/* scroll effects */
var prog=$('#prog'),sweep=$('#sweep'),hero=$('#home'),shards=all('.shard'),ticking=false;
function onScroll(){
  var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  prog.style.transform='scaleX('+(h>0?y/h:0)+')';
  nav.classList.toggle('sc',y>30);
  if(!reduce&&!mobileView){
    var hh=hero.offsetHeight,p=Math.min(Math.max((y-hh*.25)/(hh*.7),0),1);
    sweep.style.transform='skewX(-14deg) translateX('+(-130+p*330)+'%)';
    var d=Math.min(y,hh);
    shards.forEach(function(s,i){s.style.translate='0 '+(-d*(.05+i*.04))+'px'});
  }
  ticking=false;
}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();

/* pointer: glow, tilt, light, parallax */
var mx=innerWidth/2,my=innerHeight*.3,gx=mx,gy=my,glow=$('#glow'),hv=$('#hv');
if(fine&&!reduce){
  addEventListener('mousemove',function(e){
    mx=e.clientX;my=e.clientY;
    var nx=mx/innerWidth-.5,ny=my/innerHeight-.5;
    if(scrollY<innerHeight){
      hv.style.transform='rotateY('+nx*10+'deg) rotateX('+(-ny*8)+'deg)';
      shards.forEach(function(s,i){s.style.transform='skewX(-14deg) translate('+(nx*(14+i*10))+'px,'+(ny*(10+i*6))+'px)'});
    }
  });
  all('.g').forEach(function(el){
    el.addEventListener('mousemove',function(e){
      var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      el.style.setProperty('--mx',px*100+'%');el.style.setProperty('--my',py*100+'%');
      if(el.classList.contains('tl')){el.style.transform='perspective(1000px) rotateY('+(px-.5)*18+'deg) rotateX('+(-(py-.5)*16)+'deg) translateY(-7px) translateZ(22px)'}
    });
    el.addEventListener('mouseleave',function(){if(el.classList.contains('tl'))el.style.transform=''});
  });
  all('.mag').forEach(function(b){
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.15+'px,'+((e.clientY-r.top-r.height/2)*.25-3)+'px)'});
    b.addEventListener('mouseleave',function(){b.style.transform=''});
  });
}
if(!reduce&&fine){(function gl(){gx+=(mx-gx)*.12;gy+=(my-gy)*.12;glow.style.transform='translate('+gx+'px,'+gy+'px)';requestAnimationFrame(gl)})();}else{glow.style.display='none'}

/* contact -> WhatsApp */
$('#f').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),status=$('#form-status');
  var message="Hello Ubaid, my name is "+d.get('n')+".\nEmail: "+d.get('e')+"\nLocation: "+d.get('location')+"\nService: "+d.get('service')+"\nBudget: "+d.get('budget')+"\n\nProject details:\n"+d.get('m');
  var url='https://wa.me/923101219268?text='+encodeURIComponent(message);
  var win=window.open(url,'_blank');
  if(win){win.opener=null;status.textContent='WhatsApp opened in a new tab. Review your message there and press Send.';status.classList.add('sent')}else{status.textContent='Your browser blocked the new tab. Please use the WhatsApp button below to contact me directly.';status.classList.remove('sent')}
};

/* Optimized particles: preserve the visual effect with a lighter render loop. */
var cv=$('#fx'),x=cv.getContext('2d',{alpha:true}),W,H,P=[],dpr=Math.min(devicePixelRatio||1,1.5),mob=innerWidth<700;
var particleFrame=0,lastParticleFrame=0,particleFPS=mob?24:40,particleDelay=1000/particleFPS;
function rs(){
  W=innerWidth;H=innerHeight;mob=W<700;dpr=Math.min(devicePixelRatio||1,mob?1:1.5);
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);
  particleFPS=mob?24:40;particleDelay=1000/particleFPS;
  var n=mob?9:38;
  P=Array.from({length:n},function(){var z=Math.random();return{x:Math.random()*W,y:Math.random()*H,z:z,r:z*5+1.1,vx:(Math.random()-.5)*.3,vy:-(Math.random()*.35+.08)*(.4+z),a:Math.random()*.55+.25,t:Math.random()*6}});
}
function draw(now){
  if(document.hidden||reduce)return;
  particleFrame=requestAnimationFrame(draw);
  if(now-lastParticleFrame<particleDelay)return;
  lastParticleFrame=now;
  x.clearRect(0,0,W,H);
  var sy=scrollY*.15;
  for(var i=0;i<P.length;i++){
    var p=P[i];p.t+=.025;
    if(fine){var dx=p.x-mx,dy=p.y-my,d=dx*dx+dy*dy;if(d<22000){var f=(1-d/22000)*.9;p.x+=dx*.02*f*(1+p.z);p.y+=dy*.02*f*(1+p.z)}}
    p.x+=p.vx;p.y+=p.vy;
    if(p.y<-20){p.y=H+20;p.x=Math.random()*W}
    if(p.x<-20)p.x=W+20;if(p.x>W+20)p.x=-20;
    var yy=((p.y-sy*p.z)%(H+40)+H+40)%(H+40)-20,al=p.a*(.7+.3*Math.sin(p.t));
    x.beginPath();x.arc(p.x,yy,p.r,0,6.2832);
    x.fillStyle='rgba(255,'+(31+p.z*40|0)+','+(75+p.z*30|0)+','+al+')';
    if(!mob){x.shadowBlur=p.r*(p.z>.6?5:2.5);x.shadowColor='#ff1f4b'}else{x.shadowBlur=0}
    x.fill();
  }
  x.shadowBlur=0;
  if(!mob){
    for(var a=0;a<P.length;a++)for(var b=a+1;b<P.length;b++){
      var q=P[a],w=P[b],ex=q.x-w.x,ey=q.y-w.y,dd=ex*ex+ey*ey;
      if(dd<9000&&q.z>.4&&w.z>.4){x.strokeStyle='rgba(255,60,95,'+(.12*(1-dd/9000))+')';x.lineWidth=.6;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(w.x,w.y);x.stroke()}
    }
  }
}
function startParticleLoop(){cancelAnimationFrame(particleFrame);lastParticleFrame=0;if(!document.hidden&&!reduce)particleFrame=requestAnimationFrame(draw)}
addEventListener('resize',function(){rs();startParticleLoop()},{passive:true});
document.addEventListener('visibilitychange',startParticleLoop);
rs();startParticleLoop();
})();
