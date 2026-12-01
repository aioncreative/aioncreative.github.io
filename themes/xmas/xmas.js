/* AION Christmas theme. Loaded by themes/engine.js only inside its dates. */
(function(){

var d=document,b=d.body;b.classList.add("xm");
var l=d.createElement("link");l.rel="stylesheet";l.href="themes/xmas/xmas.css";d.head.appendChild(l);
var bar=d.createElement("div");bar.className="xm-bar";
bar.innerHTML='<a href="#contact"><b>The Christmas deal.</b> First set free, booked before December 25.</a>';
b.insertBefore(bar,b.firstChild);
var hero=d.querySelector(".hero");
var fig=d.querySelector(".hero .fig");
if(fig){fig.classList.add("xm-hero");fig.insertAdjacentHTML("beforeend",'<svg class="xm-stamp" viewBox="0 0 132 132" aria-hidden="true"><polygon fill="#1F4A36" points="66.0,2.0 75.8,17.0 90.5,6.9 93.8,24.4 111.3,20.7 107.6,38.2 125.1,41.5 115.0,56.2 130.0,66.0 115.0,75.8 125.1,90.5 107.6,93.8 111.3,111.3 93.8,107.6 90.5,125.1 75.8,115.0 66.0,130.0 56.2,115.0 41.5,125.1 38.2,107.6 20.7,111.3 24.4,93.8 6.9,90.5 17.0,75.8 2.0,66.0 17.0,56.2 6.9,41.5 24.4,38.2 20.7,20.7 38.2,24.4 41.5,6.9 56.2,17.0"/><text x="66" y="52" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="600" font-size="15" fill="#F4ECDD">First set</text><text x="66" y="72" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="600" font-size="24" fill="#F4ECDD">free.</text><text x="66" y="92" text-anchor="middle" font-family="Bric,sans-serif" font-weight="700" font-size="10" letter-spacing="1.5" fill="#F4ECDD">BEFORE DEC 25</text></svg>');}
var sec=d.createElement("section");sec.className="xm-deal";sec.id="christmas";
sec.innerHTML='<div class="xm-panel"><svg class="st" viewBox="0 0 320 320" aria-hidden="true"><polygon fill="#1F4A36" points="160.0,10.0 183.7,102.7 266.1,53.9 217.3,136.3 310.0,160.0 217.3,183.7 266.1,266.1 183.7,217.3 160.0,310.0 136.3,217.3 53.9,266.1 102.7,183.7 10.0,160.0 102.7,136.3 53.9,53.9 136.3,102.7"/></svg><div class="tx"><p class="e">The Christmas deal.</p><h2>First set free.</h2><p>Booked before December 25.</p><p class="f">Four frames for one of your product lines, made before any money is discussed. If you like them, you pay what they are worth. If not, you owe nothing.</p><a class="btn" href="#contact">Get your free set</a></div></div>';
if(hero&&hero.parentNode)hero.parentNode.insertBefore(sec,hero.nextSibling);
var f=d.querySelector("footer");if(f){var s=d.createElement("div");s.className="xm-strip";f.parentNode.insertBefore(s,f);}
})();
