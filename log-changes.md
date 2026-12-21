# Registro de cambios

## CHG-20261210-ADS-RELATIVE-PATH-001 — Servir anuncios desde la ruta relativa del proyecto

- **Fecha:** 2026-12-10
- **Archivos:** `index.html`, `assets/ads/README.md`, `README.md` y esta entrada.
- **Motivo:** cargar imágenes del mismo despliegue que la pantalla y evitar depender de un dominio externo fijo.
- **Cambio:** `ADS_PATH` usa `assets/ads/`, relativo a `index.html`. El CSV sigue determinando qué archivos cargar mediante `activo`/`active`; solo las filas activas se incorporan al carrusel (máximo cinco) y cada imagen se solicita al mostrarse.
- **Compatibilidad:** se mantienen el contrato CSV, la lectura JSONP, el fundido, la precarga con `Image` y la lógica ES5. Las URLs HTTPS completas siguen siendo válidas.
- **Verificación realizada:** revisión estática del path y del filtro activo; `git diff --check`. No se hizo prueba visual en navegador/Tizen.
- **Reversión:** restaurar en `index.html` la URL HTTPS previa de `ADS_PATH`; restaurar las descripciones del path en `README.md` y `assets/ads/README.md`, y retirar únicamente esta entrada.

## CHG-20261210-ADS-LOCAL-PATH-001 — Resolver nombres de anuncios desde assets del proyecto

- **Fecha:** 2026-12-10
- **Archivos:** `index.html`, `assets/ads/README.md`, `AGENTS.md`, `README.md`, `PROJECT_CONTEXT.md` y esta entrada.
- **Motivo:** permitir que el CSV externo de anuncios use nombres de archivo y que las imágenes se publiquen con el proyecto.
- **Cambio:** se añadió `ADS_PATH` con la ruta pública de Cloudflare Workers indicada. Las filas activas aceptan nombres de imagen y los convierten en URL completas, codificando espacios y caracteres acentuados; se mantienen aceptadas las URLs HTTPS existentes para compatibilidad. Se documentó `assets/ads/` para guardar las imágenes.
- **Compatibilidad:** JavaScript ES5, JSONP y columnas CSV existentes (`orden,activo,url`) se conservan. No cambia la carga de tasas ni la presentación.
- **Verificación realizada:** revisión estática del parseo de nombres y URLs HTTPS y del path configurado. No se ejecutó prueba en navegador/Tizen.
- **Reversión:** retirar `ADS_PATH` y `fileNamePattern` de `index.html` y restaurar el filtro que solo admite URLs HTTPS en `parseAdsCSV`. Revertir las descripciones de anuncios en `AGENTS.md`, `README.md` y `PROJECT_CONTEXT.md`, eliminar `assets/ads/README.md` y retirar únicamente esta entrada.

Este archivo registra cambios funcionales con un código único y los fragmentos previos necesarios
para revertirlos. Para restablecer un cambio, localiza su código y sustituye los bloques actuales
por los bloques indicados en «Restauración». Conserva la entrada y añade la fecha de reversión.

## CHG-20261210-ADS-REMOTE-001 — Cargar anuncios desde URLs externas

- **Fecha:** 2026-12-10
- **Archivos:** `index.html`, `AGENTS.md`, `README.md`, `PROJECT_CONTEXT.md` y esta entrada.
- **Motivo:** gestionar el catálogo de anuncios fuera del proyecto y alojar las imágenes en Cloudinary.
- **Cambio:** `index.html` deja de solicitar `assets/ads/ads.csv`; añade `ADS_CSV_URL` para configurar el endpoint Apps Script externo, añade un parámetro anti-caché y acepta URLs directas HTTPS para imágenes. El catálogo se carga con JSONP para evitar el bloqueo CORS de la lectura XHR; errores y timeout limpian el script y el callback. Los assets locales se conservan, pero ya no los consulta el carrusel.
- **Compatibilidad:** JavaScript ES5 y temporizadores existentes; sin dependencias ni cambio al CSV de tasas. El endpoint de anuncios debe responder JSONP con el parámetro `callback`.
- **Verificación realizada:** revisión estática del diff y restricciones ES5; `git diff --check`. No se hizo prueba visual ni en Tizen.
- **Reversión:** restaurar en `index.html` la carga desde `assets/ads/ads.csv`, la validación de rutas con prefijo `assets/ads/` y quitar `ADS_CSV_URL` y `secureUrlPattern`; restaurar las referencias a anuncios locales en `AGENTS.md`, `README.md` y `PROJECT_CONTEXT.md`; eliminar únicamente esta entrada del log.

## CHG-20261210-SHIPMENT-CARDS-001 — Reordenar y ajustar las tarjetas de envíos

- **Fecha:** 2026-12-10
- **Archivos:** `index.html`, `PROJECT_CONTEXT.md` y esta entrada.
- **Motivo:** mejorar el centrado del contenido y la lectura de nombres y tasas en las tarjetas de envíos.
- **Cambio:** el contenido pasa a una pila vertical centrada, con bandera de 64 px, nombre de 20 px, tasa de 38 px y «No disponible» de 17 px.
- **Compatibilidad:** solo CSS compatible con el modelo `-webkit-box`; no cambia la rejilla, el CSV, el carrusel ni la lógica ES5.
- **Verificación realizada:** revisión estática del diff y `git diff --check`; no se hizo revisión visual ni prueba en Tizen.
- **Reversión:** en `.country-content`, restaurar `-webkit-box-orient: horizontal`; en `.country-flag` y `.flag-fallback`, restaurar 88 px, bordes de 4 px y margen derecho de 20 px (el fallback con `line-height: 88px` y `font-size: 28px`); en `.country-info`, restaurar `width: 50%`; restaurar tamaños de 22 px, 42 px y 20 px para país, tasa y «No disponible». Restaurar la descripción anterior en `PROJECT_CONTEXT.md` y eliminar únicamente esta entrada.

## CHG-20261210-SHIPMENT-CARDS-REFINE-001 — Mantener bandera y textos en horizontal

- **Fecha:** 2026-12-10
- **Archivos:** `index.html`, `PROJECT_CONTEXT.md` y esta entrada.
- **Motivo:** recuperar la distribución horizontal solicitada y reducir el espacio entre bandera y textos.
- **Cambio:** la bandera pasa a 78 px con 10 px de separación; país, tasa y «No disponible» quedan en 21 px, 40 px y 18 px. Se centra el conjunto en horizontal con el modelo `-webkit-box`.
- **Compatibilidad:** solo CSS compatible con Tizen; no cambia la rejilla, el CSV, el carrusel ni la lógica JavaScript.
- **Verificación realizada:** revisión estática del diff y `git diff --check`; no se hizo revisión visual ni prueba en Tizen.
- **Reversión:** restaurar los estilos de tarjetas de `CHG-20261210-SHIPMENT-CARDS-001`, la descripción anterior en `PROJECT_CONTEXT.md` y eliminar únicamente esta entrada.

