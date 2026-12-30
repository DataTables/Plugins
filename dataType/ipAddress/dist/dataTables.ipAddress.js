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
 * @name DataType-IpAddress
 * @summary Add type detection, ordering and rendering for IP addresses (v4 and
 *   v6) in DataTables.
 * @copyright Copyright SpryMedia Ltd.
 * @license MIT
 * @requires DataTables 3+
 *
 * This data type plugin for DataTables adds support for IPv4 and IPv6 addresses
 * in DataTables. It will automatically identify columns which contain strings
 * that match IPv4 and IPv6 formatting, and allow them to be sorted as such.
 *
 * Additionally, a `DataTable.render.ipAddress()` renderer is made available
 * which can be used to format numbers (for IPv4) and BigInts (for IPv6).
 *
 * There is no automatic rendering for this data type, as the developer using
 * DataTables must explicitly define which number columns are to be rendered as
 * IP addresses (otherwise, all number columns would be shown as such!).
 *
 * @example
 * // Auto-detected IPv4 / IPv6 strings
 * new DataTable('#servers', {
 *   data: [['192.168.1.10'], ['192.168.1.2'], ['2001:db8::1'], ['::1']],
 *   columns: [{ title: 'IP Address' }]
 * });
 *
 * @example
 * // Rendering Number (IPv4) and BigInt (IPv6) values
 * new DataTable('#numeric-ips', {
 * 	data: [
 * 		[3232235777],                            // -> 192.168.1.1
 * 		[167772161],                             // -> 10.0.0.1
 * 		[0x20010db8000000000000000000000001n],   // -> 2001:db8::1
 * 		[1n]                                     // -> ::1
 * 	],
 * 	columns: [
 * 		{
 * 			title: 'IP Address',
 * 			render: DataTable.render.ipAddress()
 * 		}
 * 	]
 * });
 */
const IPV4_RE = /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
const HEXTET_RE = /^[0-9a-f]{1,4}$/i;
const MAX_IPV4 = 0xffffffff;
const MAX_IPV6 = (1n << 128n) - 1n;
/**
 * Parse an IPv4 string into an unsigned 32-bit integer, or null if invalid.
 */
function parseIpv4(ip) {
    if (!IPV4_RE.test(ip)) {
        return null;
    }
    const parts = ip.split('.');
    return (((Number(parts[0]) << 24) |
        (Number(parts[1]) << 16) |
        (Number(parts[2]) << 8) |
        Number(parts[3])) >>>
        0);
}
/**
 * Parse an IPv6 string (including :: compression and IPv4-mapped forms)
 * into a 128-bit BigInt, or null if invalid.
 */
function parseIpv6(ip) {
    if (!ip.includes(':')) {
        return null;
    }
    // Strip optional zone index (e.g. fe80::1%eth0)
    const zoneIdx = ip.indexOf('%');
    let addr = zoneIdx === -1 ? ip : ip.slice(0, zoneIdx);
    // Convert trailing IPv4-mapped suffix (e.g. ::ffff:192.0.2.128) into two hextets
    if (addr.includes('.')) {
        const lastColon = addr.lastIndexOf(':');
        const ipv4 = parseIpv4(addr.slice(lastColon + 1));
        if (ipv4 === null) {
            return null;
        }
        const hi = ((ipv4 >>> 16) & 0xffff).toString(16);
        const lo = (ipv4 & 0xffff).toString(16);
        addr = `${addr.slice(0, lastColon + 1)}${hi}:${lo}`;
    }
    const doubleColonParts = addr.split('::');
    // At most one '::' is permitted
    if (doubleColonParts.length > 2) {
        return null;
    }
    const left = doubleColonParts[0] ? doubleColonParts[0].split(':') : [];
    const right = doubleColonParts.length === 2 && doubleColonParts[1]
        ? doubleColonParts[1].split(':')
        : [];
    const missing = 8 - (left.length + right.length);
    if (doubleColonParts.length === 1 && missing !== 0) {
        return null;
    }
    if (doubleColonParts.length === 2 && missing < 1) {
        return null;
    }
    const groups = [...left, ...Array(missing).fill('0'), ...right];
    if (groups.length !== 8) {
        return null;
    }
    let result = 0n;
    for (const group of groups) {
        if (!HEXTET_RE.test(group)) {
            return null;
        }
        result = (result << 16n) | BigInt(parseInt(group, 16));
    }
    return result;
}
/**
 * Format an unsigned 32-bit integer as a dotted-quad IPv4 string.
 */
