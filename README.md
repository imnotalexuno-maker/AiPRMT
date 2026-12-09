# AiPRMT

**Universal AI Prompt & Video Production Toolkit**

AiPRMT is a modular project for designing, organizing, validating, and improving prompts and production workflows for AI-generated videos. It is designed for YouTube Shorts, TikTok, Instagram Reels, and longer-form content.

> Initial clean foundation. Version: `1.0.0`.

## Goals

- Build structured prompts from reusable templates and themes.
- Support multiple visual styles, aspect ratios, platforms, and narrative formats.
- Keep AI-provider integrations modular; no API key is required for the local prompt workflow.
- Provide an official plugin system with explicit enable/disable controls.
- Review rendered videos with `Revisio_Fix`, preserving originals and producing a separate corrected output.
- Keep generated media, reports, and project assets organized.

## Requirements

- Node.js 18 or newer
- npm
- FFmpeg and FFprobe for video inspection and post-processing (`Revisio_Fix`)

## Quick start

```bash
npm install
npm start
npm run prompt -- --topic "What if the Moon disappeared for 24 hours?" --platform shorts
npm test
```

To watch the video output folder and automatically review new videos:

```bash
npm run media:check
npm run watch:videos
```

Place completed renders in `Output/Videos/`. The watcher creates a `-fixed.mp4` copy and a JSON report when the review plugin is enabled. Original files are not overwritten.

## Main commands

| Command | Purpose |
| --- | --- |
| `npm start` | Show project status and available commands |
| `npm run prompt -- --topic "..."` | Generate a structured prompt |
| `npm run plugins:store` | List official plugins and their states |
| `npm run plugins:enable -- revisio-fix` | Enable the video review plugin |
| `npm run plugins:disable -- revisio-fix` | Disable the video review plugin |
| `npm run media:check` | Check FFmpeg and FFprobe availability |
| `npm run video:review -- <file> --fix` | Review and optionally process one video |
| `npm run watch:videos` | Watch `Output/Videos/` for completed renders |
| `npm test` | Run project tests |

## Project structure

```text
AiPRMT/
├── Prompts/                 # Prompt templates and themes
├── Examples/                # Example projects and outputs
├── Assets/                  # Images, icons, audio, fonts, templates
├── src/                     # CLI, prompt engine, config and utilities
├── Extensions/Plugins/      # Official modular plugins
├── Output/                  # Generated videos and reports (gitignored)
├── docs/                    # Architecture and usage documentation
├── scripts/                 # Development and release helpers
├── tests/                   # Automated tests
└── .github/workflows/       # CI
```

## Plugins

Plugins shipped with AiPRMT are official project modules, not a third-party download marketplace. Their state is stored in `Extensions/Plugins/registry.json`.

`Revisio_Fix` is included and enabled by default. It detects long silent sections, black frames, frozen frames, and audio-level risks. With `--fix`, it can remove configured long silences and black segments, add a quiet background bed, and re-check the exported copy. Frozen frames are reported, not automatically cut, because they may be intentional.

## Safety and reliability

- API keys belong in environment variables or a local `.env` file; never commit secrets.
- Video processing requires FFmpeg/FFprobe installed in the same environment.
- Automatic corrections are conservative and never replace the source video.
- Always inspect the corrected output before publishing.

## Versioning

AiPRMT uses Semantic Versioning. The initial clean repository baseline is `1.0.0`. Releases are documented in `CHANGELOG.md` and tagged as `v1.0.0`, `v1.0.1`, and so on.

## License

MIT. See [LICENSE](LICENSE).