## CHG-20261210-SHIPMENT-CARDS-SIZES-001 — Documentar los tamaños actuales de las tarjetas

- **Fecha:** 2026-12-10
- **Archivos:** `index.html` (estilos ajustados manualmente), `PROJECT_CONTEXT.md` y esta entrada.
- **Motivo:** mantener la documentación alineada con los tamaños actuales definidos manualmente en las tarjetas de envíos.
- **Cambio:** bandera de 100 × 100 px, borde de 3 px y separación de 5 px; nombre de 25 px, tasa de 50 px y «No disponible» de 18 px. El fallback mide 100 × 100 px, con iniciales de 24 px, interlineado de 78 px, borde de 4 px y separación de 10 px.
- **Compatibilidad:** solo documenta los valores CSS actuales; no modifica la implementación.
- **Verificación realizada:** comparación estática de `PROJECT_CONTEXT.md` con las reglas CSS actuales y `git diff --check`.
- **Reversión:** restaurar en `PROJECT_CONTEXT.md` la descripción de 78 px/21 px/40 px/18 px y eliminar únicamente esta entrada del log. Los estilos manuales de `index.html` no forman parte de esta reversión.

## CHG-20261209-CARD-CENTER-001 — Centrar el contenido de las tarjetas

- **Fecha:** 2026-12-09
- **Archivos:** `index.html`, `PROJECT_CONTEXT.md` y esta entrada.
- **Motivo:** centrar la bandera, el nombre y la tasa dentro de cada tarjeta.
- **Cambio:** se agrupan los elementos en `.country-content` y se centran horizontal y verticalmente con el modelo prefijado `-webkit-box`; el texto queda centrado.
- **Compatibilidad:** solo JavaScript ES5 y CSS con prefijo WebKit; no introduce `display:flex` ni cambia datos o temporizadores.
- **Verificación realizada:** revisión estática del diff y `git diff --check`; no se hizo revisión visual en navegador ni prueba en Tizen.
- **Reversión:** retirar el wrapper `.country-content` del marcado generado por `renderShipmentsSlide`, quitar sus reglas y restaurar en `.country-info` los valores previos `float:left`, `width:calc(100% - 108px)`, `text-align:left` y `padding-top:6px`. Retirar `position:relative` de `.country-card`, restaurar la descripción anterior en `PROJECT_CONTEXT.md` y eliminar únicamente esta entrada del log.

## CHG-20261209-ADS-SIZE-002 — Ampliar la columna publicitaria

- **Fecha:** 2026-12-09
- **Archivos:** `index.html`, `PROJECT_CONTEXT.md` y esta entrada.
- **Motivo:** ajustar la proporción horizontal solicitada, dando más espacio visible a las imágenes publicitarias.
- **Cambio:** `.rates-panel` pasa a 37 % y `.ads-panel` a 61,7 %, manteniendo 1,3 % de separación. La altura del anuncio pasa a 94,5 % para alinearse con el tramo visible de las tres filas de tarjetas.
- **Compatibilidad:** solo cambian porcentajes CSS; no afecta JavaScript, XHR, JSONP, CSV ni los temporizadores.
- **Verificación realizada:** revisión estática del cálculo de proporciones y `git diff --check`; no se hizo revisión visual en navegador ni prueba en Tizen.
- **Reversión:** restaurar en `index.html` los valores de `.rates-panel` a `47 %` y de `.ads-panel` a `51,7 %` de ancho y `95,4 %` de alto. Reponer la descripción anterior de ambas zonas en `PROJECT_CONTEXT.md` y eliminar únicamente esta entrada del log.

## CHG-20261209-ADS-SIZE-001 — Ajustar el tamaño de las columnas

- **Fecha:** 2026-12-09
- **Archivos:** `index.html`, `PROJECT_CONTEXT.md` y esta entrada.
- **Motivo:** dar un 10 % más de ancho al panel de anuncios y alinear su altura con el tramo ocupado por las tres filas de tarjetas.
- **Cambio:** `.rates-panel` ocupa 47 % del ancho, el espacio central 1,3 % y `.ads-panel` 51,7 %; la altura del anuncio queda en 95,4 % de la zona de tasas, igualando desde el inicio de la primera tarjeta hasta el final de la última.
- **Compatibilidad:** solo cambian porcentajes CSS; no afecta JavaScript, XHR, JSONP, CSV ni los temporizadores.
- **Verificación realizada:** revisión estática del cálculo de proporciones y `git diff --check`; no se hizo revisión visual en navegador ni prueba en Tizen.
- **Reversión:** restaurar en `index.html` los valores previos de `.rates-panel` y `.ads-panel` (`49.35%` de ancho para ambos y `100%` de alto para `.ads-panel`). Reponer la descripción anterior de ambas zonas en `PROJECT_CONTEXT.md` y eliminar únicamente esta entrada del log.

## CHG-20261209-ADS-RATES-001 — Dividir tasas y anuncios en la pantalla

- **Fecha:** 2026-12-09
- **Archivos:** `index.html`, `assets/ads/ads.csv`, `AGENTS.md`, `README.md`, `PROJECT_CONTEXT.md` y esta entrada.
- **Motivo:** mostrar tasas y avisos para clientes en paralelo sin cambiar el CSV de tasas ni el carrusel de divisas.
- **Cambio:** `index.html` muestra los primeros 12 envíos activos con código y nombre, en grupos de seis cada 20 s; `MOCK_DATA` contiene 12 filas de muestra para visualizar ambos grupos. Añade un carrusel local de hasta cinco imágenes de máximo 3 MB con fundido y 20 s por imagen. `assets/ads/ads.csv` define `orden,activo,url`; las rutas deben empezar por `assets/ads/`. Sin imágenes activas se muestra «AVISOS PARA CLIENTES». El carrusel de divisas conserva sus cuatro elementos por página y 10 s.
- **Compatibilidad:** `index.html` y la lógica nueva usan JavaScript ES5, mantienen XHR/JSONP y no agregan dependencias. Se conserva el formato del CSV de tasas.
- **Verificación realizada:** revisión estática del diff y restricciones ES5/CSS. No se hizo revisión visual en navegador ni prueba en Tizen. Aún no se han proporcionado imágenes de anuncios.
- **Reversión:** retirar las reglas `.rates-panel`, `.ads-panel`, `.ads-slide`, `.ads-placeholder` y los estilos de rejilla nuevos; restaurar el marcado previo de `#shipments-section`; retirar las constantes, variables y funciones de carrusel de tasas/anuncios, y restaurar el renderizado original de envíos y su actualización en `refreshData`. Eliminar `assets/ads/ads.csv` y revertir las referencias de publicidad de `AGENTS.md`, `README.md` y `PROJECT_CONTEXT.md`. Eliminar únicamente esta entrada del log.

## CHG-20261208-P7-001 — Unificar formato de tasas de envío

