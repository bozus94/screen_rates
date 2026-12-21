# PROJECT_CONTEXT — Funcionamiento y mantenimiento

Documento de referencia para entender el proyecto antes de modificarlo. `README.md` resume el
propósito y la ejecución; `AGENTS.md` define las restricciones de trabajo; la identidad y los temas
de marca se rigen por la biblioteca central enlazada en `RULES.md`. Este documento describe el flujo
de datos, el comportamiento de cada página, los assets y los problemas conocidos. Los identificadores
P1-P21 permiten referirse a esos problemas sin depender de números de línea, que pueden cambiar.

## 1. Resumen del sistema
El proyecto contiene cuatro páginas estáticas que se sirven directamente. `index.html` y
`export.html` comparten `shared-data.js` para procesar CSV, escapar contenido HTML dinámico y
formatear tasas; no comparten estado en tiempo de ejecución ni interfaz:

| Página | Función | Datos |
| --- | --- | --- |
| `index.html` | Cartelería de tasas de envío y divisas para televisores Samsung Tizen. | CSV: envíos y divisas. |
| `export.html` | Selección de país y descarga de una tarjeta de tasa como PNG. | CSV: solo envíos. |
| `themes.html` | Catálogo visual de los temas Oficial y Alternativo, en claro y oscuro. | Contenido de ejemplo. |
| `rules.html` | Documentación de reglas de diseño y compatibilidad. | Contenido estático. |

Las dos páginas de datos consultan una hoja de cálculo publicada mediante Google Apps Script. Cada
carga guarda los datos solo en memoria y actualiza su propia interfaz; no hay una capa de estado
compartida.

```text
Google Sheet → Apps Script /exec (por agencia) → CSV
                                                  ├─ index.html: XHR o JSONP → shared-data.js → envíos y divisas
                                                  │  → tasas (12 máx., grupos de 6/20 s) + anuncios externos (20 s)
                                                  │  → divisas (10 s), refresco (15 min)
                                                  │  → reintento tras error (60 s)
                                                  └─ export.html: XHR → shared-data.js → parseo de envíos
                                                     → tarjeta → html2canvas → PNG
```

## 2. Fuente y contrato de datos

### Origen y transporte

- Cada agencia tiene un Web App de Google Apps Script que responde texto CSV. Las claves, nombres,
  endpoints y clave predeterminada están en `agency-config.js` (`window.GSAgencyConfig`); `index.html`
  y `export.html` cargan esa configuración. Los endpoints son públicos al servirse desde el cliente.
- Las peticiones añaden `?nocache=<timestamp>`.
- `index.html` usa XMLHttpRequest salvo en el modelo `s4-tizen24`, que usa JSONP. `export.html` usa
  XMLHttpRequest.

### Estructura CSV

La primera fila contiene cabeceras; el separador es `,` y las comillas dobles son opcionales. El
parser no admite saltos de línea dentro de un campo y descarta los caracteres `"`.

| Columna | Alias aceptado | Contenido |
| --- | --- | --- |
| `tipo` | `type` | `envio`, `envios`, `shipment`, `divisa`, `divisas` o `currency`. |
| `codigo` | `code` | Código ISO o identificador de país/divisa. |
| `nombre` | `name` | Texto visible. |
| `valor` | `value` | Tasa en bruto; admite coma decimal. |
| `activo` | `active` | Verdadero para `si`, `sí`, `true` o `1`. |
| `orden` | `order` | Entero de ordenación; un valor inválido se convierte en `999`. |

La lectura de cabeceras no distingue mayúsculas ni acentos. Se descartan las filas sin `activo`
verdadero o cuyo `tipo` no se reconozca. `index.html` informa «CSV sin columna activo/active» en
los estados vacíos cuando falta esa cabecera (P10 resuelto). `index.html` admite envíos y divisas;
`export.html`, únicamente envíos.

**El contrato CSV y los endpoints tienen consumidores fuera del repositorio.** No los cambies sin
autorización explícita; las restricciones de trabajo están en `AGENTS.md`.

