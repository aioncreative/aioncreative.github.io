/* AION — SAVARRA-technique build. Init order per spec. */
(function(){
"use strict";
gsap.registerPlugin(ScrollTrigger,CustomEase,SplitText);
gsap.config({nullTargetWarn:false});
CustomEase.create("InOut","0.76,0,0.24,1");
CustomEase.create("Out","0.25,1,0.5,1");
CustomEase.create("In","0.5,0,0.75,0");
var durS=.4,durL=1.2,staggerT=.1,delayReveal=.2;
var BP=992;
var desktop=innerWidth>=BP;
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var lastD=desktop;
addEventListener("resize",function(){
  var d=innerWidth>=BP;
  if(d!==lastD)location.reload();
});

/* Lenis */
var lenis=null;
if(!reduced){
  lenis=new Lenis({duration:1.2,smoothWheel:true,touchMultiplier:2,infinite:false,autoRaf:false,
    easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))}});
  gsap.ticker.add(function(t){lenis.raf(t*1000)});
  gsap.ticker.lagSmoothing(0);
  lenis.on("scroll",ScrollTrigger.update);
}
document.querySelectorAll('a[href^="#"]').forEach(function(a){
  a.addEventListener("click",function(e){
    var id=a.getAttribute("href");
    var el=document.querySelector(id);
    if(!el)return;
    e.preventDefault();
    closeMenu();
    if(lenis)lenis.scrollTo(el,{duration:1.6});
    else el.scrollIntoView();
  });
});

/* seeded LCG */
function lcg(seed){var s=seed;return function(){s=(s*16807)%2147483647;return s/2147483647}}

/* ============ WORK GRID (27 picks) ============ */
var PIECES=[
["../anc-01.jpg","Ancestral Cosmetics","Tallow soap"],
["../anc-02.jpg","Ancestral Cosmetics","Tallow soap, studio light"],
["../anc-03.jpg","Ancestral Cosmetics","Soap & box"],
["../anc-06.jpg","Ancestral Cosmetics","Soap & box, floating"],
["../anc-04.jpg","Ancestral Cosmetics","Tallow deodorant, studio light"],
["../anc-05.jpg","Ancestral Cosmetics","Tallow deodorant, floating"],
["../anc-07.jpg","Ancestral Cosmetics","Tallow body cream"],
["../anc-08.jpg","Ancestral Cosmetics","Tallow deodorant"],
["../anc-09.jpg","Ancestral Cosmetics","Tallow & honey balm"],
["../we-balm.jpg","Wild Edges Tallow","Tallow balm"],
["../we-duo.jpg","Wild Edges Tallow","Balm duo"],
["../bb-fizz.jpg","The Bath Bakery","Bath fizz"],
["../bb-bucket.jpg","The Bath Bakery","Fizzer bucket"],
["../kakawa-box.jpg","Kakawa","Praline collection"],
["../kakawa-heart.jpg","Kakawa","Heart praline"],
["../kakawa-slab.jpg","Kakawa","Chocolate slabs"],
["../aion-heist-hero2-519aa5fc.jpg","Heist Chocolate","Apple & pecan pie"],
["../tamnagh-board.jpg","Tamnagh Foods","Artisan cheeseboard"],
["../tamnagh-blue.jpg","Tamnagh Foods","Blue vein"],
["../sueure-glaze.jpg","Sue Ure Maison","Glaze study"],
["../rg-mugs.jpg","Rhiannon Gill","Drip-glaze mugs"],
["../rg-glaze.jpg","Rhiannon Gill","Glaze close-up"],
["../nd-stack.jpg","The Natural Dyeworks","Natural dye knits"],
["../nd-knit.jpg","The Natural Dyeworks","Knit detail"],
["../nd-sachets.jpg","The Natural Dyeworks","Scented sachets"],
["../mima-scarves.jpg","Mima Natural Colour","Botanical dye scarves"],
["../mima-dye.jpg","Mima Natural Colour","Dye study"]
];
/* 27 picks: anc-01..09 (9) + 18 others */
var grid=document.getElementById("workGrid");
PIECES.forEach(function(p){
  var f=document.createElement("figure");
  f.className="piece";
  f.innerHTML='<img loading="lazy" src="'+p[0]+'" alt="'+p[1]+' — '+p[2]+'">'+
    '<figcaption class="meta"><span class="chip">Concept</span>'+
    '<span class="b">'+p[1]+'</span><span class="l">'+p[2]+'</span></figcaption>';
  grid.appendChild(f);
});

