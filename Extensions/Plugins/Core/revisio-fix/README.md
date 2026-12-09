# Revisio_Fix

The default-enabled post-production review plugin.

- Uses FFprobe to inspect streams and duration.
- Scans for long silences, black segments, frozen frames, and audio peak information.
- In correction mode, creates a separate MP4 and mixes a low-volume ambient bed at 8%.
- Re-checks the corrected copy and writes a JSON report.
- Watches `Output/Videos/` while `npm run watch:videos` is running.

Commands:
```bash
npm run media:check
npm run video:review -- "Output/Videos/clip.mp4"
npm run video:review -- "Output/Videos/clip.mp4" --fix
npm run video:review -- "Output/Videos/clip.mp4" --fix --music "Assets/Audio/BackgroundMusic/track.mp3"
npm run watch:videos
```

Without a supplied music track, the plugin generates a quiet ambient tone. It masks audio gaps; it does not cut video time. Black and frozen frames are reported for human review, not automatically deleted. The source file is never overwritten.
