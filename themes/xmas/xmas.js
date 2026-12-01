/* AION Christmas theme. Loaded by themes/engine.js only inside its dates. */
(function(){
var d=document,b=d.body;b.classList.add("xm");
var bar=d.createElement("div");bar.className="xm-bar";
bar.innerHTML='<a href="#contact"><b>The Christmas deal.</b> First set free, booked before December 25.</a>';
b.insertBefore(bar,b.firstChild);
var hero=d.querySelector(".hero");
var fig=d.querySelector(".hero .fig");
if(fig){fig.classList.add("xm-hero");fig.insertAdjacentHTML("beforeend",'<svg class="xm-stamp" viewBox="0 0 132 132" aria-hidden="true"><polygon fill="#1F4A36" points="66.0,2.0 75.8,17.0 90.5,6.9 93.8,24.4 111.3,20.7 107.6,38.2 125.1,41.5 115.0,56.2 130.0,66.0 115.0,75.8 125.1,90.5 107.6,93.8 111.3,111.3 93.8,107.6 90.5,125.1 75.8,115.0 66.0,130.0 56.2,115.0 41.5,125.1 38.2,107.6 20.7,111.3 24.4,93.8 6.9,90.5 17.0,75.8 2.0,66.0 17.0,56.2 6.9,41.5 24.4,38.2 20.7,20.7 38.2,24.4 41.5,6.9 56.2,17.0"/><text x="66" y="52" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="600" font-size="15" fill="#F4ECDD">First set</text><text x="66" y="72" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="600" font-size="24" fill="#F4ECDD">free.</text><text x="66" y="92" text-anchor="middle" font-family="Bric,sans-serif" font-weight="700" font-size="10" letter-spacing="1.5" fill="#F4ECDD">BEFORE DEC 25</text></svg><div class="xm-tag"><i>To: your brand</i>From: AION</div>');}
var BOW='<svg class="bw" viewBox="0 0 126 84" aria-hidden="true"><g fill="#C4231F" stroke="#8F1613" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M63 40C40 2 4 8 9 38C14 64 50 58 63 40Z"/><path d="M63 40C86 2 122 8 117 38C112 64 76 58 63 40Z"/><path d="M56 50L40 80L57 71L62 52Z"/><path d="M70 50L86 80L69 71L64 52Z"/></g><g fill="none" stroke="#F4ECDD" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"><path d="M18 32C22 18 38 16 50 30"/><path d="M108 32C104 18 88 16 76 30"/></g><ellipse cx="63" cy="42" rx="11" ry="13" fill="#A81C18" stroke="#8F1613" stroke-width="2.2"/></svg>';
var sec=d.createElement("section");sec.className="xm-deal";sec.id="christmas";
sec.innerHTML='<div class="xm-panel"><div class="rb"></div>'+BOW+'<div class="tx"><p class="e">The Christmas deal.</p><h2>First set free.</h2><p>Booked before December 25.</p><p class="f">Four frames for one of your product lines, made before any money is discussed. If you like them, you pay what they are worth. If not, you owe nothing.</p><a class="btn" href="#contact">Get your free set</a></div></div>';
if(hero&&hero.parentNode)hero.parentNode.insertBefore(sec,hero.nextSibling);
var f=d.querySelector("footer");if(f){var s=d.createElement("div");s.className="xm-strip";s.innerHTML="<span>Happy holidays from AION.</span>";f.parentNode.insertBefore(s,f);}
var HAT='<svg class="xm-hat" viewBox="0 0 64 54" aria-hidden="true"><g stroke="#1A1410" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path fill="#C4231F" d="M8 38C8 20 20 5 36 5C47 5 54 13 58 28C51 21 44 20 39 25C35 29 36 34 38 38Z"/><path fill="#F4ECDD" d="M3 38C3 34 8 33 14 34L42 34C48 33 52 35 52 40C52 46 47 48 41 47L14 47C8 48 3 44 3 38Z"/><circle fill="#F4ECDD" cx="58" cy="30" r="6"/></g><path d="M18 14C23 9 29 8 33 9" fill="none" stroke="#F4ECDD" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></svg>';
var lg=d.querySelector("header .logo");if(lg){lg.insertAdjacentHTML("beforeend",HAT)}
var fl=d.querySelector("footer .lg");if(fl&&fl.parentNode){fl.parentNode.style.position="relative";fl.insertAdjacentHTML("afterend",HAT.replace('class="xm-hat"','class="xm-hat f"'))}
if(!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)){
var cv=d.createElement("canvas");cv.className="xm-snow";cv.setAttribute("aria-hidden","true");b.appendChild(cv);
var x=cv.getContext("2d"),W,H,dpr=Math.min(window.devicePixelRatio||1,2),N=innerWidth<700?16:30,F=[],i;
function rs(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
rs();addEventListener("resize",rs);
for(i=0;i<N;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:2+Math.random()*3.5,v:.25+Math.random()*.5,p:Math.random()*6,a:.2+Math.random()*.25});
function fr(){x.clearRect(0,0,W,H);x.lineWidth=1.3;x.lineCap="round";
for(i=0;i<N;i++){var q=F[i];q.y+=q.v;q.p+=.012;q.x+=Math.sin(q.p)*.3;if(q.y>H+8){q.y=-8;q.x=Math.random()*W}
x.strokeStyle="rgba(31,74,54,"+q.a+")";x.beginPath();
for(var k=0;k<3;k++){var A=k*Math.PI/3,dx=Math.cos(A)*q.r,dy=Math.sin(A)*q.r;x.moveTo(q.x-dx,q.y-dy);x.lineTo(q.x+dx,q.y+dy)}x.stroke()}
requestAnimationFrame(fr)}
requestAnimationFrame(fr)}
})();