/* ============ HERO SCROLL VIDEO (99 path-traced frames) ============ */
var N=99,frames=new Array(N),loaded=0;
var hv=document.getElementById("heroVideo"),hctx=hv.getContext("2d");
var hvDpr=Math.min(devicePixelRatio||1,2);
function sizeHero(){
  hv.width=Math.round(hv.clientWidth*hvDpr);hv.height=Math.round(hv.clientHeight*hvDpr);
  paint(curF);
}
var curF=0;
function paint(i){
  var im=frames[i]||nearest(i);
  if(!im)return;
  var W=hv.width,H=hv.height,ia=im.naturalWidth/im.naturalHeight,ca=W/H;
  var dw,dh,dx,dy;
  if(ia>ca){dh=H;dw=H*ia;dx=(W-dw)/2;dy=0}else{dw=W;dh=W/ia;dx=0;dy=(H-dh)/2}
  hctx.drawImage(im,dx,dy,dw,dh);
}
function nearest(i){
  for(var d=0;d<N;d++){if(frames[i-d])return frames[i-d];if(frames[i+d])return frames[i+d]}
  return null;
}
function initScrollVideo(){
  sizeHero();
  for(var i=0;i<N;i++)(function(i){
    var im=new Image();
    im.onload=function(){frames[i]=im;loaded++;if(i===0)paint(0)};
    im.src="../frames/land/f"+String(i).padStart(3,"0")+".webp";
  })(i);
  if(reduced){paint(48);return}
  var o={f:0};
  gsap.to(o,{f:N-1,snap:"f",ease:"none",
    scrollTrigger:{trigger:".hero-scroll-area",start:"top top",end:"75% bottom",scrub:.25},
    onUpdate:function(){curF=o.f;paint(o.f)}});
  addEventListener("resize",sizeHero);
}

/* ============ GIANT WORDMARK (slat canvas) ============ */
function buildWordmarkTexture(){
  var W=2400,H=440;
  var c=document.createElement("canvas");c.width=W;c.height=H;
  var g=c.getContext("2d");
  g.fillStyle="#000";g.fillRect(0,0,W,H);
  g.save();
  g.fillStyle="#fff";
  g.font="700 300px Syncopate, sans-serif";
  g.textAlign="center";g.textBaseline="alphabetic";
  var tw=g.measureText("AION").width;
  g.translate(W/2,0);g.scale(0.98*W/tw,1.08);g.translate(-W/2,0);
  g.fillText("AION",W/2,352);
  g.restore();
  var cols=desktop?240:150;
  var colW=W/cols;
  var rnd=lcg(7);
  var img=g.getImageData(0,0,W,H);
  var d=img.data;
  var meta=[];
  /* per-column brightness .7-.9, collect top/bottom letter pixels */
  for(var ci=0;ci<cols;ci++){
    var bright=.7+rnd()*.2;
    var x0=Math.floor(ci*colW),x1=Math.floor((ci+1)*colW);
    var top=-1,bot=-1;
    for(var x=x0;x<x1;x++){
      for(var y=0;y<H;y++){
        if(d[(y*W+x)*4]>120){if(top<0)top=y;bot=y}
      }
    }
    for(var x2=x0;x2<x1;x2++){
      for(var y2=0;y2<H;y2++){
        var k=(y2*W+x2)*4;
        d[k]*=bright;d[k+1]*=bright;d[k+2]*=bright;
      }
    }
    meta.push({top:top,bot:bot,cx:(x0+x1)/2,sw:(x1-x0)*0.34,b:bright});
  }
  g.putImageData(img,0,0);
  /* drips: centred stripe 34% of column wide, rand*rand lengths */
  meta.forEach(function(m){
    if(m.top<0)return;
    var dripUp=Math.round(rnd()*rnd()*60);
    var dripDn=Math.round(rnd()*rnd()*90);
    g.fillStyle="rgba(255,255,255,"+(0.85*m.b)+")";
    if(dripUp>2)g.fillRect(m.cx-m.sw/2,Math.max(0,m.top-dripUp),m.sw,dripUp+2);
    if(dripDn>2)g.fillRect(m.cx-m.sw/2,m.bot-2,m.sw,dripDn+2);
  });
  return c;
}
var wmSC=null;
function initWordmark(){
  var tex=buildWordmarkTexture();
  wmSC=slatCanvas(document.getElementById("wordmarkCanvas"),{fill:"#f0e2d4",dpr:1.5});
  if(wmSC.dead)return;
  var layer=wmSC.add({canvas:tex,x:0,y:0,w:1,h:1,cols:desktop?240:150,rows:60,bp:255,wp:reduced?0:255.5,fit:"stretch"});
  wmSC.drive();
  if(!reduced){
    gsap.to(layer,{wp:0,duration:1.6,delay:.35,ease:"Out"});
  }
}