`shared-data.js` contiene el tokenizador `parseCSVRows`, el mapeo común de filas activas
`parseActiveRows`, el escape HTML `escapeHTML`, la conversión `parseRate` y el formateador de tasas
`formatShipmentRate`. Cada página convierte esos registros al formato y la presentación que necesita.

## 3. `index.html` — pantalla de cartelería

### 3.1 Presentación

La pantalla tiene diseño fijo, calculado para 1920 × 1080; no es responsive. Usa alturas porcentuales,
`overflow: hidden`, `zoom: 1` y clearfix por compatibilidad con WebKit antiguo.

| Región | Elementos y comportamiento |
| --- | --- |
| Cabecera | Logo con fallback de texto, nombre de agencia, fecha y hora; altura 7,41 % y borde naranja. Los textos destacados usan `#F4933E` como variante de prueba. |
| Tasas | `.rates-panel` y `#rates-grid`, tarjetas `.country-card` en dos columnas; bandera de 100 × 100 px junto al nombre/tasa, borde de 3 px y 5 px de separación. Tipografía de 25 px para el país, 50 px para la tasa y 18 px para «No disponible». El fallback mide 100 × 100 px, con iniciales de 24 px, interlineado de 78 px, borde de 4 px y margen derecho de 10 px. Ocupa el 37 % del ancho y acepta los primeros 12 envíos activos en grupos de seis. |
| Anuncios | `.ads-panel` ocupa el 61,7 % del ancho y alinea su altura con el tramo visible de las tarjetas. Lee hasta cinco filas activas por JSONP desde el endpoint Apps Script HTTPS configurado en `ADS_CSV_URL`; el campo `url` contiene el nombre del archivo y `ADS_PATH` lo convierte en URL pública. Cambia cada 20 s con fundido. Sin catálogo o imágenes disponibles, muestra «AVISOS PARA CLIENTES». |
| Divisor | Texto `DIVISAS \| EXCHANGE` con separadores naranjas. |
| Divisas | `#currencies-slide`, cuatro elementos por página de carrusel. |
| Estados vacíos | `#no-data-shipments` y `#no-data-currencies` muestran «Sin Datos». |
| Carga | `#loader-overlay` cubre la pantalla hasta que se oculta con la clase `hidden`. |
| Pie | `#debug-info` muestra diagnóstico y `#update-indicator` el estado/hora de actualización. |

### 3.2 Organización del JavaScript

Todo el código está dentro de un único IIFE y se agrupa en bloques funcionales:

| Área | Funciones o responsabilidades |
| --- | --- |
| Arranque y dispositivo | Detección del modelo, `window.onerror`, `init` y `DOMContentLoaded`; inicia reloj, agencia y carga. |
| Utilidades y formato | `$id`, `trim`, `log`, `formatNumber`, `formatShipmentValue`, `formatCurrencyValue`. |
| Interfaz y estado | Loader, mensajes sin datos, indicador, parpadeo de valores, diagnóstico y visibilidad de depuración. |
| Renderizado | Precarga y caché de banderas, páginas de tasas, carrusel de anuncios externos y carrusel de divisas. |
| Datos | Mapeo de filas mediante `GSRateData.parseActiveRows`, creación de XHR, carga por XHR/JSONP, datos de prueba y selección de origen. |
| Orquestación | `refreshData`: carga, repintado, actualización silenciosa, recuperación y reintentos. |
| Cabecera y agencia | Fallback de logo, lectura de `?agency=`, nombre, URL CSV, fecha y reloj. |

### 3.3 Temporizadores y refresco

El estado interno incluye `isLoading`, `retryTimer`, `refreshTimer`, los temporizadores y páginas de
tasas/divisas/anuncios, `shipmentsData`, `currenciesData` y `firstLoad`.

