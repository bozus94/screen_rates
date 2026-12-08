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
        escapeHTML: escapeHTML,
        parseRate: parseRate,
        formatShipmentRate: formatShipmentRate
    };
}(window));