- **Fecha:** 2026-12-08
- **Archivos de implementación:** `index.html`, `export.html`
- **Registro:** esta entrada en `log-changes.md`.
- **Motivo:** evitar que una tasa de envío tenga distinta precisión en la pantalla y en la tarjeta PNG.
- **Regla aplicada inicialmente:** `NI`/`EC` = 4 decimales; `COP`/`PYG`/`KRW`/`JPY`/`HUF`/`VND`/`CLP`/`IQD` = 0; tasas desde 1000 = 0; tasas menores de 10 = 3; resto = 2. La precisión de `NI`/`EC` fue corregida por `CHG-20261208-P7-002` para evitar ceros añadidos que se superponen en la tarjeta PNG.
- **Compatibilidad:** `index.html` conserva JavaScript ES5, XHR y transporte JSONP.
- **Verificación realizada:** revisión estática de los dos formateadores y sus condiciones; no se ejecutó prueba en navegador ni en Tizen.
- **Reversión:** usar el código `CHG-20261208-P7-001` y restaurar los siguientes bloques.

### Restauración de `index.html`

Reemplazar el cuerpo actual de `formatShipmentValue` por el bloque anterior:

```javascript
function formatShipmentValue(value, code) {
    if (!value || value === "") return "No disponible";
    var num = parseFloat(value.toString().replace(/,/g, "."));
    if (isNaN(num) || num === 0) return "No disponible";
    var countryDollars = ["NI", "EC"];
    for (var i = 0; i < countryDollars.length; i++) {
        if (countryDollars[i] === code) return formatNumber(num, 4);
    }
    return num >= 1000 ? formatNumber(num, 0) : formatNumber(num, 2);
}
```

### Restauración de `export.html`

Reemplazar `formatRateValue` por el bloque anterior:

```javascript
const formatRateValue = (rate, code) => {
    if (!rate || rate === 0) return 'SERVICIO NO DISPONIBLE';
    const noDecimals = ['COP', 'PYG', 'KRW', 'JPY', 'HUF', 'VND', 'CLP', 'IQD'];
    let decimals = 2;
    if (noDecimals.includes(code)) decimals = 0;
    if (rate >= 1000) decimals = 0;
    if (rate < 10) decimals = 3;
    return formatNumber(rate, decimals);
};
```

## CHG-20261208-P7-002 — Mantener dos decimales en NI y EC

- **Fecha:** 2026-12-08
- **Archivos de implementación:** `index.html`, `export.html`
- **Registro:** esta entrada en `log-changes.md`.
- **Motivo:** el CSV proporciona dos decimales para las tasas de Nicaragua y Ecuador; forzar cuatro añade `00` y hace que el texto se superponga en la tarjeta PNG.
- **Cambio:** `NI` y `EC` se formatean con dos decimales en ambas páginas. Esta regla quedó sustituida para todos los países por `CHG-20261208-P7-003`.
- **Compatibilidad:** `index.html` continúa usando sintaxis ES5.
- **Reversión:** usar `CHG-20261208-P7-002` y cambiar `formatNumber(num, 2)` a `formatNumber(num, 4)` en la rama `NI`/`EC` de `formatShipmentValue`; en `formatRateValue`, cambiar `formatNumber(rate, 2)` a `formatNumber(rate, 4)`.

## CHG-20261208-P7-003 — Dos decimales para todas las tasas

- **Fecha:** 2026-12-08
- **Archivos de implementación:** `index.html`, `export.html`
- **Registro:** esta entrada en `log-changes.md`.
- **Motivo:** dejar las tasas con dos decimales, incluido `PE`, sin añadir ceros extra a `NI`/`EC`. La excepción por magnitud se restableció mediante `CHG-20261208-P7-004`.
- **Cambio adicional:** restaurar el agrupamiento de miles cada tres dígitos (`1.234,56`) en `export.html` según formato es-ES.
- **Estado:** la función compartida quedó en `shared-data.js` mediante `CHG-20261208-DATA-001`.
- **Reversión:** sustituir los formateadores de tasas por los bloques previos y volver a `count % 2` en el formateador numérico de exportación, como se indica abajo.

### Restauración de `index.html`

```javascript
function formatShipmentValue(value, code) {
    if (!value || value === "") return "No disponible";
    var num = parseFloat(value.toString().replace(/,/g, "."));
    if (isNaN(num) || num === 0) return "No disponible";
    if (code === "NI" || code === "EC") return formatNumber(num, 2);
    var noDecimals = ["COP", "PYG", "KRW", "JPY", "HUF", "VND", "CLP", "IQD"];
    var i;
    for (i = 0; i < noDecimals.length; i++) {
        if (noDecimals[i] === code) return formatNumber(num, 0);
    }
    if (num >= 1000) return formatNumber(num, 0);
    return formatNumber(num, 2);
}
```

### Restauración de `export.html`

```javascript
if (count > 0 && count % 3 === 0) result = '.' + result;
```

Cambiar la condición anterior por `count % 2` y restaurar el formateador:

```javascript
const formatRateValue = (rate, code) => {
    if (!rate || rate === 0) return 'SERVICIO NO DISPONIBLE';
    if (code === 'NI' || code === 'EC') return formatNumber(rate, 2);
    const noDecimals = ['COP', 'PYG', 'KRW', 'JPY', 'HUF', 'VND', 'CLP', 'IQD'];
    if (noDecimals.includes(code)) return formatNumber(rate, 0);
    if (rate >= 1000) return formatNumber(rate, 0);
    const decimals = 2;
    return formatNumber(rate, decimals);
};
```

## CHG-20261208-DATA-001 — Compartir parseo CSV y formato de tasas

- **Fecha:** 2026-12-08
- **Archivos de implementación:** `shared-data.js`, `index.html`, `export.html`
- **Registro:** esta entrada en `log-changes.md`.
- **Motivo:** mantener en una sola fuente el tokenizador CSV, la conversión numérica de tasas y su formato es-ES de dos decimales, mientras cada página conserva su propio transporte y presentación.
- **Compatibilidad:** `shared-data.js` usa JavaScript ES5 y se carga como script clásico antes del código de cada página. `index.html` conserva XHR y JSONP; no usa módulos ni sintaxis moderna.
- **Riesgo:** ambas páginas requieren que `shared-data.js` se descargue correctamente desde el mismo origen; añade una solicitud estática.
- **Verificación realizada:** revisión estática de las llamadas y condiciones; no se ejecutó prueba en navegador ni en Tizen.
- **Reversión:** usar `CHG-20261208-DATA-001`, quitar la etiqueta `<script src="shared-data.js"></script>` en ambas páginas, restaurar los formateadores locales y volver a incluir los tokenizadores de cada `parseCSV`.

### Formateadores locales previos a la extracción

En `index.html`, reemplazar el cuerpo de `formatShipmentValue` por:

