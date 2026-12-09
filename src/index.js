"use strict";
const {generatePrompt}=require("./prompt-engine");
const plugins=require("./plugin-manager");
const revisio=require("../Extensions/Plugins/Core/revisio-fix");
const fs=require("node:fs"),path=require("node:path");
function val(a,k,d=""){const i=a.indexOf(k);return i>=0&&a[i+1]&&!a[i+1].startsWith("--")?a[i+1]:d;}
async function main(a=process.argv.slice(2)){
 const [cmd,sub,...rest]=a;
 if(!cmd||cmd==="help"){console.log("AiPRMT 1.0.0\nCommands: prompt --topic <text> | plugins [enable|disable|info] <id> | video review <file> [--fix] | video watch | media:check | test");return;}
 if(cmd==="prompt"){const topic=val(a,"--topic");if(!topic)throw Error('Use --topic "your idea"');const out=generatePrompt({topic,platform:val(a,"--platform","shorts"),style:val(a,"--style","cinematic 3D"),duration:val(a,"--duration","45-60 seconds"),language:val(a,"--language","Spanish (Latin American)")});const dir=path.join(process.cwd(),"Output/Prompts");fs.mkdirSync(dir,{recursive:true});const file=path.join(dir,"prompt-"+Date.now()+".md");fs.writeFileSync(file,out+"\n");console.log(out+"\nSaved: "+file);return;}
 if(cmd==="plugins"){if(sub==="enable"||sub==="disable")plugins.setEnabled(rest[0],sub==="enable");else if(sub==="info")plugins.showInfo(rest[0]);else plugins.showStore();return;}
 if(cmd==="video"&&sub==="review"){const file=rest.find(x=>!x.startsWith("--"));if(!file)throw Error("Specify a video file.");console.log(JSON.stringify(revisio.review(file,{fix:rest.includes("--fix"),music:val(rest,"--music")}),null,2));return;}
 if(cmd==="video"&&sub==="watch"){if(!plugins.isEnabled("revisio-fix"))throw Error("Revisio_Fix is disabled.");revisio.watch();return;}
 console.log("Unknown command. Run npm start -- help");
}
main().catch(e=>{console.error("[AiPRMT] "+e.message);process.exitCode=1;});
