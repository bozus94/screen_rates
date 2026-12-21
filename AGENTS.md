# AGENTS.md — Guía de trabajo para agentes

Estas instrucciones se aplican a cualquier agente que trabaje en este repositorio. Antes de empezar,
consulta la documentación indicada abajo. Si una instrucción de la conversación entra en conflicto
con una restricción de este archivo, pide confirmación antes de apartarte de ella.

## 1. Orientación antes de editar

1. Lee `README.md` para conocer las páginas, su propósito y cómo servir el sitio.
2. Lee `PROJECT_CONTEXT.md` según el alcance:
   - §3 para `index.html` (pantalla de cartelería).
   - §4 para `export.html`.
   - §5-6 para `themes.html` y `rules.html`.
   - §7 al trabajar con assets.
   - §9 siempre, para conocer problemas existentes que no deben empeorarse ni corregirse de paso.
3. Para cualquier cambio visual, consulta `RULES.md`, que fija la versión adoptada de la biblioteca
   central de G&SENVIOS. `theme.md` registra qué tema usa este proyecto; la elección general de tema
   está en la biblioteca central. Las restricciones técnicas locales siguen en este archivo.
   `rules.html` y `themes.html` son referencias visuales, no fuentes normativas.

El proyecto no tiene build, tests ni servidor de desarrollo propio. Para servirlo localmente usa
Live Server en el puerto `5504`. No instales herramientas o dependencias para trabajar en él.

## 2. Mapa de cambios

| Necesidad | Ubicación o acción |
| --- | --- |
| Cambiar una tasa o activar/desactivar un país | Hoja de cálculo de origen; no es un cambio de código. |
| Añadir o cambiar una agencia | `agency-config.js` (`window.GSAgencyConfig.agencies`: clave, nombre y URL `/exec`). |
| Cabecera vacía en `/index.html` sin `?agency=` | Comportamiento intencional de la página de prueba. Las pantallas de producción incluyen `?agency=<clave>`; no añadas un nombre por defecto. |
| Añadir una bandera | `assets/flags/<iso>.svg` y la entrada correspondiente en `flagMap` de `index.html`. |
| Añadir la imagen de una tarjeta exportable | `assets/visuals/<codigo>.png`, con el código en minúsculas. |
| Añadir o cambiar anuncios de la pantalla | Configura la URL HTTPS pública del endpoint Apps Script en `ADS_CSV_URL` y la base de imágenes en `ADS_PATH` de `index.html`; edita las filas `orden,activo,url` en la hoja externa y coloca los archivos en `assets/ads/`. En `url` usa el nombre del archivo. Apps Script debe responder JSONP mediante `callback`. |
| Cambiar el formato de tasas de envío | `shared-data.js` (`formatShipmentRate`); se consume en `index.html` y `export.html`. Mantén en ambas páginas sus mensajes de valor no disponible. |
| Cambiar el formato de divisas | `formatCurrencyValue` en `index.html`; no comparte la regla de tasas de envío. |
| Probar sin red | `USE_MOCK = true` en `index.html`; los datos de prueba están en `MOCK_DATA`. |
| Configurar la depuración de la pantalla | `window.GS_PRODUCTION` en `index.html`: `true` oculta el pie y el panel visual de errores; `false` muestra un único panel de error para desarrollo. Los errores siguen en la consola. |
| Cambiar colores, tipografía o logotipo | Consultar la versión central enlazada en `RULES.md` y aplicar la identidad en las páginas afectadas. |
| Elegir un tema | Consultar la guía central enlazada en `RULES.md`; la decisión de este proyecto está en `theme.md`. Las restricciones de implementación están en §4. |

Las ubicaciones se describen por nombre de función, objeto o asset para que sigan siendo útiles si
cambian los números de línea. La conversión y el formato de tasas son comunes a las dos páginas de
datos; comprueba el resultado en `index.html` y `export.html` al modificarlos.

## 3. Restricciones del repositorio

- **Mantén la estructura existente.** No crees carpetas `css/`, `js/` o `src/`, ni renombres archivos.
  Las páginas mantienen su propio HTML, estilos e interfaz. `shared-data.js` centraliza utilidades de
  CSV, escape HTML y tasas; `agency-config.js` contiene el catálogo público de agencias compartido.
- **No añadas dependencias.** No incorpores npm, frameworks, bundlers ni librerías. La única
  dependencia externa admitida es `html2canvas` por CDN en `export.html`, que ya existe.
- **No elimines ni vacíes archivos o assets** por parecer no utilizados. Algunos se referencian de
  forma dinámica; consulta `PROJECT_CONTEXT.md` §7.
- **No cambies el contrato del CSV ni endpoints de Apps Script** sin autorización explícita. Incluye
  columnas y valores de `tipo`/`activo`; estos cambios afectan datos fuera del repositorio.
- **No añadas funcionalidades o mejoras no solicitadas.** Si detectas un problema fuera del alcance,
  repórtalo y déjalo intacto.
- **Limita el diff.** Edita solo lo necesario; no reformatees archivos completos, especialmente las
  páginas largas.

## 4. Compatibilidad por página

