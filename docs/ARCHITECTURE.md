# Architecture

AiPRMT separates prompt authoring from post-production.
- `src/prompt-engine.js`: template-driven prompt generation.
- `src/plugin-manager.js`: official plugin catalog and state.
- `Extensions/Plugins/Core`: bundled core plugins.
- `Prompts`: reusable prompt templates and thematic frameworks.
- `Output`: local generated prompts, videos, and reports.

Plugin state is stored in `Extensions/Plugins/registry.json`. The plugin store is a local catalog, not a remote marketplace.