/* ============ HERO MOTION ============ */
function initHeroMotion(){
  /* load-in: label word-pop, nav+info rise, badge pop */
  if(!reduced){
    var split=new SplitText("#heroLabel",{type:"words"});
    gsap.from(split.words,{scale:0,opacity:0,yPercent:function(){return [-150,75,-75,150][Math.floor(Math.random()*4)]},
      duration:durL,delay:.25,stagger:.025,ease:"Out"});
    gsap.from(".top-nav,.info-row",{yPercent:60,opacity:0,duration:durL,delay:.3,stagger:staggerT,ease:"Out"});
    gsap.from(".badge",{scale:0,rotate:-25,opacity:0,duration:durL,delay:.5,ease:"Out"});
    /* scroll: label+wordmark lift away */
    gsap.to("#heroLabel,.wordmark-w",{yPercent:-100,scale:.5,opacity:0,ease:"none",
      scrollTrigger:{trigger:".hero-scroll-area",start:"top top",end:"50% bottom",scrub:.25}});
    /* hero shrinks into a small window over the sand */
    var tl=gsap.timeline({scrollTrigger:{trigger:".hero-scroll-area",start:"70% bottom",end:"bottom bottom",scrub:1}});
    tl.to("#heroW",{scale:desktop?.3:.55,duration:1,ease:"Out"},0)
      .to("#heroS",{opacity:0,duration:.33,ease:"none"},0);
  }
}

/* ============ INTRO SLAT SCENES ============ */
function initScenes(){
  var over=slatCanvas(document.getElementById("introOver"),{fill:"#1c120a",dpr:1.5});
  if(!over.dead){
    var hills=over.add({img:"../anc-08.jpg",x:0,y:.40,w:1,h:.60,bp:25,wp:200,cut:.003,cols:100,rows:100});
    var huts=over.add({img:"../anc-06.jpg",x:.56,y:.66,w:.14,h:.12,bp:25,wp:200});
    if(desktop)over.add({img:"../anc-09.jpg",x:.70,y:.42,w:.435,h:.52,bp:55,wp:175,cols:150,rows:100});
    over.add({img:"../anc-01.jpg",x:0,y:.72,w:.72,h:.32,bp:15,wp:255,cols:200,rows:150});
    var cloud=null;
    if(desktop)cloud=over.add({img:"../anc-07.jpg",x:.05,y:.25,w:.65,h:.45,gamma:.55,bp:25,wp:255});
    var egrets=over.add({img:"../anc-05.jpg",x:-.3333,y:.30,w:desktop?.3333:.6666,h:.60,bp:255,wp:0,cols:100,rows:100});
    over.drive();
    if(!reduced){
      gsap.to(hills,{bp:45,wp:175,ease:"none",scrollTrigger:{trigger:".intro-over",start:"50% bottom",end:"bottom top",scrub:true}});
      gsap.to(huts,{bp:75,wp:150,ease:"none",scrollTrigger:{trigger:".intro-over",start:"50% bottom",end:"bottom top",scrub:true}});
      if(cloud)gsap.to(cloud,{x:-.30,ease:"none",scrollTrigger:{trigger:".intro-over",start:"top bottom",end:"bottom 50%",scrub:true}});
      gsap.to(egrets,{x:1,duration:5,delay:5,repeat:-1,repeatDelay:5,ease:"none",
        scrollTrigger:{trigger:".intro-over",start:"top bottom",end:"bottom top",toggleActions:"play pause resume pause"}});
    }
  }
  if(desktop){
    var bg=slatCanvas(document.getElementById("introBg"),{fill:"#1c120a",dpr:1.5});
    if(!bg.dead){
      bg.add({img:"../anc-08.jpg",x:0,y:.45,w:1,h:.60,bp:0,wp:255});
      var cloud2=bg.add({img:"../anc-09.jpg",x:.30,y:0,w:.65,h:.45,gamma:.55,flipX:true});
      var eg2=bg.add({img:"../anc-06.jpg",x:-.3333,y:0,w:.3333,h:.60,bp:255,wp:0});
      bg.drive();
      if(!reduced){
        gsap.to(cloud2,{x:.60,ease:"none",scrollTrigger:{trigger:".intro-bg",start:"top bottom",end:"bottom 50%",scrub:true}});
        gsap.to(eg2,{x:1,duration:5,delay:5,repeat:-1,repeatDelay:5,ease:"none",
          scrollTrigger:{trigger:".intro-bg",start:"top bottom",end:"bottom top",toggleActions:"play pause resume pause"}});
      }
    }
  }
}