### `index.html` — Samsung Tizen S2, S4 y S5

- JavaScript ES5 solamente: usa `var`, funciones, `document.getElementById`,
  `getElementsByClassName`, `classList` y `XMLHttpRequest`. No uses `let`, `const`, arrow functions,
  clases, `Promise`, `fetch`, `querySelectorAll`, template strings ni métodos modernos de arrays.
- CSS sin `var()`, `clamp()`, `backdrop-filter`, `flex-wrap`, `display: table-cell` ni unidades `vh`
  o `vw`. Los degradados deben incluir el par `-webkit-linear-gradient` y `linear-gradient`.
- No introduzcas `display: flex`; el footer conserva su implementación existente con prefijos
  `-webkit-box`.
- Conserva el transporte XHR y la rama JSONP de `s4-tizen24`.

### `shared-data.js` — dependencia común de las páginas de datos

- JavaScript ES5 solamente: `index.html` lo carga antes de su código en línea.
- Conserva las funciones `GSRateData.parseCSVRows`, `GSRateData.parseActiveRows`,
  `GSRateData.parseRate`, `GSRateData.formatShipmentRate` y `GSRateData.escapeHTML`; `index.html` y
  `export.html` dependen de este archivo.
- No traslades aquí transporte de red, acceso a endpoints ni código de interfaz.

### `agency-config.js` — catálogo compartido de agencias

- JavaScript ES5, cargado antes del código de `index.html` y `export.html`.
- Mantén `window.GSAgencyConfig.defaultKey` y `window.GSAgencyConfig.agencies`; cada entrada contiene
  `name` y `url`.
- Los endpoints del navegador son públicos. No guardes secretos ni cambies las URL sin autorización.

### `export.html`, `themes.html` y `rules.html`

Estas páginas de escritorio admiten ES6+ y CSS moderno. No traslades esas características a
`index.html` ni apliques las restricciones de Tizen a estas páginas sin motivo.

## 5. Convenciones de código y contenido

- Usa español en textos de interfaz y comentarios. Los banners siguen el formato
  `/* ========== SECCIÓN ========== */`.
- Mantén las clases BEM existentes (`bloque__elemento`, `bloque--modificador`). Antes de renombrar
  una clase, busca sus usos en JavaScript (`getElementsByClassName`, `classList`) y CSS.
- Usa IDs en kebab-case y respeta los prefijos existentes (`db-`, `no-data-`, `flag-`, `fb-`, `card-`).
- Mantén números en formato es-ES (`.` para miles y `,` para decimales) y fechas en mayúsculas.
- Escapa con `GSRateData.escapeHTML` los datos del CSV antes de interpolarlos en HTML. En código
  nuevo, prefiere `textContent` cuando no haga falta construir marcado.

## 6. Verificación manual

No hay tests automatizados. Cuando el cambio lo requiera, sirve el sitio por HTTP con Live Server en
el puerto `5504`; no abras las páginas con `file://`.

- **`index.html`:** comprueba que desaparece el loader, aparecen tarjetas, el carrusel rota cada
  20 s entre grupos de tasas, el carrusel de anuncios hace fundido, el carrusel de divisas sigue
  rotando cada 10 s, el indicador muestra `Actualizado HH:MM` y la consola queda limpia.
- **Agencia:** abre `index.html?agency=badalona` y comprueba el nombre de agencia en la cabecera.
- **Error de red:** sin conexión o con endpoint inválido, comprueba `Sin conexión` o `Sin Datos`, el
  indicador `Reintentando...` y el reintento a los 60 s sin que el loader tape la pantalla.
- **`export.html`:** comprueba bandera y nombre en el selector, cambia de país, recarga con
  `?pais=<clave>` y verifica que se genera el PNG.
- **`themes.html`:** revisa las 2 × 3 combinaciones de tema y modo.
- **`rules.html`:** revisa navegación lateral y copia del bloque de reglas.
- **Tizen:** busca sintaxis ES6 y propiedades CSS prohibidas en `index.html`.
- **Helper compartido:** comprueba que `shared-data.js` carga antes del código en línea y que la
  pantalla conserva XHR y JSONP.

Realiza solo las comprobaciones pertinentes al cambio; no instales herramientas para ejecutar tests.

## 7. Problemas conocidos que requieren cautela

No corrijas estos problemas como parte de otra tarea. Tenlos en cuenta para evitar regresiones y
repórtalos si son relevantes para el trabajo solicitado.

Para el contexto y la lista completa de problemas P1-P21, consulta `PROJECT_CONTEXT.md` §9.

## 8. Informe de entrega

Al terminar, informa de:

- Archivos modificados y líneas o secciones afectadas.
- Comportamiento observable antes y después.
- Riesgos de compatibilidad Tizen.
- Si el cambio afecta a más de una página, en particular por contrato CSV, paleta o formato
  numérico.
- Cualquier aspecto solicitado que haya quedado fuera de alcance, en lugar de improvisar una solución.
- Registra cada cambio implementado en `log-changes.md` con un código único, motivo, archivos
  afectados y pasos concretos para revertirlo. Añade entradas nuevas sin borrar el historial.
