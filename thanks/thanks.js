/* AION thank-you popup. PREVIEW. kind:'sent' (only after a REAL delivery) | 'mailto' (honest: email app opened). */
(function(){
var RM=function(){return /[?&]rm=1/.test(location.search)||(matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)};
var R='#C4231F',G='#1F4A36',C='#F4ECDD',K='#1A1410';
var ns='http://www.w3.org/2000/svg';
function ornaments(){return '<svg viewBox="0 0 26 26" fill="none" stroke="'+R+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2l3 7 7.4.6-5.6 4.8 1.8 7.4L13 18l-6.6 3.8 1.8-7.4L2.6 9.6 10 9z"/></svg>'
+'<svg viewBox="0 0 26 26" fill="none" stroke="'+G+'" stroke-width="2" stroke-linecap="round"><path d="M13 3v20M4.3 8l17.4 10M21.7 8L4.3 18"/></svg>'
+'<svg viewBox="0 0 26 26" fill="none" stroke="'+R+'" stroke-width="2" stroke-linecap="round"><circle cx="13" cy="15" r="8"/><path d="M11 7h4M13 7V4"/></svg>'
+'<svg viewBox="0 0 26 26" fill="none" stroke="'+G+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3l-7 9h4l-6 8h18l-6-8h4z"/></svg>'}
var BOW='<svg class="tk-bow" viewBox="0 0 96 56" aria-hidden="true" fill="'+R+'" stroke="'+K+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M48 36C34 52 8 54 6 38 4 22 28 10 48 32z"/><path d="M48 36C62 52 88 54 90 38 92 22 68 10 48 32z"/><path d="M45 34L30 54M51 34L66 54" fill="none"/><ellipse cx="48" cy="30" rx="9" ry="8"/><path d="M20 36c6-4 12-4 18 0M76 36c-6-4-12-4-18 0" fill="none" stroke="'+C+'" stroke-width="1.8"/></svg>';
var CHECK='<svg class="tk-mark" viewBox="0 0 58 58" aria-hidden="true" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="29" cy="29" r="24" fill="#FF6B4A"/><path d="M17 30l8 8 17-18"/></svg>';
var MAIL='<svg class="tk-mark" viewBox="0 0 58 58" aria-hidden="true" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="13" width="44" height="32" rx="4" fill="#FF6B4A"/><path d="M9 17l20 16 20-16"/></svg>';
var COPY={failed:['That did not go through.','Your email app should open with the message ready. Press send there to finish. Nothing has been sent yet.'],sent:['Sent. Thank you.','We got your request and we will write back to the email you gave us.'],mailto:['One more step.','Your email app should be open with the message ready. Press send there to finish. Nothing has been sent yet.']};
function confetti(cv,fromY){
 var ctx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.scale(dpr,dpr);
 var n=W<500?38:64,P=[],cols=[R,G,C,R,G];
 for(var i=0;i<n;i++){var a=-Math.PI/2+(Math.random()-.5)*2.2,s=7+Math.random()*9;P.push({x:W/2,y:fromY,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:Math.random()*6.28,vr:(Math.random()-.5)*.2,k:i%5,c:cols[i%5],z:11+Math.random()*10,o:i%3===2})}
 function shape(p){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);var z=p.z;ctx.lineWidth=2;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=p.c===C?K:p.c;ctx.fillStyle=p.c===C?C:'transparent';
  if(p.k===0||p.k===3){ctx.beginPath();for(var j=0;j<10;j++){var rr=j%2?z*.45:z,t=j*Math.PI/5;ctx[j?'lineTo':'moveTo'](Math.sin(t)*rr,-Math.cos(t)*rr)}ctx.closePath();ctx.fill();ctx.stroke()}
  else if(p.k===1){ctx.beginPath();ctx.arc(0,2,z*.75,0,6.3);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-z*.2,-z*.75);ctx.lineTo(z*.2,-z*.75);ctx.stroke()}
  else if(p.k===2){ctx.beginPath();for(var m=0;m<3;m++){var t2=m*Math.PI/3;ctx.moveTo(Math.sin(t2)*z,-Math.cos(t2)*z);ctx.lineTo(-Math.sin(t2)*z,Math.cos(t2)*z)}ctx.stroke()}
  else{ctx.beginPath();ctx.moveTo(0,-z);ctx.lineTo(z*.75,z*.6);ctx.lineTo(-z*.75,z*.6);ctx.closePath();ctx.fill();ctx.stroke()}
  ctx.restore()}
 var t0=performance.now(),dur=3200,raf;
 function step(now){var e=now-t0;ctx.clearRect(0,0,W,H);var al=e>2400?Math.max(0,1-(e-2400)/800):1;ctx.globalAlpha=al;
  P.forEach(function(p){p.vy+=.28;p.vx*=.992;p.vy*=.992;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;shape(p)});
  if(e<dur)raf=requestAnimationFrame(step);else cv.remove()}
 raf=requestAnimationFrame(step);return function(){cancelAnimationFrame(raf);cv.remove()}}
window.AionThanks={show:function(o){
 o=o||{};var kind=o.kind==='mailto'?'mailto':o.kind==='failed'?'failed':'sent',xm=!!o.xmas,rm=RM(),prev=document.activeElement;
 var ov=document.createElement('div');ov.className='tk-ov'+(xm?' tk-xmas':'');
 var c=COPY[kind];
 ov.innerHTML='<div class="tk-card" role="dialog" aria-modal="true" aria-labelledby="tk-h" aria-describedby="tk-p">'+(xm?'<div class="tk-rib" aria-hidden="true"></div>'+BOW:'')+'<div class="tk-body">'+(xm?(rm||kind!=='sent'?'<div class="tk-orn" aria-hidden="true">'+ornaments()+'</div>':''):(kind==='sent'?CHECK:MAIL))+'<h2 id="tk-h">'+c[0]+'</h2><p id="tk-p">'+c[1]+'</p><button type="button" class="tk-btn">'+(kind==='sent'?'Close':'Got it')+'</button></div></div>';
 if(xm&&kind==='sent'&&!rm){ov.querySelector('.tk-body').insertAdjacentHTML('afterbegin','<div class="tk-orn" aria-hidden="true">'+ornaments()+'</div>')}
 document.body.appendChild(ov);var btn=ov.querySelector('button'),stop=null;
 requestAnimationFrame(function(){ov.classList.add('in');btn.focus();
  if(xm&&kind==='sent'&&!rm){var cv=document.createElement('canvas');cv.className='tk-cv';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);var r=ov.querySelector('.tk-card').getBoundingClientRect();stop=confetti(cv,r.top+40)}});
 function close(){if(stop)stop();ov.remove();document.removeEventListener('keydown',key);if(prev&&prev.focus)prev.focus()}
 function key(e){if(e.key==='Escape'){close()}else if(e.key==='Tab'){e.preventDefault();btn.focus()}}
 document.addEventListener('keydown',key);btn.addEventListener('click',close);ov.addEventListener('click',function(e){if(e.target===ov)close()});return close}}
})();