```javascript
function formatShipmentValue(value, code) {
    if (!value || value === "") return "No disponible";
    var num = parseFloat(value.toString().replace(/,/g, "."));
    if (isNaN(num) || num === 0) return "No disponible";
    return formatNumber(num, 2);
}
```

En `export.html`, volver a insertar el `formatNumber` local que usa agrupamiento `count % 3` y:

```javascript
const formatNumber = (num, decimals = 2) => {
    const mult = Math.pow(10, decimals);
    const rounded = Math.round(num * mult) / mult;
    const str = rounded.toFixed(decimals);
    const parts = str.split('.');
    const intPart = parts[0]; const decPart = parts[1] || '';
    let result = '', count = 0;
    for (let i = intPart.length - 1; i >= 0; i--) {
        if (count > 0 && count % 3 === 0) result = '.' + result;
        result = intPart[i] + result; count++;
    }
    if (decimals > 0 && decPart) result += ',' + decPart;
    return result;
};

const formatRateValue = (rate, code) => {
    if (!rate || rate === 0) return 'SERVICIO NO DISPONIBLE';
    return formatNumber(rate, 2);
};
```

Luego cambiar la llamada compartida `GSRateData.formatShipmentRate(rate) || 'SERVICIO NO DISPONIBLE'` por `formatRateValue(rate, code)`.

### Restauración de los tokenizadores

Reemplazar `parseCSV` en `index.html` por:

```javascript
function parseCSV(csvText) {
    var lines = csvText.replace(/\r/g, "").split("\n");
    if (lines.length < 2) return { shipments: [], currencies: [] };
    var rawHeaders = lines[0].split(",");
    var headers = [];
    for (var h = 0; h < rawHeaders.length; h++) {
        headers.push(trim(rawHeaders[h]).toLowerCase());
    }
    var shipmentsTemp = [];
    var currenciesTemp = [];
    for (var i = 1; i < lines.length; i++) {
        var line = trim(lines[i]);
        if (!line) continue;
        var values = [];
        var inQuote = false;
        var current = "";
        for (var c = 0; c < line.length; c++) {
            var chr = line.charAt(c);
            if (chr === '"') inQuote = !inQuote;
            else if (chr === "," && !inQuote) { values.push(trim(current)); current = ""; }
            else current += chr;
        }
        values.push(trim(current));
        var obj = {};
        for (var j = 0; j < headers.length; j++) obj[headers[j]] = values[j] || "";
        var typeRaw = (obj.tipo || obj.type || "").toLowerCase();
        var isShipment = typeRaw === "envio" || typeRaw === "envios" || typeRaw === "shipment";
        var isCurrency = typeRaw === "divisa" || typeRaw === "divisas" || typeRaw === "currency";
        if (!isShipment && !isCurrency) continue;
        var code = (obj.codigo || obj.code || "").toUpperCase();
        var name = cleanValue(obj.nombre || obj.name || "");
        var valueRaw = cleanValue(obj.valor || obj.value || "");
        var activeRaw = (obj.activo || obj.active || "").toLowerCase();
        var active = activeRaw === "si" || activeRaw === "sí" || activeRaw === "true" || activeRaw === "1";
        var order = parseInt(obj.orden || obj.order || "999", 10);
        if (isNaN(order)) order = 999;
        if (!active) continue;
        var formatted = isShipment ? formatShipmentValue(valueRaw, code) : formatCurrencyValue(valueRaw, code);
        var record = { code: code, name: name, value: formatted, order: order };
        if (isShipment) shipmentsTemp.push(record);
        else currenciesTemp.push(record);
    }
    shipmentsTemp.sort(function (a, b) { return a.order - b.order; });
    currenciesTemp.sort(function (a, b) { return a.order - b.order; });
    return { shipments: shipmentsTemp, currencies: currenciesTemp };
}
```

Reemplazar `parseCSV` en `export.html` por:

```javascript
const parseCSV = (csvText) => {
    const lines = csvText.replace(/\r/g, '').split('\n');
    if (lines.length < 2) return {};
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    const result = {};
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const values = [];
        let inQuote = false, current = '';
        for (let c = 0; c < line.length; c++) {
            const chr = line[c];
            if (chr === '"') inQuote = !inQuote;
            else if (chr === ',' && !inQuote) { values.push(current.trim()); current = ''; }
            else current += chr;
        }
        values.push(current.trim());
        const obj = {};
        headers.forEach((h, idx) => { obj[h] = values[idx] || ''; });
        const typeRaw = (obj.tipo || obj.type || '').toLowerCase();
        const isShipment = typeRaw === 'envio' || typeRaw === 'envios' || typeRaw === 'shipment';
        if (!isShipment) continue;
        const code = (obj.codigo || obj.code || '').toUpperCase();
        const name = obj.nombre || obj.name || '';
        const valueRaw = obj.valor || obj.value || '';
        const activeRaw = (obj.activo || obj.active || '').toLowerCase();
        const active = activeRaw === 'si' || activeRaw === 'sí' || activeRaw === 'true' || activeRaw === '1';
        const order = parseInt(obj.orden || obj.order || '999', 10);
        if (!active) continue;
        const key = code.toLowerCase();
        const rate = parseFloat(valueRaw.replace(/,/g, '.')) || 0;
        result[key] = {
            country: name.toUpperCase(), code: code, rate: rate,
            rateFormatted: formatRateValue(rate, code),
            visual: 'assets/visuals/' + key + '.png',
            enabled: rate > 0, order: order || 999
        };
    }
    const sorted = {};
    Object.keys(result)
        .sort((a, b) => (result[a].order || 999) - (result[b].order || 999))
        .forEach(key => { sorted[key] = result[key]; });
    return sorted;
};
```

Después de restaurar, quitar las etiquetas compartidas de ambas páginas y eliminar `shared-data.js`.

## CHG-20261208-P7-004 — Omitir decimales en tasas desde 1000

- **Fecha:** 2026-12-08
- **Archivos de implementación:** `shared-data.js`
- **Registro:** esta entrada en `log-changes.md`.
- **Motivo:** las tasas de 1000 o más deben mostrarse sin decimales, tanto en la pantalla como en la tarjeta exportada.
- **Regla vigente:** valores válidos menores de 1000 se muestran con dos decimales; valores desde 1000, sin decimales. Cero o valor inválido conserva el mensaje propio de cada página.
- **Reversión:** usar `CHG-20261208-P7-004` y restaurar el bloque anterior:

```javascript
function formatShipmentRate(rate) {
    if (!rate || rate === 0 || isNaN(rate)) return null;
    return formatNumber(rate, 2);
}
```

## CHG-20261208-BRAND-001 — Registrar sustitución manual del logo en la pantalla

