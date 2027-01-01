/*! © SpryMedia Ltd - datatables.net/license - 3.1.8 */

(function(factory){
	if (typeof define === 'function' && define.amd) {
		// AMD
		define(['datatables.net'], function (dt) {
			return factory(window, document, dt);
		});
	}
	else if (typeof exports === 'object') {
		if (typeof window === 'undefined') {
			module.exports = function (root) {
				if (! root) {
					// CommonJS environments without a window global must pass a
					// root. This will give an error otherwise
					root = window;
				}
				
				var DataTable = root.DataTable ?
					root.DataTable :
					require('datatables.net')(root);

				return factory(root, root.document, DataTable);
			};
		}
		else {
			var DataTable = window.DataTable ?
				window.DataTable :
				require('datatables.net');

			module.exports = factory(window, window.document, DataTable);
		}
	}
	else {
		// Browser
		factory(window, document, window.DataTable);
	}
}(function(window, document, DataTable) {
'use strict';


/**
 * @name DataType-FileSize
 * @summary Add file size detection, ordering and rendering in DataTables.
 * @copyright Copyright SpryMedia Ltd.
 * @license MIT
 * @requires DataTables 3+
 *
 * This data type plugin for DataTables adds support for file size type
 * detection and ordering.
 *
 * Additionally, a `DataTable.render.fileSize()` renderer is made available
 * which can be used to format numbers to a human readable file size.
 *
 * There is no automatic rendering for this data type, as the developer using
 * DataTables must explicitly define which number columns are to be rendered as
 * file sizes (otherwise, all number columns would be shown as such!).
 *
 * @example
 * // Auto-detected pre-formatted strings
 * new DataTable('#files-strings', {
 *  data: [
 *      ['backup.tar.gz', '2.4 GiB'],
 *      ['notes.txt', '840 B'],
 *      ['video.mp4', '750 MiB'],
 *      ['archive.zip', '14.2 KiB']
 *  ],
 *  columns: [
 *      { title: 'File' },
 *      { title: 'Size' }
 *  ]
 * });
 *
 * @example
 * // Rendering raw byte counts (default: base 1024 -> KiB / MiB / GiB)
 * new DataTable('#files-binary', {
 *  data: [
 *      ['backup.tar.gz', 2576980378], // -> 2.4 GiB
 *      ['notes.txt', 840],            // -> 840 B
 *      ['video.mp4', 786432000],      // -> 750 MiB
 *      ['archive.zip', 14541]         // -> 14.2 KiB
 *  ],
 *  columns: [
 *      { title: 'File' },
 *      { title: 'Size', render: DataTable.render.fileSize() }
 *  ]
 * });
 */
const UNITS_BINARY = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB'];
const UNITS_DECIMAL = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB'];
const FILE_SIZE_RE = /^\s*(-?\d+(?:\.\d+)?)\s*(bytes?|b|kib|mib|gib|tib|pib|eib|kb|mb|gb|tb|pb|eb|k|m|g|t|p|e)\s*$/i;
const UNIT_EXPONENTS = {
    b: { base: 1024, exp: 0 },
    byte: { base: 1024, exp: 0 },
    bytes: { base: 1024, exp: 0 },
    // Binary (IEC) and Unix ls short forms
    k: { base: 1024, exp: 1 },
    kib: { base: 1024, exp: 1 },
    m: { base: 1024, exp: 2 },
    mib: { base: 1024, exp: 2 },
    g: { base: 1024, exp: 3 },
    gib: { base: 1024, exp: 3 },
    t: { base: 1024, exp: 4 },
    tib: { base: 1024, exp: 4 },
    p: { base: 1024, exp: 5 },
    pib: { base: 1024, exp: 5 },
    e: { base: 1024, exp: 6 },
    eib: { base: 1024, exp: 6 },
    // Decimal (SI)
    kb: { base: 1000, exp: 1 },
    mb: { base: 1000, exp: 2 },
    gb: { base: 1000, exp: 3 },
    tb: { base: 1000, exp: 4 },
    pb: { base: 1000, exp: 5 },
    eb: { base: 1000, exp: 6 }
};
/**
 * Parse a formatted file-size string (e.g. "1.5 MiB", "500 KB", "12G")
 * into a numeric byte count, or null if invalid.
 */
function parseFileSize(data) {
    if (typeof data === 'number' && Number.isFinite(data)) {
        return data;
    }
    if (typeof data !== 'string') {
        return null;
    }
    const match = FILE_SIZE_RE.exec(data);
    if (!match) {
        return null;
    }
    const value = parseFloat(match[1]);
    const unit = UNIT_EXPONENTS[match[2].toLowerCase()];
    if (!unit || Number.isNaN(value)) {
        return null;
    }
    return value * Math.pow(unit.base, unit.exp);
}
/**
 * Format a byte count into a human-readable string (like Unix `ls -h`).
 */
function formatFileSize(bytes, base = 1024, precision = 1) {
    if (!Number.isFinite(bytes)) {
        return '';
    }
    const units = base === 1000 ? UNITS_DECIMAL : UNITS_BINARY;
    const sign = bytes < 0 ? '-' : '';
    let value = Math.abs(bytes);
    let unitIdx = 0;
    while (value >= base && unitIdx < units.length - 1) {
        value /= base;
        unitIdx++;
    }
    if (unitIdx === 0) {
        return `${sign}${Math.round(value)} ${units[0]}`;
    }
    // Round to precision; if rounding bumps value up to `base` (e.g. 1023.99 -> 1024),
    // promote to the next unit (1 MiB instead of 1024 KiB)
    const factor = Math.pow(10, precision);
    let rounded = Math.round(value * factor) / factor;
    if (rounded >= base && unitIdx < units.length - 1) {
        rounded = Math.round((rounded / base) * factor) / factor;
        unitIdx++;
    }
    const formatted = precision > 0
        ? rounded
            .toFixed(precision)
            .replace(/\.0+$/, '')
            .replace(/(\.\d*?)0+$/, '$1')
        : String(Math.round(rounded));
    return `${sign}${formatted} ${units[unitIdx]}`;
}
function isFileSizeString(data) {
    return typeof data === 'string' && FILE_SIZE_RE.test(data);
}
// Register the 'file-size' data type
DataTable.type('file-size', {
    detect: {
        oneOf: (data) => isFileSizeString(data),
        allOf: (data) => data === '' ||
            data === null ||
            data === undefined ||
            isFileSizeString(data)
    },
    order: {
        pre: (data) => {
            if (data === null || data === undefined || data === '') {
                return -Infinity;
            }
            const parsed = parseFileSize(data);
            return parsed !== null ? parsed : -Infinity;
        }
    },
    className: 'dt-type-numeric dt-type-file-size'
});
/**
 * File size display renderer for DataTables.
 *
 * @param base 1024 (default, IEC: KiB/MiB/GiB) or 1000 (SI: KB/MB/GB)
 * @param precision Maximum decimal places for scaled units (default: 1)
 */
export function render(base = 1024, precision = 1) {
    return function (data, type) {
        if (data === null || data === undefined || data === '') {
            return type === 'sort' || type === 'type' ? -Infinity : '';
        }
        const bytes = typeof data === 'number'
            ? data
            : typeof data === 'string' &&
                data.trim() !== '' &&
                !Number.isNaN(Number(data))
                ? Number(data)
                : parseFileSize(data);
        if (bytes === null || !Number.isFinite(bytes)) {
            return type === 'sort' || type === 'type'
                ? -Infinity
                : DataTable.util.escapeHtml(data);
        }
        if (type === 'sort' || type === 'type') {
            return bytes;
        }
        return formatFileSize(bytes, base, precision);
    };
}
// Attach to DataTable.render for standard usage
DataTable.render.fileSize = render;


return DataTable;
}));
