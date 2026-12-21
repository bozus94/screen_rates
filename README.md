# G&S Envíos — Pantallas de tasas de cambio

Sitio estático para las pantallas de cartelería digital de G&S Envíos. Muestra tasas de envío de
dinero por país y tipos de cambio de divisas, permite exportar una tarjeta de tasa como imagen e
incluye dos páginas internas para consultar el sistema de diseño.

Cada página se sirve directamente. `index.html` y `export.html` cargan `agency-config.js` para
compartir el catálogo de agencias y `shared-data.js` para mapear filas CSV, escapar HTML y formatear
tasas; la presentación de cada página sigue siendo propia.
El proyecto no tiene proceso de compilación, gestor de paquetes, tests ni pipeline.

## Páginas

| Archivo | Qué contiene | Uso previsto |
| --- | --- | --- |
| `index.html` | Cabecera con agencia y fecha, carrusel de tasas, anuncios, carrusel de divisas y estado de actualización. | Producción en televisores Samsung Tizen S2, S4 y S5. |
| `export.html` | Selector de país, tarjeta de tasa y descarga de la tarjeta como PNG. | Herramienta de escritorio. |
| `themes.html` | Muestras del tema Oficial y Alternativo en modo claro y oscuro. | Herramienta interna de escritorio. |
| `rules.html` | Visor visual interno con un bloque `.cursorrules` copiable. No es fuente normativa. | Documentación interna. |

Las páginas no están enlazadas entre sí; se accede a cada una por su URL.

En el CSV externo de anuncios, `url` contiene el nombre del archivo (por ejemplo, `horario.png`).
La pantalla concatena ese nombre con `assets/ads/` mediante `ADS_PATH` de `index.html`; las imágenes correspondientes
deben estar en esa carpeta y publicadas con el sitio. `ADS_CSV_URL` sigue apuntando al catálogo
Apps Script.

## Datos y funcionamiento

`index.html` y `export.html` consultan CSV publicados por Web Apps de Google Apps Script, conectados
a hojas de cálculo. Ambas usan `shared-data.js` para tokenizar y mapear filas CSV, escapar texto dinámico en HTML y formatear tasas de envío. La
pantalla principal recibe envíos y divisas y actualiza los datos cada 15 min; su carrusel cambia cada
10 s. La exportación consume las filas de envíos y genera una imagen mediante `html2canvas`.

La pantalla Tizen usa JavaScript ES5, XMLHttpRequest y JSONP para el modelo `s4-tizen24`. Las otras
páginas pueden usar JavaScript y CSS modernos. La estructura del CSV y los detalles de actualización
están en [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md).

## Requisitos y ejecución local

Sirve la carpeta por HTTP: abrirla con `file://` puede bloquear las peticiones de datos externos.
No hace falta instalar dependencias ni compilar.

1. **VS Code Live Server (recomendado):** iniciar Live Server en la carpeta. El puerto está
   configurado como `5504`; normalmente queda disponible en `http://127.0.0.1:5504/`.
2. **Laragon / Apache:** abrir la carpeta mediante el host virtual o la ruta local servida por Apache.

`wrangler.jsonc` contiene configuración de publicación estática en Cloudflare, pero no se incluyen
comandos ni scripts de despliegue.

## URLs y parámetros

| URL | Resultado |
| --- | --- |
| `/index.html` | Página de prueba sin agencia; la cabecera queda vacía intencionalmente. En producción, cada pantalla usa `?agency=<clave>`. |
| `/index.html?agency=badalona` | Pantalla usando la agencia indicada; las claves están en `agency-config.js`. |
| `/export.html` | Tarjeta del primer país devuelto por el CSV. |
| `/export.html?pais=<clave>` | Preselecciona el país indicado por su clave. |

## Estructura del proyecto

```text
screen_rates/
├── index.html              Pantalla de cartelería (CSS y JavaScript en línea)
├── export.html             Generador de tarjeta PNG
├── agency-config.js        Catálogo público de agencias compartido (ES5)
├── shared-data.js          Parser y mapeo CSV, escape HTML y formato de tasas compartidos (ES5)
├── themes.html             Visor de temas
├── rules.html              Visor visual y bloque .cursorrules copiable
├── RULES.md                Referencia a la versión adoptada de la biblioteca central
├── theme.md                Tema elegido para esta pantalla
├── PROJECT_CONTEXT.md      Funcionamiento, datos, assets y problemas conocidos
├── AGENTS.md               Instrucciones de trabajo para agentes
├── log-changes.md          Registro de cambios con códigos de reversión
├── wrangler.jsonc          Configuración de assets para Cloudflare
├── .gitignore
├── .vscode/
│   └── settings.json       Puerto de Live Server: 5504
└── assets/
    ├── logo/
    │   └── logo.svg        Logotipo usado por index.html
    ├── flags/              Banderas SVG usadas por index.html
    ├── visuals/            Imágenes PNG usadas por export.html
    └── ads/                Imágenes de anuncios referenciadas por nombre en el CSV externo
```

## Tecnologías

- HTML5, CSS3 y JavaScript sin frameworks.
- JavaScript ES5 en `index.html` y `shared-data.js` para compatibilidad con Tizen; ES6+ en las
  herramientas internas y el exportador.
- Google Apps Script como origen de los CSV.
- Google Fonts (Montserrat y Poppins) y `html2canvas` 1.4.1 cargados desde CDN.
- Cloudflare Workers con assets estáticos, descrito en `wrangler.jsonc`.

No hay `package.json`, gestor de paquetes, dependencias locales ni pipeline.

## Documentación

- [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md): flujo de datos, contrato CSV, comportamiento de cada
  página, assets y problemas conocidos.
- [`AGENTS.md`](AGENTS.md): restricciones y pautas para modificar el repositorio.
- [`RULES.md`](RULES.md): versión de identidad central adoptada por este proyecto.
- [`theme.md`](theme.md): decisión de tema local para `index.html`.
- [`rules.html`](rules.html) y [`themes.html`](themes.html): visores de apoyo; consulta la biblioteca
  central para las reglas normativas de marca y temas.
- [Biblioteca central G&SENVIOS](https://github.com/bozus94/gsenvios-brand/tree/accdbe3e3cbfc9cfdb99978674ad474c781f7a3c): identidad, temas y criterios web compartidos.