- **Fecha:** 2026-12-08
- **Cambio detectado:** se añadió `assets/logo/logo.svg`, se actualizaron sus dimensiones/referencia en `index.html` y se retiraron `assets/logo/logo_claro.svg` y `assets/logo/logo_oscuro.svg`.
- **Registro:** esta entrada en `log-changes.md`; el cambio de implementación lo hizo el usuario.
- **Observación de marca:** el SVG contiene `#0066A2` y `#FF8715`, distintos de los colores oficiales `#0167A2` y `#F27D16`.
- **Reversión:** usar `CHG-20261208-BRAND-001`; cambiar en `index.html` `src="assets/logo/logo.svg"` a `src="assets/logo/logo_claro.svg"`, restaurar los dos SVG retirados desde Git y quitar `assets/logo/logo.svg`. Revertir por separado la altura y el margen CSS si también se desea deshacer el ajuste visual.

## CHG-20261208-BRAND-002 — Adoptar la revisión central con el logo maestro

- **Fecha:** 2026-12-08
- **Archivos:** `RULES.md`, `README.md` y esta entrada en `log-changes.md`.
- **Motivo:** enlazar el proyecto a la revisión fusionada que contiene el SVG maestro y documenta sus colores de uso exclusivo.
- **Revisión adoptada:** `accdbe3e3cbfc9cfdb99978674ad474c781f7a3c`.
- **Reversión:** usar `CHG-20261208-BRAND-002`; reemplazar la revisión `accdbe3e3cbfc9cfdb99978674ad474c781f7a3c` por `60b2fab9b453b00b05305be717fa7b807a9241ee` en `RULES.md` y `README.md`.

## CHG-20261208-DOCS-001 — Alinear documentación con la arquitectura actual

- **Fecha:** 2026-12-08
- **Archivos:** `README.md`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** documentar el helper compartido, el formato vigente de tasas, el logo local y el alcance parcial de P2; marcar P4 y P7 resueltos.
- **Cambio:** `shared-data.js` queda descrito como dependencia ES5 de `index.html` y `export.html`; las reglas de transporte y presentación siguen siendo propias de cada página. Se añade a `AGENTS.md` la obligación de registrar cada cambio con código y pasos de reversión.
- **Reversión:** usar `CHG-20261208-DOCS-001`. En `README.md`, `AGENTS.md` y `PROJECT_CONTEXT.md`, restaurar únicamente los párrafos y entradas de árbol/lista sustituidos por este cambio, usando la versión anterior de cada bloque en el historial Git; conservar los pines de biblioteca y demás cambios ajenos a este código. Eliminar únicamente esta entrada para deshacer el registro.

## CHG-20261208-P6-001 — Alinear el fallback de exportación con claves ISO

- **Fecha:** 2026-12-08
- **Archivos:** `export.html`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** el fallback usaba claves por nombre y varias rutas PNG inexistentes; además, los enlaces heredados `?pais=<nombre>` no coincidían con las claves del CSV real.
- **Cambio:** las cinco claves del fallback ahora son `hn`, `co`, `do`, `us` y `bo`; las rutas apuntan a recursos existentes. EE. UU. usa `assets/flags/us.svg`, ya que no hay un PNG `us.png`. Los parámetros antiguos por nombre se traducen a las claves ISO cuando estas existen. No se cambiaron los valores de tasa, las columnas CSV ni los endpoints.
- **Verificación realizada:** comprobación estática de las rutas usadas por el fallback y revisión de que `?pais=` conserve la selección ISO y traduzca las claves heredadas; no se ejecutó prueba en navegador.
- **Reversión:** usar `CHG-20261208-P6-001`; restaurar `currentCountry = 'honduras'`, el fallback y las ramas por defecto de `updateSelector`/`getCountryFromURL` a los bloques siguientes. Reponer también el aviso P6 en `AGENTS.md` y la descripción anterior en `PROJECT_CONTEXT.md`.

### Bloque anterior de `getFallbackData`

```javascript
const getFallbackData = () => ({
    honduras: { country: 'HONDURAS', code: 'HNL', rate: 30.86, rateFormatted: '30,86', visual: 'assets/visuals/honduras.png', enabled: true, order: 1 },
    colombia: { country: 'COLOMBIA', code: 'COP', rate: 4066, rateFormatted: '4.066', visual: 'assets/visuals/colombia.png', enabled: true, order: 2 },
    republicaDominicana: { country: 'REP. DOMINICANA', code: 'DOP', rate: 68.47, rateFormatted: '68,47', visual: 'assets/visuals/republica_dominicana.png', enabled: true, order: 3 },
    estadosUnidos: { country: 'ESTADOS UNIDOS', code: 'USD', rate: 1.05, rateFormatted: '1,05', visual: 'assets/visuals/estados_unidos.png', enabled: true, order: 4 },
    bolivia: { country: 'BOLIVIA', code: 'BOB', rate: 0, rateFormatted: 'SERVICIO NO DISPONIBLE', visual: 'assets/visuals/bolivia.png', enabled: false, order: 5 }
});
```

La función anterior de URL devolvía `honduras` como clave por defecto, y `updateSelector` también usaba esa clave si no había opciones. Restaurar esos valores completa la reversión de selección.

## CHG-20261208-P8-001 — Evitar desalineación de tarjetas en refrescos

- **Fecha:** 2026-12-08
- **Archivos:** `index.html`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** `updateShipmentValues()` actualizaba por índice aunque la composición u orden de países pudiera cambiar entre respuestas CSV.
- **Cambio:** antes de actualizar valores, `shipmentCardsMatch()` compara cantidad, código y nombre en cada posición. Si coincide, actualiza los valores sin reconstruir el DOM; si difiere, vuelve a renderizar la rejilla. El carrusel sigue reconstruyéndose con los datos nuevos y empieza en la página 0.
- **Compatibilidad:** la función añadida usa ES5 en `index.html`; no cambia XHR, JSONP ni el contrato CSV.
- **Verificación realizada:** revisión estática del helper, sus llamadas y las reglas de compatibilidad; no se ejecutó prueba en navegador ni en Tizen.
- **Reversión:** usar `CHG-20261208-P8-001`; quitar `shipmentCardsMatch()` y sustituir la condición nueva en `refreshData` por `updateShipmentValues();`. Reponer la descripción P8 en `AGENTS.md` y el texto previo en `PROJECT_CONTEXT.md`.

## CHG-20261208-P9-001 — Registrar la cabecera vacía como comportamiento intencional

- **Fecha:** 2026-12-08
- **Archivos:** `README.md`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** el valor vacío de `agencyList.default.name` es intencional en la página de prueba; las pantallas Tizen de producción siempre cargan con `?agency=<clave>`.
- **Cambio:** se documentó que no debe añadirse un nombre de agencia por defecto. P9 deja de figurar entre los problemas que requieren corrección.
- **Código:** sin cambios en `index.html`.
- **Reversión:** usar `CHG-20261208-P9-001`; restaurar el texto anterior de `/index.html` en `README.md`, retirar la nota de comportamiento intencional de `AGENTS.md`, y volver a describir la cabecera vacía como problema P9 en `PROJECT_CONTEXT.md`.

