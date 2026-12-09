"use strict";
const fs=require("node:fs"),path=require("node:path");
function generatePrompt(o){const p=path.join(__dirname,"..","Prompts/Templates/short-video.md");return fs.readFileSync(p,"utf8").replace(/\{\{([A-Z_]+)\}\}/g,(_,k)=>({TOPIC:o.topic,PLATFORM:o.platform,STYLE:o.style,DURATION:o.duration,LANGUAGE:o.language}[k]||""));}
module.exports={generatePrompt};
