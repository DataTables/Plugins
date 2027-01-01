/*! © SpryMedia Ltd - datatables.net/license */

/**
 * @name DataType-LatLng
 * @summary Add file size detection, ordering and rendering in DataTables.
 * @copyright Copyright SpryMedia Ltd.
 * @license MIT
 * @requires DataTables 3+
 *
 * This data type plugin for DataTables adds support for latitude and longitude
 * type detection and ordering.
 *
 * Data will automatically be detected at latitude and longitude if it is in one
 * of the following forms:
 * 
 * * `"51.5072, -0.1276"`
 * * `[51.5072, -0.1276]`
 * * `{lat: 51.5072, lng: -0.1276}`.
 *
 * A `DataTable.render.latLng()` renderer is made available which can be used to
 * format lat / long data into a human readable string.
 * 
 * The function accepts arguments, both of which are optional:
 * 
 * 1. Display type: `-type string` - 'hemisphere' | 'decimal' | 'dms' (default
 *    'hemisphere')
 * 2. Link: `-type boolean` (default `false`). If true, a link will be created
 *    to OpenStreetMap for the coordinate given.
 * 
 * Furthermore, when a column is detected as having this type of data, it will
 * automatically be rendered using the `latLng` data formatter.
 *
 * @example
 * // Auto-detected string coordinates and auto-rendered
 * new DataTable('#locations-auto', {
 *  autoRender: true,
 *  data: [
 *      ['London', '51.5072, -0.1276'],
 *      ['Perth', '56.3950, -3.4308'],
 *      ['New York', '40.7128, -74.0060'],
 *      ['Sydney', '-33.8688, 151.2093']
 *  ],
 *  columns: [
 *      { title: 'City' },
 *      { title: 'Coordinates' }
 *  ]
 * });
 *
 * @example
 * // Rendered as DMS with an OpenStreetMap link (works with strings,
 * // [lat, lng], { lat, lng }, or GeoJSON)
 * new DataTable('#locations-dms', {
 *  data: [
 *      ['London', [51.5072, -0.1276]],
 *      ['Perth', { lat: 56.395, lng: -3.4308 }],
 *      ['New York', { type: 'Point', coordinates: [-74.006, 40.7128] }],
 *      ['Sydney', '-33.8688, 151.2093']
 *  ],
 *  columns: [
 *      { title: 'City' },
 *      { title: 'Coordinates', render: DataTable.render.latLng('dms', true) }
 *  ]
 * });
 */

import DataTable from 'datatables.net';

declare module 'datatables.net' {
	interface DataTablesStaticRender {
		latLng: (
			format?: LatLngFormat,
			link?: boolean
		) => (data: unknown, type: string) => string;
	}
}
type LatLngFormat = 'hemisphere' | 'decimal' | 'dms';

interface LatLng {
	lat: number;
	lng: number;
}

// Matches "51.5072, -0.1276" or "51.5072° N, 0.1276° W"
const LAT_LNG_RE =
	/^\s*(-?\d+(?:\.\d+)?)\s*°?\s*([NS])?\s*,\s*(-?\d+(?:\.\d+)?)\s*°?\s*([EW])?\s*$/i;

function isValidCoord(lat: number, lng: number): boolean {
	return (
		Number.isFinite(lat) &&
		Number.isFinite(lng) &&
		lat >= -90 &&
		lat <= 90 &&
		lng >= -180 &&
		lng <= 180
	);
}

/**
 * Parse a coordinate string, [lat, lng] tuple, { lat, lng/lon } object,
 * or GeoJSON Point into { lat, lng }, or null if invalid.
 */
function parseLatLng(data: unknown): LatLng | null {
	if (typeof data === 'string') {
		const match = LAT_LNG_RE.exec(data);

		if (!match) {
			return null;
		}

		let lat = parseFloat(match[1]);
		let lng = parseFloat(match[3]);

		if (match[2] && match[2].toUpperCase() === 'S') {
			lat = -Math.abs(lat);
		}
		if (match[4] && match[4].toUpperCase() === 'W') {
			lng = -Math.abs(lng);
		}

		return isValidCoord(lat, lng) ? { lat, lng } : null;
	}

	if (Array.isArray(data) && data.length === 2) {
		const [lat, lng] = data;

		if (
			typeof lat === 'number' &&
			typeof lng === 'number' &&
			isValidCoord(lat, lng)
		) {
			return { lat, lng };
		}
	}

	if (data && typeof data === 'object') {
		const obj = data as Record<string, unknown>;

		// GeoJSON Point: { type: 'Point', coordinates: [lng, lat] }
		if (
			obj.type === 'Point' &&
			Array.isArray(obj.coordinates) &&
			obj.coordinates.length >= 2 &&
			typeof obj.coordinates[0] === 'number' &&
			typeof obj.coordinates[1] === 'number'
		) {
			const [lng, lat] = obj.coordinates;
			return isValidCoord(lat, lng) ? { lat, lng } : null;
		}

		// Plain object: { lat, lng } or { lat, lon }
		const lat = obj.lat;
		const lng = obj.lng ?? obj.lon;

		if (
			typeof lat === 'number' &&
			typeof lng === 'number' &&
			isValidCoord(lat, lng)
		) {
			return { lat, lng };
		}
	}

	return null;
}