## CHG-20261208-P10-001 — Diagnosticar CSV sin columna de activación

- **Fecha:** 2026-12-08
- **Archivos:** `shared-data.js`, `index.html`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** la ausencia de `activo`/`active` hacía que todas las filas se descartaran y la pantalla solo indicara «Sin Datos».
- **Cambio:** `parseCSVRows` expone en el arreglo `hasActiveColumn`; `index.html` valida esa propiedad y, si falta la cabecera, muestra «CSV sin columna activo/active» en ambos estados vacíos. Otros errores siguen mostrando «Sin Datos». El contrato CSV y los datos no cambian.
- **Compatibilidad:** solo sintaxis ES5 en `shared-data.js` e `index.html`; XHR, JSONP y la carga de Tizen permanecen iguales.
- **Verificación realizada:** revisión estática de la validación, propagación del error y texto de estado; no se ejecutó prueba en navegador/Tizen.
- **Reversión:** usar `CHG-20261208-P10-001`. En `shared-data.js`, quitar la asignación `rows.hasActiveColumn = ...` y restaurar el `return []` original para CSV de menos de dos líneas. En `index.html`, restaurar `showNoData()` sin parámetro ni modificación de los spans, quitar la validación `!rows.hasActiveColumn` de `parseCSV`, quitar la comprobación `parsed.error` y cambiar la llamada del error a `showNoData()`. En `PROJECT_CONTEXT.md`, restaurar las dos descripciones previas de P10. Eliminar únicamente esta entrada del log.

## CHG-20261208-P11-001 — Aplicar el fondo de Alternativo oscuro

- **Fecha:** 2026-12-08
- **Archivos:** `themes.html`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** el selector del fondo radial esperaba un elemento `body` descendiente, aunque las clases del tema están aplicadas al propio `body`. Además, el bloque automático de tema oscuro era inalcanzable porque JavaScript ya asigna explícitamente una clase de modo.
- **Cambio:** el selector ahora apunta a `body.theme-alternativo.theme-dark`; se eliminó el bloque `@media` redundante. La opción Auto sigue detectando la preferencia del sistema en JavaScript y aplica la clase correspondiente.
- **Compatibilidad:** solo afecta a `themes.html`, herramienta de escritorio; no cambia `index.html` ni el CSS Tizen.
- **Verificación realizada:** revisión estática del selector, de las clases que asigna `updateTheme` y de referencias restantes a P11; no se hizo comprobación visual en navegador.
- **Reversión:** usar `CHG-20261208-P11-001`; en `themes.html`, restaurar `.theme-alternativo.theme-dark body` y reinsertar el bloque `@media (prefers-color-scheme: dark)` anterior a `/* BASE */`. En `AGENTS.md`, volver a añadir el aviso P11 en §7. En `PROJECT_CONTEXT.md`, restaurar la descripción anterior de §5 y el texto de P11 en §9. Eliminar únicamente esta entrada del log.

## CHG-20261208-P14-001 — Corregir la recarga completa de la pantalla

- **Fecha:** 2026-12-08
- **Archivos:** `index.html`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** `meta refresh` interpreta su valor en segundos; `3600000` provocaba una recarga cada 41,7 días aproximadamente.
- **Cambio:** el valor pasa a `3600`, que recarga la página cada hora. La actualización de datos y los reintentos se gestionan por separado.
- **Compatibilidad:** solo cambia el intervalo de recarga completa en `index.html`; no modifica JavaScript, XHR, JSONP ni el contrato CSV.
- **Verificación realizada:** revisión estática del valor y de las referencias P14 en la documentación; no se esperó una hora para verificar la recarga en navegador ni se probó en Tizen.
- **Reversión:** usar `CHG-20261208-P14-001`; restaurar `content="3600000"` en `index.html`, el texto previo de P14 en `AGENTS.md` y las descripciones anteriores del temporizador y problema P14 en `PROJECT_CONTEXT.md`. Eliminar únicamente esta entrada del log.

## CHG-20261208-DATA-REFRESH-001 — Actualizar datos cada 15 minutos

