"use strict";
const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..","Extensions/Plugins"),reg=path.join(root,"registry.json"),cat=path.join(root,"store/catalog.json");
function read(){return JSON.parse(fs.readFileSync(reg,"utf8"));}
function isEnabled(id){return read().plugins.some(p=>p.id===id&&p.enabled);}
function setEnabled(id,on){const d=read(),p=d.plugins.find(x=>x.id===id);if(!p)throw Error("Unknown plugin: "+id);p.enabled=on;fs.writeFileSync(reg,JSON.stringify(d,null,2)+"\n");console.log(id+(on?" enabled.":" disabled."));}
function showStore(){const c=JSON.parse(fs.readFileSync(cat,"utf8")),r=read();console.log("AiPRMT Official Plugin Store");for(const p of c.plugins){const s=r.plugins.find(x=>x.id===p.id);console.log((s?.enabled?"[ON] ":"[OFF] ")+p.name+" — "+p.description);}console.log("Official bundled plugins only; no third-party downloads.");}
function showInfo(id){const p=JSON.parse(fs.readFileSync(cat,"utf8")).plugins.find(x=>x.id===id);if(!p)throw Error("Unknown plugin");console.log(JSON.stringify({...p,enabled:isEnabled(id)},null,2));}
module.exports={isEnabled,setEnabled,showStore,showInfo};
