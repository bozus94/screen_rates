/* ========== UTILIDADES COMPARTIDAS DE DATOS ========== */
(function (global) {
    function trim(value) {
        return String(value).replace(/^\s+|\s+$/g, "");
    }

    function escapeHTML(value) {
        if (value === undefined || value === null) return "";
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function parseCSVRows(csvText) {
        var lines = String(csvText).replace(/\r/g, "").split("\n");
        if (lines.length < 2) {
            var emptyRows = [];
            emptyRows.hasActiveColumn = false;
            return emptyRows;
        }

        var rawHeaders = lines[0].split(",");
        var headers = [];
        var rows = [];
        var h;
        for (h = 0; h < rawHeaders.length; h++) {
            headers.push(trim(rawHeaders[h]).toLowerCase());
        }
        rows.hasActiveColumn = headers.indexOf("activo") !== -1 || headers.indexOf("active") !== -1;

        var i;
        for (i = 1; i < lines.length; i++) {
            var line = trim(lines[i]);
            if (!line) continue;
            var values = [];
            var inQuote = false;
            var current = "";
            var c;
            for (c = 0; c < line.length; c++) {
                var chr = line.charAt(c);
                if (chr === '"') inQuote = !inQuote;
                else if (chr === "," && !inQuote) {
                    values.push(trim(current));
                    current = "";
                } else current += chr;
            }
            values.push(trim(current));

            var row = {};
            var j;
            for (j = 0; j < headers.length; j++) {
                row[headers[j]] = values[j] || "";
            }
            rows.push(row);
        }
        return rows;
    }

    function parseActiveRows(csvText, includeCurrencies) {
        var rows = parseCSVRows(csvText);
        var result = { shipments: [], currencies: [], hasActiveColumn: rows.hasActiveColumn };
        if (!rows.hasActiveColumn) {
            result.error = "CSV sin columna activo/active";
            return result;
        }

        var i;
        for (i = 0; i < rows.length; i++) {
            var obj = rows[i];
            var typeRaw = (obj.tipo || obj.type || "").toLowerCase();
            var isShipment = typeRaw === "envio" || typeRaw === "envios" || typeRaw === "shipment";
            var isCurrency = typeRaw === "divisa" || typeRaw === "divisas" || typeRaw === "currency";
            if (!isShipment && !(includeCurrencies && isCurrency)) continue;

            var activeRaw = (obj.activo || obj.active || "").toLowerCase();
            var active = activeRaw === "si" || activeRaw === "sí" || activeRaw === "true" || activeRaw === "1";
            if (!active) continue;

            var order = parseInt(obj.orden || obj.order || "999", 10);
            if (isNaN(order)) order = 999;
            var record = {
                code: (obj.codigo || obj.code || "").toUpperCase(),
                name: trim(obj.nombre || obj.name || ""),
                value: trim(obj.valor || obj.value || ""),
                order: order
            };
            if (isShipment) result.shipments.push(record);
            else result.currencies.push(record);
        }
        return result;
    }

    function parseRate(value) {
        var rate = parseFloat(String(value).replace(/,/g, "."));
        return isNaN(rate) ? 0 : rate;
    }

    function formatNumber(value, decimals) {
        var mult = Math.pow(10, decimals);
        var rounded = Math.round(value * mult) / mult;
        var parts = rounded.toFixed(decimals).split(".");
        var intPart = parts[0];
        var decPart = parts[1] || "";
        var result = "";
        var count = 0;
        var i;
        for (i = intPart.length - 1; i >= 0; i--) {
            if (count > 0 && count % 3 === 0) result = "." + result;
            result = intPart.charAt(i) + result;
            count++;
        }
        if (decimals > 0 && decPart) result += "," + decPart;
        return result;
    }

    function formatShipmentRate(rate) {
        if (!rate || rate === 0 || isNaN(rate)) return null;
        if (rate >= 1000) return formatNumber(rate, 0);
        return formatNumber(rate, 2);
    }

    global.GSRateData = {
        parseCSVRows: parseCSVRows,
        parseActiveRows: parseActiveRows,
        escapeHTML: escapeHTML,
        parseRate: parseRate,
        formatShipmentRate: formatShipmentRate
    };
}(window));