- **Fecha:** 2026-12-08
- **Archivos:** `index.html`, `README.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** ajustar la frecuencia solicitada para consultar datos nuevos.
- **Cambio:** `DATA_REFRESH_INTERVAL` pasa de `600000` ms (10 min) a `900000` ms (15 min). La recarga completa de la página sigue cada hora; los reintentos siguen cada 60 s y el carrusel cada 10 s. Se corrigieron las referencias documentales que indicaban 30 s; el comentario antiguo duplicado del intervalo fue retirado.
- **Compatibilidad:** solo cambia el temporizador de refresco periódico en `index.html`; conserva sintaxis ES5, XHR, JSONP y el contrato CSV.
- **Verificación realizada:** comprobación estática del valor (`900000` ms), sus usos y las referencias documentales. No se esperó 15 minutos para observar una petición real ni se probó en Tizen.
- **Reversión:** usar `CHG-20261208-DATA-REFRESH-001`; restaurar `var DATA_REFRESH_INTERVAL = 600000;` y, si se desea recuperar el comentario anterior, añadir `/* var DATA_REFRESH_INTERVAL = 600000; */` en `index.html`. Restaurar en `README.md` y `PROJECT_CONTEXT.md` las referencias de 15 min a 30 s y la nota de valor comentado. Revertir por separado la corrección del texto de P14 en `log-changes.md`; eliminar únicamente esta entrada nueva.

## CHG-20261208-P15-001 — Escapar datos CSV antes de insertarlos en HTML

- **Fecha:** 2026-12-08
- **Archivos:** `shared-data.js`, `index.html`, `export.html`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** nombres, valores y códigos procedentes del CSV se interpolaban en `innerHTML` sin escape.
- **Cambio:** se añadió `GSRateData.escapeHTML` (ES5) y se aplica a los campos CSV interpolados en contenido y atributos HTML de tarjetas y opciones. La lectura del código de fallback usa `textContent`. No cambian el parser ni el contrato CSV.
- **Compatibilidad:** `shared-data.js` e `index.html` conservan ES5; `export.html` usa el helper compartido existente.
- **Verificación realizada:** revisión estática de las interpolaciones dinámicas detectadas en ambas páginas y comprobación de diff; no se ejecutó prueba en navegador/Tizen.
- **Reversión:** usar `CHG-20261208-P15-001`; retirar `escapeHTML` y su exportación en `shared-data.js`, revertir sus usos en `index.html` y `export.html` (incluido `fbEl.textContent` a `fbEl.innerHTML`), restaurar las notas previas de P15 en `AGENTS.md` y `PROJECT_CONTEXT.md`, y eliminar únicamente esta entrada del log.

## CHG-20261208-P18-001 — Precargar y reutilizar las banderas

- **Fecha:** 2026-12-08
- **Archivos:** `index.html`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** cada render creaba una instancia `Image()` por bandera para comprobar la ruta; el carrusel y los refrescos podían repetir ese trabajo.
- **Cambio:** al inicio se precarga una vez cada ruta única de `flagMap` y se almacena su estado (cargando, disponible o error) en memoria. Los renderizados aplican el resultado guardado; si una imagen aún carga, sus elementos esperan el resultado. No se repiten sondeos `Image()` en rotaciones del carrusel ni refrescos silenciosos.
- **Compatibilidad:** solo JavaScript ES5 en `index.html`; no cambia HTML visible, rutas SVG, XHR/JSONP ni datos.
- **Verificación realizada:** revisión estática del recorrido de precarga, caché y aplicación a nodos; `git diff --check`. No se hizo prueba visual ni medición de red en Tizen.
- **Reversión:** usar `CHG-20261208-P18-001`; quitar `flagImageCache`, `applyFlagImage`, `finishFlagImageLoad` y `preloadFlagImages` de `index.html`; restaurar el cuerpo anterior de `probeFlagImage` que crea `new Image()` en cada llamada; quitar la llamada a `preloadFlagImages()` en `init`. En `PROJECT_CONTEXT.md`, restaurar la descripción anterior de renderizado, del asset de banderas y P18. Eliminar únicamente esta entrada del log.

## CHG-20261208-P19-001 — Centralizar el catálogo de agencias

- **Fecha:** 2026-12-08
- **Archivos:** `agency-config.js` (nuevo), `index.html`, `export.html`, `README.md`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** las diez URL de Apps Script y nombres de agencia estaban duplicados entre el mapa de `index.html` y la URL predeterminada de `export.html`.
- **Cambio:** se creó `window.GSAgencyConfig` con `defaultKey` y las entradas `name`/`url`. Ambas páginas cargan el archivo; `index.html` usa el catálogo para seleccionar nombre y endpoint, y `export.html` usa el endpoint predeterminado. Se conservaron los valores y el comportamiento existentes. El catálogo es público y no oculta los endpoints.
- **Compatibilidad:** `agency-config.js` usa ES5 y se carga antes del código de ambas páginas. No se cambió el contrato CSV, ningún endpoint ni el transporte XHR/JSONP.
- **Verificación realizada:** revisión estática de las diez entradas, coincidencia entre el endpoint predeterminado y el que usaba `export.html`, orden de carga y referencias; `git diff --check`. No se hizo prueba de carga en navegador/Tizen.
- **Reversión:** usar `CHG-20261208-P19-001`; restaurar en `index.html` el objeto `agencyList` previo y retirar la asignación desde `window.GSAgencyConfig`, cambiar las referencias a `agencyConfig.defaultKey` a `"default"` y quitar la etiqueta de `agency-config.js`; en `export.html`, restaurar la URL literal de `CSV_URL` y quitar la etiqueta del catálogo; eliminar `agency-config.js`. En `README.md`, `AGENTS.md` y `PROJECT_CONTEXT.md`, restaurar las descripciones anteriores del catálogo y P19. Eliminar únicamente esta entrada del log.

## CHG-20261208-P21-001 — Mantener visible la pantalla durante reintentos

- **Fecha:** 2026-12-08
- **Archivos:** `index.html`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** cada reintento llamaba a `refreshData(false)` y mostraba el loader. Como `firstLoad` ya era `false`, el flujo no lo ocultaba de nuevo y podía dejar la pantalla tapada indefinidamente.
- **Cambio:** el loader solo aparece durante la primera carga. Los refrescos silenciosos muestran `Actualizando...`; los reintentos muestran `Reintentando...` sin ocultar tarjetas previas ni los estados «Sin Datos». Si el reintento falla, el indicador pasa a `Sin conexión`; si funciona, muestra `Actualizado`.
- **Compatibilidad:** solo JavaScript ES5 y texto de estado en `index.html`; no cambian intervalos, XHR, JSONP ni el contrato CSV.
- **Verificación realizada:** revisión estática de las rutas de primera carga, refresco, error y reintento; `git diff --check`. No se hizo prueba visual en navegador/Tizen.
- **Reversión:** usar `CHG-20261208-P21-001`; en `index.html`, restaurar `if (!silent || firstLoad) showLoader();` y `if (silent && !firstLoad) setUpdateIndicator('Actualizando...', true);`. En `AGENTS.md` y `PROJECT_CONTEXT.md`, restaurar las descripciones previas de reintento y P21. Eliminar únicamente esta entrada del log.

## CHG-20261208-P16-001 — Controlar el panel de errores según el modo

- **Fecha:** 2026-12-08
- **Archivos:** `index.html`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** el ajuste manual `PRODUCTION = true` ocultaba el pie de diagnóstico, pero `window.onerror` seguía superponiendo un panel rojo; en desarrollo, cada error agregaba otro panel.
- **Cambio:** una única bandera `window.GS_PRODUCTION` controla el pie y el overlay. En producción, el handler oculta el loader, no añade un panel y mantiene los errores en la consola. En desarrollo se muestra un solo panel persistente; su texto se crea con nodos de texto para no interpretar el mensaje del error como HTML.
- **Compatibilidad:** solo JavaScript ES5 en `index.html`; se conserva `window.onerror` y el comportamiento de retorno al navegador.
- **Verificación realizada:** revisión estática de los caminos de producción/desarrollo, deduplicación, escape del mensaje y usos de la bandera; `git diff --check`. No se hizo prueba visual en navegador/Tizen.
- **Reversión:** usar `CHG-20261208-P16-001`; en `index.html`, retirar `window.GS_PRODUCTION = true`, restaurar la creación incondicional del panel dentro de `window.onerror` y la declaración local `var PRODUCTION = true`, y volver a usar `PRODUCTION` en `debugVisibility` e `init`. En `AGENTS.md` y `PROJECT_CONTEXT.md`, restaurar las descripciones previas de P16. Eliminar únicamente esta entrada del log.

## CHG-20261208-P20-001 — Mostrar banderas en el selector de exportación

- **Fecha:** 2026-12-08
- **Archivos:** `export.html`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** el selector mostraba las dos primeras letras del código como si fueran una bandera.
- **Cambio:** se añadió un mapa ISO de emojis de bandera para los países disponibles en la pantalla; el selector usa el emoji y mantiene el nombre. Si un código no tiene correspondencia, se muestra el código como alternativa. La selección, los parámetros URL y la exportación PNG no cambian.
- **Compatibilidad:** solo afecta a `export.html`, herramienta de escritorio; la representación emoji puede variar según la plataforma.
- **Verificación realizada:** revisión estática de los códigos ISO cubiertos y del fallback; `git diff --check`. No se hizo prueba visual en navegador.
- **Reversión:** usar `CHG-20261208-P20-001`; retirar `countryFlagEmoji` y `getCountryFlag` de `export.html`, restaurar `const flag = data.code.substring(0, 2);` en `updateSelector`, y restaurar las notas previas de P20 en `AGENTS.md` y `PROJECT_CONTEXT.md`. Eliminar únicamente esta entrada del log.

## CHG-20261208-P2-001 — Compartir el mapeo común de filas CSV

- **Fecha:** 2026-12-08
- **Archivos:** `shared-data.js`, `index.html`, `export.html`, `README.md`, `AGENTS.md`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** ambas páginas repetían el reconocimiento de tipos y alias CSV, selección de filas activas y normalización de código, nombre, valor y orden.
- **Cambio:** `GSRateData.parseActiveRows(csvText, includeCurrencies)` centraliza esa lectura en ES5 y devuelve filas de envíos/divisas en el orden de origen. `index.html` conserva el formateo y ordenación de pantalla; `export.html` conserva su modelo, deduplicación por código y ordenación. El diagnóstico P10 por ausencia de `activo`/`active` y el fallback del exportador se mantienen. No se cambia el contrato CSV ni los endpoints.
- **Compatibilidad:** `shared-data.js` e `index.html` siguen en ES5; XHR/JSONP y la presentación de ambas páginas permanecen propios.
- **Verificación realizada:** revisión estática del mapeo, alias, filtros, orden de filas y manejos P10; `git diff --check`. No se hizo prueba de carga en navegador/Tizen.
- **Reversión:** usar `CHG-20261208-P2-001`; retirar `parseActiveRows` de `shared-data.js` y de su exportación; restaurar los bucles anteriores de `parseCSV` en `index.html` y `export.html`, incluida la función `cleanValue` de `index.html`; restaurar las descripciones anteriores de P2 y del mapeo en `README.md`, `AGENTS.md` y `PROJECT_CONTEXT.md`; eliminar únicamente esta entrada del log.

## CHG-20261208-P3-001 — Marcar ejemplos CSS heredados en rules.html

- **Fecha:** 2026-12-08
- **Archivos:** `rules.html`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** la sección 1.2 de `rules.html` presentaba como obligatorio el prefijo `gsenvios-`, aunque no es una convención del código actual.
- **Cambio:** el encabezado y la nota de la sección identifican los ejemplos como históricos y remiten a `AGENTS.md` para las convenciones vigentes. No se modificaron clases CSS ni código de las páginas.
- **Compatibilidad:** cambio textual de documentación; no afecta estilos, JavaScript, Tizen ni la biblioteca central de marca.
- **Verificación realizada:** revisión estática de las referencias al prefijo y `git diff --check`; no se hizo prueba visual en navegador.
- **Reversión:** usar `CHG-20261208-P3-001`; restaurar en `rules.html` el encabezado «Metodología BEM (Obligatorio)» y el párrafo que exigía el prefijo para todas las clases. En `PROJECT_CONTEXT.md`, restaurar la descripción anterior de §6 y el estado pendiente de P3. Eliminar únicamente esta entrada del log.

## CHG-20261208-BRAND-PALETTE-001 — Aplicar la paleta oficial a las páginas

- **Fecha:** 2026-12-08
- **Archivos:** `index.html`, `export.html`, `themes.html` y esta entrada en `log-changes.md`.
- **Motivo:** las tres páginas aún usaban azules y amarillos de una paleta anterior.
- **Cambio:** se aplicaron azul corporativo `#0167A2`, azul profundo `#07304A`, naranja `#F27D16`, blanco y los grises oficiales `#F2F2F2`/`#D9D9D9`. Las transparencias de bordes y sombras derivan de colores oficiales. En fondos claros, las tasas usan azul para mantener legibilidad; el naranja queda como acento. Se conservó la estructura y el tema Alternativo de la pantalla Tizen. `rules.html` no requirió cambios porque ya mostraba la paleta oficial.
- **Compatibilidad:** solo cambian valores de presentación; `index.html` conserva JavaScript ES5, sus pares de degradados WebKit, XHR y JSONP. No se modifican datos, tasas, endpoints ni assets.
- **Verificación realizada:** revisión estática de los colores restantes, compatibilidad CSS/JS existente y `git diff --check`. Se intentó abrir la vista previa en `127.0.0.1:5504`, pero Live Server no estaba iniciado (`ERR_CONNECTION_REFUSED`); no se completó la revisión visual ni la prueba en Tizen.
- **Reversión:** usar `CHG-20261208-BRAND-PALETTE-001`; restaurar en los tres HTML los valores de color previos del diff de Git, sin revertir cambios de lógica. Eliminar únicamente esta entrada del log.

