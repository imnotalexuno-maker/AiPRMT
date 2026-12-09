# AiPRMT 2.0.0

**Sistema modular para diseñar, preparar y revisar producciones de video asistidas por IA.**

AiPRMT no es un generador de video ni una IA propia: es una caja de herramientas que prepara instrucciones de producción, organiza módulos y ayuda a revisar archivos audiovisuales con FFmpeg. Puedes usar los prompts con ChatGPT, Gemini, Claude, Grok, Antigravity u otro generador compatible.

## Descargas

- **ZIP del código fuente de la rama v2.0.0:** [Descargar AiPRMT 2.0.0 (.zip)](https://github.com/imnotalexuno-maker/AiPRMT/archive/refs/heads/v2.0.0.zip)
- **Repositorio:** https://github.com/imnotalexuno-maker/AiPRMT/tree/v2.0.0
- **Guía para distintas IA:** [docs/AI_GUIDE.md](docs/AI_GUIDE.md)
- **Instalación y comandos:** [docs/QUICKSTART.md](docs/QUICKSTART.md)

> El ZIP de la rama contiene el código fuente. No es un instalador APK ni incluye FFmpeg, modelos 3D, voces, música o servicios de IA.

## Novedades 2.0.0

- 20 módulos oficiales en la tienda local.
- Revisio_Fix habilitado de forma predeterminada.
- Prompts de Shorts de **40–80 segundos** y videos largos de **1–7 minutos**.
- Instrucciones ampliadas para narración, estructura, escenas, cámara, iluminación, audio, subtítulos y continuidad.
- Auditoría orientativa de modelos 3D: mallas, normales, UV, materiales, texturas, rigs y clips.
- Inspección de streams y perfiles de render de 60, 90, 120, 144, 165, 210 y 244 FPS.
- Reportes de análisis en JSON y salida corregida separada del archivo original.
- Documentación de arquitectura, pipeline, FPS, integridad de assets y uso con distintos proveedores de IA.

## Los 20 plugins

| Plugin | Función |
|---|---|
| Revisio_Fix | Revisión audiovisual, silencios y congelamientos |
| Story Architect | Estructura narrativa y progresión |
| Hook Lab | Ideas de apertura y ganchos |
| Narration Studio | Narración completa y natural |
| Scene Director | Plan de escenas con timecodes |
| Camera Motion | Movimientos de cámara |
| 3D Model Audit | Lista de comprobación de modelos 3D |
| Continuity Guard | Continuidad de personajes y escenarios |
| Loop Detector | Señala posibles bucles repetidos en instrucciones |
| Silence Guard | Control de pausas y silencios previstos |
| Audio Layer | Capas de diálogo, ambiente y música |
| SFX Designer | Diseño de efectos sincronizados |
| Music Director | Arco musical y ducking |
| Subtitle Sync | Segmentación y sincronización de subtítulos |
| Pacing Editor | Ritmo y densidad informativa |
| Transition Lab | Transiciones motivadas |
| Color Grade | Corrección y coherencia de color |
| FPS Validator | Validación de FPS y límites |
| Render Optimizer | Parámetros de exportación |
| Asset Integrity | Comprobaciones de archivos y dependencias |

Los plugins son módulos de apoyo ejecutables localmente; varios entregan listas de comprobación e instrucciones, no reparaciones automáticas de un proyecto de edición.

## Instalación

### Windows
1. Instala Node.js 18 o superior y FFmpeg/FFprobe.
2. Abre PowerShell:
   ```powershell
   git clone --branch v2.0.0 https://github.com/imnotalexuno-maker/AiPRMT.git
   cd AiPRMT
   npm test
   npm start -- help
   ```

### Linux
Instala Node.js 18+, Git y FFmpeg desde el gestor de paquetes de tu distribución. Después ejecuta los mismos comandos de clonación y prueba.

### macOS
Con Homebrew instalado:
```bash
brew install node ffmpeg git
git clone --branch v2.0.0 https://github.com/imnotalexuno-maker/AiPRMT.git
cd AiPRMT
npm test
npm start -- help
```

### Android / Termux
```bash
pkg update
pkg install nodejs git ffmpeg
git clone --branch v2.0.0 https://github.com/imnotalexuno-maker/AiPRMT.git
cd AiPRMT
npm test
npm start -- help
```
El renderizado de video pesado puede ser lento o quedarse sin memoria en teléfonos. Para proyectos grandes usa una PC.

## Uso rápido

Generar instrucciones para un Short:
```bash
npm run prompt -- --topic "¿Qué pasaría si la Luna desapareciera?" --mode shorts
```

Video largo:
```bash
npm run prompt -- --topic "Cómo se forman las estrellas" --mode long --duration "4 minutos"
```

Ver la tienda:
```bash
npm run plugins
```

Activar o desactivar un plugin:
```bash
npm run plugins:enable -- hook-lab
npm run plugins:disable -- hook-lab
```

Revisar un video:
```bash
npm run media:check -- "Output/Videos/video.mp4"
npm run video:review -- "Output/Videos/video.mp4"
```

Renderizar una copia a 60 FPS:
```bash
npm run video:render -- "Output/Videos/video.mp4" --fps 60
```

## Revisio_Fix y el problema de animaciones en bucle

Revisio_Fix analiza silencios, congelamientos y segmentos donde coinciden ambas señales. Puede mezclar una narración proporcionada y una pista musical/ambiente a volumen bajo en una copia nueva. Nunca debe sobrescribir el original.

```bash
npm run video:review -- "video.mp4" --fix --narration "Assets/Audio/Voiceover/voz.wav" --music "Assets/Audio/BackgroundMusic/fondo.mp3"
```

**Límite importante:** una coincidencia de silencio y congelamiento no demuestra que una animación esté en bucle. El módulo Loop Detector revisa instrucciones/planes; no detecta de forma fiable ciclos visuales repetidos dentro de cualquier video. La detección visual avanzada y el reemplazo automático de escenas requieren un módulo de visión/generación adicional. Añadir música no sustituye una narración ausente.

## FPS y calidad

Perfiles disponibles: 60, 90, 120, 144, 165, 210 y 244 FPS; también puedes preservar la tasa de origen con `--fps source`. Convertir a una tasa superior mediante el filtro actual de FFmpeg duplica o muestrea fotogramas: **no crea movimiento intermedio real**. Para interpolación auténtica hace falta una herramienta óptica/IA específica. La compatibilidad final depende del editor, códec, hardware y plataforma.

## Estructura

- `src/`: CLI, motor de prompts, gestor de plugins, inspección y render.
- `Extensions/Plugins/`: Core, Modules, Store y registry.
- `Prompts/Templates/`: plantillas Shorts y long-form.
- `Assets/`: recursos locales de audio y modelos.
- `Output/`: prompts, reportes y videos generados.
- `docs/`: tutoriales y documentación técnica.
- `tests/`: pruebas automatizadas.

## Estado y limitaciones

- Requisitos: Node.js 18+, FFmpeg y FFprobe para operaciones multimedia.
- Las IA externas se usan desde su propia aplicación o API; AiPRMT no incluye claves ni llama automáticamente a todos los proveedores.
- No genera por sí mismo videos, modelos 3D, voces o música.
- No repara automáticamente geometría 3D ni archivos de proyectos de editores.
- No todos los editores o plataformas aceptan tasas de FPS poco comunes.
- Revisa siempre el resultado visual y auditivo antes de publicarlo.

## Pruebas

`npm test` ejecuta las pruebas del proyecto. La integración continua de GitHub Actions se encarga de repetirlas en los cambios de la rama.

## Licencia

MIT. Consulta [LICENSE](LICENSE).
