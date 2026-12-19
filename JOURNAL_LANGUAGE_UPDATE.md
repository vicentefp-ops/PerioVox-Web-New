# Actualización pendiente de idiomas en el Journal

Este archivo documenta un cambio de contenido **aprobado para revisión** y **no aplicado**. Los cuerpos de estos artículos viven en SQLite fuera de git. Esta rama no escribe en la base de datos de producción, no publica el Journal y no despliega el origen.

Artículo (un solo registro bilingüe):

- ID: `073c3d0f-8d7c-4284-80f0-e76c4d26a7bb`
- Español: https://periovox.ai/es/journal/elegir-software-periodontograma-voz/
- Inglés: https://periovox.ai/journal/choosing-voice-periodontal-charting-software/
- `publishedAt`: `2026-10-13T22:32:37.364Z`
- `modifiedAt` observado: `2026-10-13T22:32:49.736Z`

Dónde está el contenido:

- El texto publicado se guarda en `journal.sqlite`, dentro de `JOURNAL_DATA_DIR` en el origen persistente (`journal-backend.periovox.ai`). En local, el equivalente es `.journal-data/`, ignorado por git.
- El repositorio no versiona esos cuerpos. `.gitignore` excluye `.journal-data/` y `journal-seed.enc`.
- Las páginas públicas del Journal se sirven desde ese origen, no desde el HTML estático de Vercel.
- En git solo hay metadatos auxiliares: títulos en `scripts/llms-journal.mjs` y el snippet de búsqueda en inglés en `server/journal-search-snippets.mjs`. Esos campos no mencionan 97 idiomas ni la lista antigua de tres idiomas de interfaz.

## Texto del artículo

Sustituir solo estas frases. Conservar el resto del Markdown, títulos, subtítulos, SEO, FAQ del artículo y enlaces.

### Español — sección 3

Antes:

```md
PerioVox entiende dictados en **97 idiomas**. La interfaz de la aplicación está disponible en **español, inglés y francés**. Esta distinción permite saber en qué idioma puedes introducir los datos y en cuál leerás menús, botones y etiquetas.
```

Después:

```md
PerioVox entiende dictados en **99 idiomas**. La interfaz de la aplicación está disponible en **español, inglés, francés, portugués de Brasil, italiano y alemán**. Esta distinción permite saber en qué idioma puedes introducir los datos y en cuál leerás menús, botones y etiquetas.
```

### Inglés — sección 3

Antes:

```md
PerioVox understands dictation in **97 languages**. The application interface is available in **Spanish, English, and French**. This distinction clarifies which language you can enter data in and which one you will read menus, buttons, and labels in.
```

Después:

```md
PerioVox understands dictation in **99 languages**. The application interface is available in **English, Spanish, French, Brazilian Portuguese, Italian and German**. This distinction clarifies which language you can enter data in and which one you will read menus, buttons, and labels in.
```

La lista inglesa sigue el orden de la página principal (`src/translations.ts`).

Campos que **no** hay que cambiar, porque no contienen 97 idiomas ni la lista de tres idiomas:

- `title`, `summary`, `seoTitle`, `seoDescription`, `coverAlt` en ambos idiomas
- Preguntas frecuentes del artículo
- Snippet público en inglés (`Choose Free Voice Perio Charting Software | PerioVox`)

## Datos estructurados observados en producción

Revisión de las páginas públicas el 19 de diciembre de 2026.

`BlogPosting` y `WebPage` de ambos artículos no mencionan 97 idiomas ni tres idiomas de interfaz. `BlogPosting.description` sale del subtítulo; `WebPage` usa el título y la descripción SEO. Esos campos pueden quedarse igual.

El nodo `SoftwareApplication` de esas mismas páginas **sí** está desfasado respecto a la web principal y respecto a `src/seo.ts` en `main`:

| Campo | Journal en producción ahora | `src/seo.ts` en `main` y portada pública |
| --- | --- | --- |
| `inLanguage` | `["es","en","fr"]` | `["es","en","fr","pt-BR","it","de"]` |
| descripción ES | `Dictado en 97 idiomas, comparativas entre visitas, Lang, IDRA, informes por QR y exportación CSV.` | `Dictado en 99 idiomas, interfaz en seis idiomas, comparativas entre visitas, Lang, IDRA, informes por QR y exportación CSV.` |
| descripción EN | `Dictation in 97 languages, visit comparisons, Lang, IDRA, QR patient reports and CSV export.` | `Dictation in 99 languages, app interface in six languages, visit comparisons, Lang, IDRA, QR patient reports and CSV export.` |
| `featureList` ES | `Dictado en 97 idiomas` | `Dictado en 99 idiomas` y `Interfaz en seis idiomas` |
| `featureList` EN | `Dictation in 97 languages` | `Dictation in 99 languages` y `App interface in six languages` |

Ese JSON-LD lo genera el origen del Journal con el código desplegado allí (`journalSchema` reutiliza `homeSchema` de `src/seo.ts`). No forma parte del cuerpo SQLite. Esta rama no modifica `src/seo.ts`, porque `main` ya tiene el esquema correcto. El Journal público seguirá emitiendo el esquema antiguo hasta que el origen se redespliegue con ese código, después de la aprobación de Vicente.

Los artículos no generan `FAQPage`.

## Procedimiento posterior a la aprobación de Vicente

No ejecutar estos pasos desde esta rama ni antes de esa aprobación.

1. Confirmar de nuevo el texto público de ambas URLs. Si el párrafo de idiomas ya no coincide con el «Antes» de este archivo, detenerse y revisar el artículo actual.
2. Hacer una copia de seguridad del directorio `JOURNAL_DATA_DIR` del origen, incluido `journal.sqlite`.
3. Entrar en https://periovox.ai/journal/admin/ con la cuenta editorial.
4. Abrir el artículo «Periodontograma por voz: 7 criterios para elegir software».
5. En el cuerpo en español, sustituir solo la frase de la sección 3 por el texto «Después».
6. En el cuerpo en inglés, sustituir solo la frase de la sección 3 por el texto «Después». No usar la traducción automática de Gemini: reescribiría otras frases.
7. No cambiar título, subtítulo, SEO, portada, FAQ ni el resto del Markdown.
8. Guardar el borrador y usar «Actualizar ES + EN» para publicar ambos idiomas a la vez.
9. Comprobar en las dos URLs públicas que el párrafo visible dice 99 idiomas y enumera los seis idiomas de interfaz, y que no queda ninguna mención a 97.
10. Redesplegar el origen del Journal con el código de `main` (o de `main` ya fusionado, cuando Vicente lo autorice) para que el JSON-LD `SoftwareApplication` de esas páginas pase a 99 idiomas e interfaz en seis idiomas. Un despliegue solo de Vercel no actualiza esas páginas.
11. Volver a leer el JSON-LD de ambas URLs y confirmar `inLanguage` con `pt-BR`, `it` y `de`, y las menciones a 99 idiomas e interfaz en seis idiomas.

Si hubiera que revertir el texto, restaurar la copia de seguridad de SQLite o volver a publicar el párrafo «Antes».