## CHG-20261208-TEXT-CLOCK-001 — Aclarar textos y compensar el reloj

- **Fecha:** 2026-12-08
- **Archivos:** `index.html`, `export.html`, `themes.html`, `PROJECT_CONTEXT.md` y esta entrada en `log-changes.md`.
- **Motivo:** los textos destacados en naranja se percibían oscuros y el reloj del encabezado de la pantalla Tizen mostraba un desfase aproximado de 50 segundos.
- **Cambio:** los textos destacados que usaban `#F27D16` pasan a la variante solicitada `#F4933E`; fondos, bordes y otros acentos conservan el naranja oficial. `index.html` suma 50 segundos al valor de fecha/hora del encabezado al cargar y en cada actualización del reloj. El indicador de actualización de datos no cambia.
- **Compatibilidad:** `index.html` usa `Date.setSeconds`, compatible con ES5; no cambia el transporte XHR/JSONP ni datos.
- **Verificación realizada:** revisión estática del alcance del ajuste, de las demás apariciones del naranja oficial y de la función de reloj; `git diff --check`. No se hizo prueba visual ni en Tizen.
- **Reversión:** usar `CHG-20261208-TEXT-CLOCK-001`; en `index.html`, quitar la suma de 50 segundos y restaurar el color previo de los textos destacados. En `export.html` y `themes.html`, restaurar esos textos a `#F27D16`; revertir la nota de presentación/reloj en `PROJECT_CONTEXT.md`. Eliminar únicamente esta entrada del log.

## CHG-20261208-FOOTER-RATE-NOTICE-001 — Añadir aviso de variación de tasa

- **Fecha:** 2026-12-08
- **Archivos:** `index.html` y esta entrada en `log-changes.md`.
- **Motivo:** informar en la pantalla que la tasa puede variar al momento de realizar el envío.
- **Cambio:** se añadió el texto solicitado como último elemento del footer, alineado a la derecha mediante el reparto existente del contenedor. Usa el naranja claro de texto `#F4933E` y permanece visible en producción cuando el bloque de depuración está oculto.
- **Compatibilidad:** solo HTML y CSS compatible con Tizen; no se cambia JavaScript, XHR, JSONP ni datos.
- **Verificación realizada:** revisión estática del marcado y estilos; `git diff --check`. No se hizo prueba visual en Tizen.
- **Reversión:** usar `CHG-20261208-FOOTER-RATE-NOTICE-001`; retirar la regla `.footer-notice` y el elemento `.footer-notice` de `index.html`. Eliminar únicamente esta entrada del log.
