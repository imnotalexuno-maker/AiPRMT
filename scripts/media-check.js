"use strict";
const {spawnSync}=require("node:child_process");
let failed=false;
for(const tool of ["ffmpeg","ffprobe"]){const r=spawnSync(tool,["-version"],{encoding:"utf8"});if(r.status===0)console.log("[OK] "+tool+" available");else{console.error("[MISSING] "+tool+" not found in PATH");failed=true;}}
if(failed){console.error("Install FFmpeg/FFprobe and restart the terminal.");process.exitCode=1;}
