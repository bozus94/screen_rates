# Registro de cambios

Este archivo registra cambios funcionales con un código único y los fragmentos previos necesarios
para revertirlos. Para restablecer un cambio, localiza su código y sustituye los bloques actuales
por los bloques indicados en «Restauración». Conserva la entrada y añade la fecha de reversión.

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
- **Cambio:** `NI` y `EC` se formatean con dos decimales en ambas páginas; las demás reglas de `CHG-20261208-P7-001` siguen vigentes.
- **Compatibilidad:** `index.html` continúa usando sintaxis ES5.
- **Reversión:** usar `CHG-20261208-P7-002` y cambiar `formatNumber(num, 2)` a `formatNumber(num, 4)` en la rama `NI`/`EC` de `formatShipmentValue`; en `formatRateValue`, cambiar `formatNumber(rate, 2)` a `formatNumber(rate, 4)`.
