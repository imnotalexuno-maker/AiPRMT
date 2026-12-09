"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {generatePrompt}=require("../src/prompt-engine");
const plugins=require("../src/plugin-manager");
test("prompt template inserts topic and platform",()=>{const p=generatePrompt({topic:"What if?",platform:"shorts",style:"3D",duration:"30 seconds",language:"Spanish"});assert.match(p,/What if\?/);assert.match(p,/shorts/);assert.match(p,/30 seconds/);});
test("Revisio_Fix is enabled by default",()=>assert.equal(plugins.isEnabled("revisio-fix"),true));