| Ciclo | Intervalo | Efecto |
| --- | --- | --- |
| Actualización de datos | 15 min (`DATA_REFRESH_INTERVAL = 900000`) | Ejecuta `refreshData(true)` en silencio. |
| Reintento | 60 s (`RETRY_INTERVAL`) | Ejecuta `refreshData(false)` tras error; conserva visible la pantalla y muestra `Reintentando...`. |
| Carrusel de tasas | 20 s (`SHIPMENTS_CAROUSEL_INTERVAL`) | Avanza a la siguiente página, con seis países por página. |
| Carrusel de anuncios | 20 s (`ADS_CAROUSEL_INTERVAL`) | Avanza entre hasta cinco imágenes externas con fundido. |
| Carrusel de divisas | 10 s (`CAROUSEL_INTERVAL`) | Avanza a la siguiente página, con cuatro divisas por página. |
| Reloj | 60 s | Actualiza fecha y hora de la cabecera con una compensación de +50 s. |
| Recarga completa | `meta refresh` configurado en `3600` | Recarga la página cada hora (P14 resuelto). |

`refreshData(silent)` es la entrada única y evita cargas simultáneas mediante `isLoading`:

1. En la primera carga muestra el loader, descarga y analiza el CSV.
2. En la primera carga exitosa o al recuperarse sin datos previos, oculta los estados vacíos, pinta el
   grupo inicial de tasas y reinicia los carruseles de tasas y divisas.
3. En una actualización silenciosa, vuelve a construir las páginas de tasas y renderiza el grupo
   actual; si deja de existir, vuelve al grupo 0. También reconstruye el carrusel de divisas, vuelve a
   su página 0, parpadea los valores y actualiza el indicador.
4. Si falla con datos previos, conserva lo mostrado, indica `Sin conexión` y programa un reintento. Al
   comenzar el reintento muestra `Reintentando...` sin cubrir los datos.
5. Si falla sin datos previos, muestra «Sin Datos» en ambas secciones y programa el reintento; el
   reintento no vuelve a mostrar el loader.

Después de un éxito, limpia el reintento pendiente y programa la siguiente actualización con
`setTimeout` recursivo, no con `setInterval`. Las tarjetas visibles se renderizan desde el grupo de
tasas activo para conservar su asociación correcta al cambiar datos (P8).

### 3.4 Dispositivo y transporte

La detección usa `navigator.userAgent`: `Maple2012` → `s2-maple`; `Tizen 2.4` o
`SamsungBrowser/1.1` → `s4-tizen24`; `Tizen 3` o `Chrome/47` → `s5-tizen30`. El modelo se asigna a
`window.MODELO_TIZEN`, se muestra en el pie y se escribe como clase del `body` reemplazando su
`className`.

- **XHR:** timeout de 15 s; `status 0` se informa como `CORS bloqueado`.
- **JSONP:** solo en `s4-tizen24`; añade un `<script>` con `callback=`, timeout de 30 s y acepta una
  respuesta de texto o un objeto con `data`/`contents`.
- Los errores terminan en el pie con el mensaje `FALLÓ: …`.

### 3.5 Formato y agencia

`formatNumber` redondea y usa separadores es-ES (`.` miles, `,` decimales).

- `formatShipmentValue` delega en `GSRateData.parseRate` y `GSRateData.formatShipmentRate` de
  `shared-data.js`: valores válidos menores de 1000 → dos decimales; valores `≥ 1000` → cero.
  Vacío, inválido o cero se muestra como `No disponible`.
- `index.html` toma los primeros 12 envíos activos y válidos (código y nombre presentes) en orden de
  filas del CSV y después los presenta ordenados por `orden`. Las divisas no tienen este límite.
- `formatCurrencyValue`: vacío o `0` → `No disponible`; si el valor ya contiene el código, lo deja
  tal cual; si no, aplica cuatro decimales y añade el código.
- Una tarjeta con `No disponible` recibe la clase `disabled`, que reduce tamaño de tipografía y color.
- `export.html` consume la misma regla compartida; la divergencia anterior quedó resuelta en P7.

`getAgencyFromURL` procesa manualmente `?agency=` y devuelve la clave predeterminada de
`window.GSAgencyConfig` si el valor no existe en `agencyList` (alias de `agencies`). `setAgencyName`
escribe el nombre y `getCsvUrl` obtiene el endpoint del catálogo compartido. La agencia predeterminada
tiene nombre vacío intencionalmente: `/index.html` sirve como página de prueba sin cabecera de
agencia; cada pantalla Tizen de producción se configura con `?agency=<clave>` (P9).

