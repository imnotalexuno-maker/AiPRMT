# Guía: usar AiPRMT 2.0.0 con distintas IA

## 1. Cómo funciona el flujo

AiPRMT prepara un brief/prompt de producción. La IA que elijas interpreta ese prompt y genera guion, storyboard o instrucciones para tu generador de video. Después importas los resultados a tu editor y usas las herramientas locales de AiPRMT para revisar medios.

AiPRMT no inicia sesión en ChatGPT/Gemini/Claude, no consume automáticamente sus créditos y no necesita que pegues claves API para el flujo manual.

## 2. Preparar el proyecto

Instala Node.js 18+ y FFmpeg/FFprobe. Clona el repositorio y genera el prompt:

```bash
npm run prompt -- --topic "¿Qué pasaría si la Tierra dejara de girar?" --mode shorts
```

El prompt queda en `Output/Prompts/`. Ábrelo y copia el contenido completo.

Para un video explicativo de cuatro minutos:

```bash
npm run prompt -- --topic "Cómo funciona un motor a reacción" --mode long --duration "4 minutos"
```

## 3. ChatGPT

1. Abre ChatGPT y crea una conversación para el proyecto.
2. Pega el prompt completo de AiPRMT.
3. Añade: "Entrega primero el guion completo y después el storyboard por escenas con timecodes. No omitas narración ni audio."
4. Pide una revisión separada de continuidad, duración, datos y elementos faltantes.
5. Copia el guion/storyboard al generador de video y al editor que uses.

Consejo: si el resultado es demasiado corto, pide ampliar la explicación y las escenas sin superar el tiempo final indicado.

## 4. Google Gemini

1. Abre Gemini.
2. Pega el prompt completo.
3. Pide que mantenga la estructura de timecodes y que separe narración, visuales, cámara y audio.
4. Si tu cuenta permite adjuntar archivos, adjunta referencias o documentos que tengas derecho a utilizar y pide que contraste el guion con ellos.
5. Revisa nombres, cifras y afirmaciones antes de producir.

Consejo: para proyectos largos, solicita que entregue el guion por capítulos, pero que conserve una duración total de 1–7 minutos.

## 5. Claude

1. Abre Claude y pega el prompt.
2. Pide un guion con progresión narrativa, explicaciones completas y transiciones naturales.
3. Solicita una tabla de escenas con columnas: tiempo, voz, imagen, cámara, audio y transición.
4. Pide una segunda pasada para detectar repeticiones, contradicciones y partes sin información nueva.

Consejo: pídele que marque los datos que necesitan fuentes, en lugar de inventar referencias.

## 6. Grok u otros asistentes de texto

1. Copia el prompt de AiPRMT en el chat del asistente.
2. Indica el formato final (9:16 para Shorts o 16:9 para video horizontal).
3. Pide narración completa, storyboard y lista de recursos.
4. Si la IA ofrece búsqueda web, solicita fuentes verificables para afirmaciones actuales.
5. Verifica los datos fuera del modelo antes de publicar.

## 7. Google Antigravity y otros IDE con agentes

Antigravity y los IDE agénticos sirven mejor para trabajar con los archivos del proyecto y automatizar tareas de código; no asumas que son generadores audiovisuales.

1. Abre la carpeta raíz de AiPRMT en el IDE.
2. Pide al agente que lea primero `README.md`, `AI_OUTPUT_RULES.md`, `docs/ARCHITECTURE.md` y `docs/PLUGIN_SYSTEM.md`.
3. Dale una tarea acotada, por ejemplo: "Revisa el módulo Revisio_Fix, identifica errores reproducibles y agrega pruebas. No cambies el comportamiento sin documentarlo".
4. Exige que muestre archivos modificados y ejecute `npm test`.
5. Revisa el diff antes de aceptar cambios.

No entregues contraseñas, tokens ni claves API en el prompt. Usa el gestor seguro de secretos del entorno si una integración real lo requiere.

## 8. IA generadora de video o imagen

Para Runway, Kling, Luma, Veo, Sora u otro generador, usa la sección de escena del storyboard como prompt visual. Envía una escena por generación cuando el modelo no soporte secuencias largas.

Incluye:
- sujeto y acción visibles;
- entorno y hora/iluminación;
- composición, lente y movimiento de cámara;
- duración del clip y relación de aspecto;
- continuidad de vestuario, personaje y utilería;
- elementos que deben permanecer estables;
- restricciones para evitar texto ilegible, deformaciones o cambios de identidad visual.

La disponibilidad, límites y nombres de funciones cambian según proveedor y plan. No supongas que todos admiten los mismos FPS, duración o referencias.

## 9. Voz, música y edición

Genera la voz con una herramienta TTS de tu elección o grábala. Guarda el archivo en `Assets/Audio/Voiceover/`. Usa música original o con licencia adecuada en `Assets/Audio/BackgroundMusic/`.

Revisio_Fix puede mezclar esos archivos en una copia de salida:

```bash
npm run video:review -- "video.mp4" --fix --narration "Assets/Audio/Voiceover/voz.wav" --music "Assets/Audio/BackgroundMusic/fondo.mp3"
```

No uses música sin derechos adecuados. Comprueba que la voz sea inteligible y que los efectos no tapen el diálogo.

## 10. Revisión y exportación

```bash
npm run media:check -- "video.mp4"
npm run video:review -- "video.mp4"
npm run video:render -- "video.mp4" --fps source
npm test
```

Abre el archivo exportado y revisa inicio, final, sincronización, subtítulos, pausas, escenas repetidas, continuidad y audio. El análisis automático es una ayuda, no una certificación de calidad.

## 11. Plantilla para pedir una segunda revisión a cualquier IA

"Audita este guion/storyboard para AiPRMT 2.0. Comprueba que la duración coincida con el modo elegido, que cada escena aporte información, que la narración esté completa, que no existan pausas accidentales ni visuales repetidos, y que cámara, iluminación, audio y continuidad estén definidos. Señala problemas con timecodes o referencias exactas. No inventes datos ni afirmes haber inspeccionado archivos que no te he proporcionado. Devuelve una lista de errores, correcciones propuestas y una versión revisada."
