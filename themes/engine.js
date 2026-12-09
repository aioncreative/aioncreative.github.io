/* AION seasonal themes. Picks a theme from the date, time zone and language, all read in the browser.
   Nothing is stored, sent or logged. Preview: ?theme=<id>  Off: ?theme=off  Test a date: ?on=YYYY-MM-DD */
(function(){
try{
var d=document,q=new URLSearchParams(location.search),F=q.get("theme");
if(F==="off")return;
var tz="",lang="";
try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
try{lang=((navigator.languages&&navigator.languages[0])||navigator.language||"").toLowerCase().split("-")[0]}catch(e){}
if(q.get("tz"))tz=q.get("tz");if(q.get("lang"))lang=q.get("lang");
var G={
US:{tz:/^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Indiana|Boise|Kentucky|Menominee|North_Dakota|Adak|Juneau|Sitka|Nome|Yakutat)|Pacific\/Honolulu|US\/)/},
MA:{tz:/^Africa\/Casablanca/},
AE:{tz:/^Asia\/Dubai/},
IN:{tz:/^Asia\/(Kolkata|Calcutta)/},
JP:{tz:/^Asia\/Tokyo/},
TH:{tz:/^Asia\/Bangkok/},
BR:{tz:/^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Manaus|Belem|Cuiaba|Campo_Grande|Maceio)/},
MX:{tz:/^America\/(Mexico_City|Cancun|Monterrey|Merida|Tijuana|Chihuahua|Hermosillo|Mazatlan)/},
IE:{tz:/^Europe\/Dublin/},
IL:{tz:/^Asia\/(Jerusalem|Tel_Aviv)/,lang:["he"]},
EASTASIA:{tz:/^Asia\/(Shanghai|Hong_Kong|Macau|Taipei|Singapore|Kuala_Lumpur|Ho_Chi_Minh|Saigon|Seoul)/,lang:["zh","vi","ko"]},
CHINA:{tz:/^Asia\/(Shanghai|Hong_Kong|Macau|Taipei)/,lang:["zh"]},
MUSLIM:{tz:/^(Africa\/(Casablanca|Algiers|Tunis|Cairo|Tripoli|Khartoum)|Asia\/(Dubai|Riyadh|Qatar|Kuwait|Bahrain|Muscat|Baghdad|Amman|Karachi|Dhaka|Jakarta|Makassar|Jayapura|Brunei|Tehran|Kabul)|Europe\/Istanbul)/,lang:["ar","ur","fa","ms","id","tr","bn"]},
EU:{tz:/^Europe\//}
};
function inG(n){var g=G[n];if(!g)return false;if(g.tz&&g.tz.test(tz))return true;if(g.lang&&g.lang.indexOf(lang)>-1)return true;return false}
var known=false;for(var k in G){if(k!=="MUSLIM"&&k!=="EU"&&k!=="CHINA"&&G[k].tz.test(tz)){known=true}}
if(/^Europe\//.test(tz))known=true;
function inRegion(r){if(!r||!r.length||r[0]==="ALL")return true;
for(var i=0;i<r.length;i++){if(r[i]==="US"){if(inG("US")||(!known&&!/^(Africa|Asia|Australia|Pacific|Indian|Atlantic)\//.test(tz)))return true}else if(inG(r[i]))return true}return false}
var south=/^(Australia\/|Antarctica\/|Pacific\/(Auckland|Fiji|Chatham|Tongatapu)|America\/(Sao_Paulo|Argentina|Buenos_Aires|Santiago|Montevideo|Lima|La_Paz|Asuncion|Bahia|Fortaleza|Recife|Manaus)|Africa\/(Johannesburg|Maseru|Mbabane|Windhoek|Gaborone|Harare|Lusaka|Maputo))/.test(tz);
var now=new Date();if(q.get("on")&&/^\d{4}-\d{2}-\d{2}$/.test(q.get("on")))now=new Date(q.get("on")+"T12:00:00");
function p(n){return(n<10?"0":"")+n}
var ymd=now.getFullYear()+"-"+p(now.getMonth()+1)+"-"+p(now.getDate()),md=ymd.slice(5);
function inWin(w){var a=w.split("/"),f=a[0],t=a[1];
if(f.length>5)return ymd>=f&&ymd<=t;
return f<=t?(md>=f&&md<=t):(md>=f||md<=t)}
function active(th){var w=th.w;if(!Array.isArray(w))w=south?w.s:w.n;w=w||[];for(var i=0;i<w.length;i++)if(inWin(w[i]))return true;return false}
var T=window.AION_THEMES||[],pick=null;
if(F){for(var i=0;i<T.length;i++)if(T[i].id===F)pick=T[i]}
else{var c=T.filter(function(t){return active(t)&&inRegion(t.regions)&&!(t.except&&inRegion(t.except))});
c.sort(function(a,b){return b.pri-a.pri});pick=c[0]||null}
function start(){if(!pick)return;
var h=d.documentElement,st=d.createElement("style");
h.classList.add("th-on");h.setAttribute("data-th",pick.id);
st.textContent="html.th-on{--thh:"+(pick.kind==="offer"?"52px":"40px")+"}@media(max-width:700px){html.th-on{--thh:"+(pick.kind==="offer"?"76px":"44px")+"}}html.th-on body{padding-top:var(--thh)}html.th-on .th-bar,html.th-on .xm-bar{position:absolute;top:0;left:0;right:0;height:var(--thh);box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:0 12px;margin:0}";
d.head.appendChild(st);
if(pick.legacy)css("themes/"+pick.id+"/"+pick.id+".css");else{css("themes/themes.css");setVars(pick)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",function(){render(pick)});else render(pick);
}
function css(h){var l=d.createElement("link");l.rel="stylesheet";l.href=h;d.head.appendChild(l)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var M={heart:"M20 34C6 24 5 13 12 9c4-2 7 1 8 4 1-3 4-6 8-4 7 4 6 15-8 25z",leaf:"M8 32C8 14 20 6 34 6c0 16-10 28-26 26zM8 32L26 14",sun:"M20 13a7 7 0 1 0 .1 0zM20 2v6M20 32v6M2 20h6M32 20h6M7 7l4 4M29 29l4 4M33 7l-4 4M11 29l-4 4",wave:"M2 14q6-8 12 0t12 0t12 0M2 26q6-8 12 0t12 0t12 0",star:"M20 3l4 12 13 1-10 8 4 13-11-7-11 7 4-13-10-8 13-1z",lantern:"M14 5h12M16 5v5M24 5v5M11 13c0-3 4-3 9-3s9 0 9 3v14c0 3-4 3-9 3s-9 0-9-3zM20 30v6M11 20h18",candle:"M16 18h8v17h-8zM20 5c4 5 4 8 0 10c-4-2-4-5 0-10z",marigold:"M20 14a6 6 0 1 0 .1 0zM20 3a5 5 0 1 0 .1 0zM20 29a5 5 0 1 0 .1 0zM3 20a5 5 0 1 0 .1 0zM29 20a5 5 0 1 0 .1 0zM8 8a5 5 0 1 0 .1 0zM32 8a5 5 0 1 0 .1 0zM8 32a5 5 0 1 0 .1 0zM32 32a5 5 0 1 0 .1 0z",snow:"M20 3v34M5 11l30 18M35 11L5 29",sprig:"M20 37V8M20 17l-8-6M20 17l8-6M20 26l-9-6M20 26l9-6",notebook:"M9 5h22v31H9zM9 12h22M14 19h12M14 25h12",pencil:"M8 33l3-9 18-18 6 6-18 18zM11 24l6 6",diya:"M5 24c0 8 8 11 15 11s15-3 15-11zM20 22c-5-5-3-10 0-15c3 5 5 10 0 15z",confetti:"M6 8l5 3M30 6l-2 6M12 30l6-2M32 28l4 4M20 18l4-2M4 22h5M26 34a2 2 0 1 0 .1 0M10 18a2 2 0 1 0 .1 0M34 16a2 2 0 1 0 .1 0",tick:"M6 8v24M13 8v24M20 8v24M27 8v24M3 29L32 11",burst:"M20 3v8M20 29v8M3 20h8M29 20h8M8 8l6 6M26 26l6 6M32 8l-6 6M14 26l-6 6",moon:"M20 7a13 13 0 1 0 .1 0z",pumpkin:"M20 11c-9-3-16 3-16 11s7 12 16 12 16-4 16-12-7-14-16-11zM20 11c-1-3 0-6 3-8M20 11v22M12 13c-4 6-4 14 0 19M28 13c4 6 4 14 0 19",bloom:"M20 20a5 5 0 1 0 .1 0M20 15c-6-8-2-12 0-12s6 4 0 12zM25 20c8-6 12-2 12 0s-4 6-12 0zM20 25c6 8 2 12 0 12s-6-4 0-12zM15 20c-8 6-12 2-12 0s4-6 12 0z"};
function tile(th){var c=th.c,ms=th.m,P=[[14,12,-8],[116,14,8],[60,78,-6],[156,76,10],[16,146,6],[112,150,-8]],s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220"><defs><filter id="w" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs><rect width="220" height="220" fill="'+c.bg+'"/>';
for(var j=0;j<5;j++)s+='<rect x="0" y="'+(10+j*44)+'" width="220" height="20" fill="'+c.acc+'" fill-opacity=".13"/>';
s+='<g filter="url(#w)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">';
for(var i=0;i<P.length;i++){var m=ms[i%ms.length],f=i%2?c.acc:"none",st=i%2?c.acc:c.ink;
s+='<g transform="translate('+P[i][0]+' '+P[i][1]+') rotate('+P[i][2]+') scale(1.35)"><path d="'+M[m]+'" fill="'+f+'" fill-opacity="'+(f==="none"?0:.9)+'" stroke="'+st+'"/></g>'}
return"url(\"data:image/svg+xml;utf8,"+encodeURIComponent(s+"</g></svg>").replace(/"/g,"%22")+"\")"}
function setVars(th){var r=d.documentElement,c=th.c;r.style.setProperty("--tb",c.bg);r.style.setProperty("--ti",c.ink);r.style.setProperty("--ta",c.acc);r.style.setProperty("--tp",c.paper);r.style.setProperty("--tt",tile(th))}
function render(th){
var b=d.body,r=d.documentElement;
b.classList.add("th");b.setAttribute("data-theme",th.id);
if(th.legacy){if(window.AION_LEGACY&&window.AION_LEGACY[th.id])window.AION_LEGACY[th.id]();return}
var bar=d.createElement("div");bar.className="th-bar "+(th.kind==="offer"?"th-offer":"th-greet");
bar.innerHTML=th.kind==="offer"?'<a href="#contact"><b>'+esc(th.lead)+'</b> Starter Scenes · $149.</a>':'<span>'+esc(th.lead)+'</span>';
b.insertBefore(bar,b.firstChild);
if(th.kind!=="offer")return;
var hero=d.querySelector(".hero");
var sec=d.createElement("section");sec.className="th-deal";sec.id="seasonal-offer";
sec.innerHTML='<div class="th-panel"><div class="tx"><p class="e">'+esc(th.label)+'</p><h2>First set free.</h2><p class="sub">'+esc(th.sub)+'</p><p class="f">Four frames for one of your product lines, made before any money is discussed. If you like them, you pay what they are worth. If not, you owe nothing.</p><a class="btn" href="#contact">Get your free set</a></div></div>';
if(hero&&hero.parentNode)hero.parentNode.insertBefore(sec,hero.nextSibling);
var f=d.querySelector("footer");if(f){var st=d.createElement("div");st.className="th-strip";f.parentNode.insertBefore(st,f)}
}
start();
}catch(e){}
})();