/* ============ PROLOGUE ============ */
function initPrologue(){
  var pro=slatCanvas(document.getElementById("proSlat"),{fill:"#f0e2d4",dpr:1.5});
  if(!pro.dead){
    pro.add({img:"../anc-06.jpg",x:desktop?-.08:-.22,y:desktop?.08:.52,w:desktop?.36:.70,h:desktop?.90:.48,bp:200,wp:25,cols:125,rows:150});
    pro.add({img:"../anc-09.jpg",x:desktop?.62:.52,y:desktop?.40:.64,w:desktop?.24:.52,h:desktop?.58:.36,bp:200,wp:25,cols:125,rows:150,flipX:true});
    pro.add({img:"../anc-01.jpg",x:desktop?.08:-.04,y:desktop?.52:.72,w:desktop?.50:.92,h:desktop?.38:.26,bp:200,wp:25,cols:200,rows:120});
    var eg=pro.add({img:"../anc-05.jpg",x:desktop?-.20:-.50,y:desktop?.39:.40,w:desktop?.20:.50,h:desktop?.40:.40,bp:255,wp:0,cols:140,rows:140});
    pro.drive();
    if(!reduced){
      gsap.to(eg,{x:1.2,duration:desktop?7:5,ease:"none",repeat:-1,repeatDelay:2,
        scrollTrigger:{trigger:"#prologue",start:"top bottom",end:"bottom top",toggleActions:"play pause resume pause"}});
    }
  }
  /* quote: letter-by-letter highlight */
  if(!reduced){
    var q=new SplitText("#quote",{type:"words,chars"});
    gsap.from(q.chars,{opacity:.1,ease:"Out",stagger:.1,
      scrollTrigger:{trigger:"#prologue",start:"top 75%",end:"bottom 60%",scrub:true}});
    var pl=new SplitText("#proLabel",{type:"words"});
    gsap.from(pl.words,{scale:0,opacity:0,duration:durL,stagger:.05,ease:"Out",
      scrollTrigger:{trigger:"#proLabel",start:"top bottom",toggleActions:"play none none none"}});
  }
}

/* ============ BAND STRIP ============ */
function buildBandTexture(){
  var W=600,H=200;
  var c=document.createElement("canvas");c.width=W;c.height=H;
  var g=c.getContext("2d");
  g.fillStyle="#fff";g.fillRect(0,0,W,H);
  var rnd=lcg(11);
  for(var i=0;i<W;i++){
    var lift=.5+.3*Math.sin(i/600*2.2*Math.PI+1.3)+rnd()*.12;
    var wavy=.6-lift*.4;
    var yEdge=Math.round(wavy*H);
    var grad=g.createLinearGradient(0,0,0,Math.max(1,yEdge));
    grad.addColorStop(0,"rgb(4,4,4)");
    grad.addColorStop(1,"rgb(60,60,60)");
    g.fillStyle=grad;
    g.fillRect(i,0,1,yEdge);
  }
  return c;
}
function initBand(){
  var sc=slatCanvas(document.getElementById("bandCanvas"),{fill:"#edd9cf",dpr:1.5});
  if(sc.dead)return;
  sc.add({canvas:buildBandTexture(),x:0,y:0,w:1,h:1,cols:150,rows:40,bp:255,wp:0,fit:"stretch"});
  sc.drive();
}

