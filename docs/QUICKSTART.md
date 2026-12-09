# Quick start
Requirements: Node.js 18+, FFmpeg and FFprobe.
npm start -- help
npm run prompt -- --topic "What if..." --mode shorts
npm run prompt -- --topic "How it works" --mode long --duration "4 minutes"
npm run plugins
npm run plugins:run -- narration-studio --topic "..."
npm run media:check -- "Output/Videos/input.mp4"
npm run video:review -- "Output/Videos/input.mp4"
npm run video:review -- "Output/Videos/input.mp4" --fix --narration "Assets/Audio/Voiceover/voice.wav"
npm run video:render -- "Output/Videos/input.mp4" --fps 60
npm test