## 4. `export.html` — tarjeta de tasa PNG

El flujo es: solicitud XHR al endpoint por defecto → `parseCSV` (solo envíos) → índice por
`codigo.toLowerCase()` → opciones del selector → tarjeta → `html2canvas` a escala 2.5 → descarga con
nombre `G&SENVIOS_<clave>_<fecha>.png`.

- `GSRateData.parseActiveRows(csvText, false)` comparte la selección de envíos activos y la normalización
  de columnas CSV; la página conserva la conversión al objeto `{ country, code, rate, rateFormatted,
  visual, enabled, order }`.
- El selector muestra una bandera emoji según el prefijo ISO de dos letras del código; si no hay
  correspondencia, conserva el código como alternativa. La apariencia del emoji depende del sistema.
- `GSRateData.parseRate` y `GSRateData.formatShipmentRate` de `shared-data.js` procesan y formatean
  las tasas igual que en `index.html`: menores de 1000 con dos decimales y desde 1000 sin decimales.
  `rate = 0` se muestra como `SERVICIO NO DISPONIBLE`.
- La imagen se busca en `assets/visuals/<codigo>.png`; si falta, aparece el `alt`.
- `?pais=<clave>` preselecciona el país; cambiar el selector actualiza la URL con `history.pushState`.
- Si la descarga falla se usa `getFallbackData()` con cinco países y tasas fijas. Las claves usan
  códigos ISO en minúsculas; sus imágenes apuntan a assets existentes. Estados Unidos usa
  `assets/flags/us.svg` porque no hay `assets/visuals/us.png`. Los parámetros antiguos por nombre se
  traducen a sus claves ISO correspondientes.
- La fecha y hora se actualizan cada 60 s. La exportación depende de `html2canvas` desde CDN (P13).

## 5. `themes.html` — visor del sistema de diseño

No consulta datos reales. Dos clases en el `<body>` seleccionan el tema (`theme-oficial` o
`theme-alternativo`) y el modo (`theme-light` o `theme-dark`). Cada combinación define variables CSS
(`--bg`, `--surface`, `--text`, `--card-*`, `--btn-*`, `--skeleton-*`, entre otras) que consumen
componentes como `.header`, `.hero`, `.kpi-card`, `.table-wrapper`, `.badge`, `.btn`, `.divider` y
`.footer`.

La barra fija `.control-bar` permite cambiar tema y modo. `auto` sigue `prefers-color-scheme` y
reacciona a cambios en la preferencia del sistema. El contenido (KPIs, tablas, botones) es estático;
una tarjeta esqueleto se reemplaza a los tres segundos por «Última actualización».

Es una herramienta de escritorio, no el CSS de producción: utiliza variables CSS,
`backdrop-filter`, `gap`, `100vh` y `flex-wrap`. Estas características no deben trasladarse a la
pantalla Tizen. El fondo radial de Alternativo oscuro aplica directamente al `body`; el modo Auto
se resuelve desde JavaScript consultando `prefers-color-scheme` (P11 resuelto). Las restricciones
técnicas de `AGENTS.md` tampoco convierten esta página en una implementación Tizen (P12).

## 6. `rules.html` — documentación visual

Visor estático con navegación lateral y bloque `.cursorrules` copiable. Conserva ejemplos visuales y
documentación heredada de temas y técnicas; no es una fuente normativa. Los ejemplos BEM con prefijo
`gsenvios-` están etiquetados como históricos y no obligan a modificar el código actual. La identidad
vigente está en la biblioteca central enlazada en `RULES.md`, y las restricciones técnicas de este
proyecto están en `AGENTS.md`.

Las clases actuales del proyecto siguen las convenciones de `AGENTS.md` y no llevan el prefijo
`gsenvios-`.

## 7. Assets y relaciones entre páginas