/* ============ WHY (pinned cards) ============ */
function initWhy(){
  var sc=slatCanvas(document.getElementById("whySlat"),{fill:"#29190c",dpr:1.5});
  var layers=[];
  if(!sc.dead){
    /* rects in 1440x900 design units -> fractions */
    function R(a){return {x:a[0]/1440,y:a[1]/900,w:a[2]/1440,h:a[3]/900}}
    var eg=sc.add(Object.assign({img:"../anc-09.jpg",bp:256,wp:255,cols:140,rows:140},R([130,102,317,316])));
    var t1=sc.add(Object.assign({img:"../mima-dye.jpg",flipX:true,gamma:.6,cols:170,rows:150,bp:256,wp:255},R([1110,35,300,452])));
    var t2=sc.add(Object.assign({img:"../rg-mugs.jpg",gamma:.6,cols:170,rows:150,bp:256,wp:255},R([15,560,200,301])));
    layers=[eg,t1,t2];
    sc.drive();
    if(reduced){eg.bp=200;eg.wp=55;t1.bp=t2.bp=30;t1.wp=t2.wp=235}
    else{
      gsap.to(eg,{bp:200,wp:55,ease:"none",scrollTrigger:{trigger:"#why",start:"top 80%",end:"top -60%",scrub:true}});
      gsap.to([t1,t2],{bp:30,wp:235,ease:"none",scrollTrigger:{trigger:"#why",start:"top 80%",end:"top -60%",scrub:true}});
      gsap.to(eg,{x:1.2,duration:7,ease:"none",repeat:-1,repeatDelay:2,
        scrollTrigger:{trigger:"#why",start:"top bottom",end:"bottom top",toggleActions:"play pause resume pause"}});
    }
  }
  if(reduced)return;
  /* title scale 0 -> 1 */
  gsap.fromTo("#whyTitleB",{scale:0},{scale:1,ease:"InOut",
    scrollTrigger:{trigger:"#why",start:"top 70%",end:"top -40%",scrub:true}});
  /* label word-pop once */
  var wl=new SplitText("#whyLabel",{type:"words"});
  gsap.from(wl.words,{scale:0,opacity:0,duration:durL,stagger:.05,ease:"Out",
    scrollTrigger:{trigger:"#why",start:"top bottom",toggleActions:"play none none none"}});
  if(desktop){
    /* cards fly-in, seeded 3 */
    var rnd=lcg(3);
    var cards=["#c1","#c2","#c3"];
    var tl=gsap.timeline({scrollTrigger:{trigger:"#why",start:"top top",end:"bottom bottom",scrub:true}});
    cards.forEach(function(sel,i){
      var el=document.querySelector(sel);
      var rx=(10*rnd()+20)*(rnd()<.5?-1:1);
      var ry=5*(rnd()<.5?-1:1);
      var rrot=(5*rnd()+5)*(rnd()<.5?-1:1);
      var cardLeft=el.offsetLeft;
      tl.fromTo(el,
        {x:Math.max(0,innerWidth-cardLeft)+40,xPercent:rx,yPercent:ry+75+(i%2?-15:15),rotation:rrot},
        {x:0,xPercent:0,yPercent:0,rotation:0,ease:"Out",duration:1},i*.45);
    });
    tl.to({},{duration:.35}); /* hold */
  }else{
    ["#c1","#c2","#c3"].forEach(function(sel){
      gsap.from(sel,{scale:0,rotateY:-90,rotate:-25,transformPerspective:1000,duration:durL,delay:delayReveal,ease:"Out",
        scrollTrigger:{trigger:sel,start:"top 85%",toggleActions:"play none none reset"}});
    });
  }
}

/* ============ MAGNETIC ============ */
function initMagnetic(){
  if(reduced||!matchMedia("(hover:hover)").matches)return;
  document.querySelectorAll(".mag").forEach(function(el){
    el.addEventListener("mousemove",function(e){
      var r=el.getBoundingClientRect();
      var dx=(e.clientX-(r.left+r.width/2))/r.width;
      var dy=(e.clientY-(r.top+r.height/2))/r.height;
      gsap.to(el,{x:dx*r.width*.35,y:dy*r.height*.35,rotate:dx*4,duration:.6,ease:"power3.out"});
    });
    el.addEventListener("mouseleave",function(){
      gsap.to(el,{x:0,y:0,rotate:0,duration:1.2,ease:"elastic.out(1,.3)"});
    });
  });
}

/* ============ MENU ============ */
var menuOverlay=document.getElementById("menuOverlay");
function closeMenu(){menuOverlay.classList.remove("open")}
document.getElementById("menuBtn").addEventListener("click",function(){menuOverlay.classList.add("open")});
document.getElementById("menuClose").addEventListener("click",closeMenu);
addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu()});

/* ============ INIT ============ */
Promise.all([
  document.fonts.load("600 90px 'Cormorant Garamond'"),
  document.fonts.load("400 13px 'Krona One'"),
  document.fonts.load("700 300px 'Syncopate'")
]).then(function(){
  initScrollVideo();
  initHeroMotion();
  initWordmark();
  initScenes();
  initPrologue();
  initBand();
  initWhy();
  initMagnetic();
  ScrollTrigger.refresh();
});
})();
