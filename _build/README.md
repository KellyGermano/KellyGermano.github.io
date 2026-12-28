# Cómo cambiar la web y el CV

Todo el texto está en `content.mjs`, en español, inglés y portugués. La web y el CV salen de ahí, así que siempre coinciden.

```bash
node _build/build.mjs            # genera el HTML y los tres PDF (necesita Playwright)
node _build/build.mjs --no-pdf   # solo el HTML
```

Los `index.html`, `sitemap.xml` y los PDF de `cv/` son generados: no los edites a mano. El diseño está en `style.css`. La demo (`demand-forecasting/`) sí se edita directamente.

GitHub Pages no publica esta carpeta porque empieza por guion bajo.