| Asset | Uso |
| --- | --- |
| `assets/logo/logo.svg` | `index.html`, elemento `<img>` con fallback de texto. |
| `assets/flags/*.svg` | `index.html`; las rutas únicas de `flagMap` se precargan una vez al inicio. El resultado se conserva en memoria y se reutiliza al renderizar banderas como `background-image`. Hay 22 archivos. |
| `assets/visuals/*.png` | `export.html`; construye la ruta desde el código del país. Hay siete imágenes. |
| `ADS_CSV_URL` en `index.html` | URL HTTPS del endpoint Apps Script público de anuncios; responde JSONP usando el parámetro `callback`. Cada fila activa contiene `orden,activo,url`, y `url` debe ser una dirección HTTPS directa de imagen. |
| `assets/ads/` | Assets heredados conservados en el repositorio; el carrusel ya no los consulta. |

`export.html` no usa las banderas SVG: muestra el código como texto. `themes.html` y `rules.html`
usan emojis de bandera escritos en el HTML.

Las páginas de datos comparten el catálogo de agencias en `agency-config.js` y el parseo, mapeo común
de filas, escape HTML y formato de tasas en `shared-data.js`. Cada página conserva su conversión al
modelo visual propio. `wrangler.jsonc` publica la carpeta completa, incluidas las páginas internas.

## 8. Convenciones observadas en el código

- Interfaz y comentarios en español; banners con `/* ========== SECCIÓN ========== */`.
- `index.html` usa deliberadamente ES5, XHR, prefijos `-webkit-` y `zoom: 1`.
- `shared-data.js` usa ES5 porque lo consume `index.html` en Tizen.
- `export.html`, `themes.html` y `rules.html` usan ES6+; `export.html` también usa `async/await` y
  `URLSearchParams`.
- Las clases usan estilo BEM sin prefijo (`block__element`, `block--modifier`) y utilidades como
  `.cf`, `.last-in-row`, `.disabled` y `.muted`.
- IDs en kebab-case con prefijos funcionales como `db-`, `no-data-`, `flag-`, `fb-` y `card-`.
- Números en formato es-ES; fechas en mayúsculas (por ejemplo,
  `MIÉRCOLES 7 DICIEMBRE 2026 · 16:18`).
- Estilos de un solo uso pueden estar en línea, por ejemplo `style="display:none"`.

Las restricciones obligatorias de edición están en `AGENTS.md`; esta sección registra lo observado
en el código y no sustituye esas instrucciones.

## 9. Problemas conocidos

Los siguientes puntos describen el estado detectado, no una lista de tareas automáticas. No los
corrijas al margen de una petición que los incluya. Los números P son identificadores de referencia.

### Arquitectura y mantenimiento

- **P1 — HTML monolítico:** CSS y JavaScript de interfaz siguen en línea en `index.html` (aprox. 600
  líneas CSS y 675 líneas JS). `shared-data.js` contiene utilidades de datos y escape HTML; no hay
  hoja de estilos común.
- **P2 — Resuelto:** las páginas comparten el catálogo de agencias en `agency-config.js` y la selección,
  normalización y orden original de filas CSV activas en `GSRateData.parseActiveRows`. Cada página
  mantiene únicamente la conversión al modelo que presenta.
- **P3 — Resuelto:** los ejemplos con prefijo `gsenvios-` en `rules.html` están marcados como
  históricos y enlazan a las convenciones vigentes de `AGENTS.md`; no se renombraron clases del código.
- **P4 — Resuelto: referencia de logotipo local:** `index.html` usa `assets/logo/logo.svg`; las
  versiones `logo_claro.svg` y `logo_oscuro.svg` fueron retiradas. Se conservan 22 banderas SVG y
  las siete imágenes PNG exportables.
- **P5 — Sin controles de operación:** no hay `package.json`, tests ni CI. El proyecto sí tiene
  repositorio Git y remoto `origin` en GitHub. `wrangler.jsonc` publica `.` completo, incluidas las
  páginas internas.

### Datos y comportamiento