/**
 * To degrees, minutes, seconds.
 *
 * @param value Source value
 * @param pos Position
 * @param neg Negative flag
 * @returns Formatting string
 */
function toDms(value: number, pos: string, neg: string): string {
	const hemi = value >= 0 ? pos : neg;
	const abs = Math.abs(value);

	let deg = Math.floor(abs);
	const minFloat = (abs - deg) * 60;
	let min = Math.floor(minFloat);
	let sec = Math.round((minFloat - min) * 60);

	// Handle rounding rollover (e.g. 59.8" -> 60")
	if (sec === 60) {
		sec = 0;
		min++;
	}
	if (min === 60) {
		min = 0;
		deg++;
	}

	const mm = String(min).padStart(2, '0');
	const ss = String(sec).padStart(2, '0');

	return `${deg}°${mm}'${ss}"${hemi}`;
}

function formatLatLng(
	coord: LatLng,
	format: LatLngFormat = 'hemisphere',
	precision: number = 4
): string {
	if (format === 'dms') {
		return `${toDms(coord.lat, 'N', 'S')}, ${toDms(coord.lng, 'E', 'W')}`;
	}

	if (format === 'decimal') {
		return `${coord.lat.toFixed(precision)}, ${coord.lng.toFixed(
			precision
		)}`;
	}

	// Default: 'hemisphere' -> "51.5072° N, 0.1276° W"
	const latHemi = coord.lat >= 0 ? 'N' : 'S';
	const lngHemi = coord.lng >= 0 ? 'E' : 'W';

	return `${Math.abs(coord.lat).toFixed(precision)}° ${latHemi}, ${Math.abs(
		coord.lng
	).toFixed(precision)}° ${lngHemi}`;
}

function toSortKey(data: unknown): string {
	const coord = parseLatLng(data);

	if (!coord) {
		return '';
	}

	const latKey = (coord.lat + 90).toFixed(6).padStart(10, '0');
	const lngKey = (coord.lng + 180).toFixed(6).padStart(10, '0');

	return `${latKey}:${lngKey}`;
}

function isLatLng(data: unknown): boolean {
	return parseLatLng(data) !== null;
}

/**
 * Renderer for latitude/longitude coordinates.
 * @param format 'hemisphere' (default, e.g. "51.5072° N, 0.1276° W"),
 *               'decimal' (e.g. "51.5072, -0.1276"),
 *               or 'dms' (e.g. "51°30'26\"N, 0°07'39\"W")
 * @param link Wrap the rendered coordinate in an OpenStreetMap link (default: false)
 */
function render(format: LatLngFormat = 'hemisphere', link: boolean = false) {
	return function (data: unknown, type: string) {
		if (data === null || data === undefined || data === '') {
			return '';
		}

		if (type === 'sort' || type === 'type') {
			return toSortKey(data);
		}

		const coord = parseLatLng(data);

		if (!coord) {
			return DataTable.util.escapeHtml(data as string);
		}

		const text = formatLatLng(coord, format);

		if (link && type === 'display') {
			const url = `https://www.openstreetmap.org/?mlat=${coord.lat}&mlon=${coord.lng}#map=12/${coord.lat}/${coord.lng}`;
			return `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
		}

		return text;
	};
}

// Register the data type
DataTable.type('latLng', {
	autoRender: render(),
	detect: {
		oneOf: (data: unknown) => isLatLng(data),
		allOf: (data: unknown) =>
			data === '' || data === null || data === undefined || isLatLng(data)
	},
	order: {
		pre: (data: unknown) => toSortKey(data)
	},
	className: 'dt-type-latlng'
});

// Attach to DataTable.render for standard usage
DataTable.render.latLng = render;
