// Merges themes/*/theme.json into themes/themes.json and a preview gallery. Run: node themes/build.js
const fs=require("fs"),path=require("path");
const dir=__dirname,out=[];
for(const n of fs.readdirSync(dir)){const f=path.join(dir,n,"theme.json");if(fs.existsSync(f))out.push(JSON.parse(fs.readFileSync(f,"utf8")))}
out.sort((a,b)=>b.pri-a.pri||a.id.localeCompare(b.id));
const data=out.map(({note,...t})=>t);fs.writeFileSync(path.join(dir,"themes.json"),JSON.stringify(data));let lg="window.AION_LEGACY={";for(const t of data)if(t.legacy){lg+=JSON.stringify(t.id)+":function(){"+fs.readFileSync(path.join(dir,t.id,t.id+".js"),"utf8")+"\n},"}lg+="};";fs.writeFileSync(path.join(dir,"themes.js"),"window.AION_THEMES="+JSON.stringify(data)+";"+lg);
fs.writeFileSync(path.join(dir,"preview.html"),'<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Theme preview</title><body style="font:16px system-ui;padding:24px;max-width:640px"><h1>Theme preview</h1><p>Each link shows the live site with that theme forced on. Add ?theme=off to switch themes off.</p><ul>'+out.map(t=>'<li><a href="../?theme='+t.id+'">'+t.id+'</a> ('+t.kind+', '+t.label+')'+(t.note?' - '+t.note:'')+'</li>').join("")+'</ul></body>');
console.log(out.length+" themes");