- **P6 — Resuelto:** el fallback usa claves ISO minúsculas y rutas de imágenes existentes. Los
  parámetros heredados (`?pais=honduras`, etc.) se convierten a la clave ISO al cargar datos reales.
- **P7 — Resuelto:** ambas páginas usan `GSRateData.formatShipmentRate`; las tasas menores de 1000
  llevan dos decimales y las tasas desde 1000 no llevan decimales.
- **P8 — Resuelto:** `index.html` reconstruye el grupo visible desde la página activa de tasas; la
  asociación entre países y valores se conserva al actualizar datos. El carrusel de divisas se
  recompone con los datos nuevos y vuelve a mostrar la página 0.
- **P9 — Comportamiento intencional:** `agencyList.default.name` está vacío para que la página de
  prueba no muestre una agencia. Las pantallas Tizen de producción incluyen `?agency=<clave>`.
- **P10 — Resuelto:** `shared-data.js` detecta si existe `activo`/`active`; `index.html` muestra un
  diagnóstico específico en las dos secciones vacías si no está presente. No cambia el contrato CSV.
- **P14 — Resuelto:** `meta refresh` usa `content="3600"` para recargar la página cada hora. La
  actualización independiente de datos se programa cada 15 min (`900000` ms).
- **P19 — Resuelto parcialmente:** catálogo de agencias centralizado en `agency-config.js`, consumido
  por `index.html` y `export.html`. Cambiar una agencia ya no requiere editar el código de las páginas;
  el archivo sigue publicándose y sus URLs son visibles en el navegador, por ser una aplicación estática.
- **P20 — Resuelto:** el selector de `export.html` muestra el emoji de bandera según un mapa ISO; los
  códigos sin correspondencia permanecen como texto.
- **P21 — Resuelto:** el loader solo aparece durante la carga inicial. Los reintentos conservan visible
  el contenido o «Sin Datos» y muestran `Reintentando...`; tras otro fallo, el estado vuelve a
  `Sin conexión`.

### Presentación, compatibilidad y robustez

- **P11 — Resuelto:** el selector del fondo radial apunta al `body` que lleva las clases del tema.
  Se retiró el bloque `@media` sin efecto; el modo Auto ya aplica la clase de modo desde JavaScript.
- **P12 — El visor usa CSS incompatible con Tizen:** `themes.html` utiliza variables CSS,
  `backdrop-filter`, `gap` y `100vh`, prohibidos para la pantalla de producción. Es una herramienta
  de escritorio y su CSS no debe copiarse a `index.html`.
- **P13 — Dependencia de CDN:** si no carga `html2canvas`, falla el botón de exportación. Google
  Fonts también depende de la red; las páginas degradan a tipografías de sistema.
- **P15 — Resuelto:** `shared-data.js` ofrece `GSRateData.escapeHTML`; `index.html` y `export.html`
  escapan los campos del CSV antes de interpolarlos en tarjetas, opciones y atributos HTML.
- **P16 — Resuelto:** `window.GS_PRODUCTION = true` oculta el pie y evita el panel rojo en la pantalla
  de producción; los errores siguen disponibles en la consola. En desarrollo (`false`) se muestra
  como máximo un panel de error para evitar superposiciones repetidas.
- **P17 — Diseño fijo sin adaptación:** `index.html` y `export.html` carecen de `@media`; usan
  `user-scalable=no`, alturas fijas/porcentuales y `overflow: hidden`. Resolución, cantidad de
  tarjetas o textos distintos pueden recortar contenido. Las columnas están fijadas a tres para
  envíos y cuatro para divisas, tanto en CSS como en JavaScript.
- **P18 — Resuelto:** `index.html` precarga una sola vez cada ruta SVG única de `flagMap` y conserva
  el resultado en memoria. Los renders y refrescos silenciosos reutilizan ese estado sin crear más
  objetos `Image()` ni repetir la comprobación.

### Relaciones entre problemas

P2 y P7 quedaron resueltos mediante la configuración de agencias y utilidades de datos compartidas.
P3 se resolvió identificando los ejemplos heredados en `rules.html`. P17 dificulta la reutilización
de la pantalla en otros formatos.