function formatIpv4(num) {
    return [
        (num >>> 24) & 255,
        (num >>> 16) & 255,
        (num >>> 8) & 255,
        num & 255
    ].join('.');
}
/**
 * Format an unsigned 128-bit BigInt as an RFC 5952 compressed IPv6 string.
 */
function formatIpv6(num) {
    const groups = [];
    for (let i = 7; i >= 0; i--) {
        groups.push(Number((num >> BigInt(i * 16)) & 0xffffn));
    }
    // Find longest run of >= 2 consecutive zeros (leftmost wins ties)
    let bestStart = -1;
    let bestLen = 0;
    let curStart = -1;
    let curLen = 0;
    for (let i = 0; i < 8; i++) {
        if (groups[i] === 0) {
            if (curStart === -1) {
                curStart = i;
            }
            curLen++;
            if (curLen > bestLen) {
                bestStart = curStart;
                bestLen = curLen;
            }
        }
        else {
            curStart = -1;
            curLen = 0;
        }
    }
    const hex = groups.map(g => g.toString(16));
    if (bestLen < 2) {
        return hex.join(':');
    }
    const left = hex.slice(0, bestStart).join(':');
    const right = hex.slice(bestStart + bestLen).join(':');
    return `${left}::${right}`;
}
/**
 * Convert an IPv4/IPv6 string, Number, or BigInt into a canonical sortable key.
 */
function toSortKey(data) {
    if (data === null || data === undefined || data === '') {
        return '';
    }
    if (typeof data === 'number' &&
        Number.isInteger(data) &&
        data >= 0 &&
        data <= MAX_IPV4) {
        return '4:' + data.toString(16).padStart(8, '0');
    }
    if (typeof data === 'bigint' && data >= 0n && data <= MAX_IPV6) {
        return '6:' + data.toString(16).padStart(32, '0');
    }
    if (typeof data === 'string') {
        const trimmed = data.trim();
        const v4 = parseIpv4(trimmed);
        if (v4 !== null) {
            return '4:' + v4.toString(16).padStart(8, '0');
        }
        const v6 = parseIpv6(trimmed);
        if (v6 !== null) {
            return '6:' + v6.toString(16).padStart(32, '0');
        }
    }
    return '';
}
function isIpString(data) {
    if (typeof data !== 'string') {
        return false;
    }
    const trimmed = data.trim();
    return parseIpv4(trimmed) !== null || parseIpv6(trimmed) !== null;
}
// Register the 'ip-address' data type
DataTable.type('ip-address', {
    detect: {
        oneOf: (data) => isIpString(data),
        allOf: (data) => data === '' ||
            data === null ||
            data === undefined ||
            isIpString(data)
    },
    order: {
        pre: (data) => toSortKey(data)
    },
    className: 'dt-type-ip'
});
/**
 * Renderer for numeric IPv4 (Number) and IPv6 (BigInt) values.
 */
function render() {
    return function (data, type) {
        if (data === null || data === undefined || data === '') {
            return '';
        }
        // Keep canonical sort key for ordering
        if (type === 'sort' || type === 'type') {
            return toSortKey(data);
        }
        if (typeof data === 'number' &&
            Number.isInteger(data) &&
            data >= 0 &&
            data <= MAX_IPV4) {
            return formatIpv4(data);
        }
        if (typeof data === 'bigint' && data >= 0n && data <= MAX_IPV6) {
            return formatIpv6(data);
        }
        return DataTable.util.escapeHtml(data);
    };
}
// Attach to DataTable.render for standard usage
DataTable.render.ipAddress = render;


return DataTable;
}));
