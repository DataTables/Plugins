/*! © SpryMedia Ltd - datatables.net/license */

/**
 * It can sometimes be useful to get a visual indication of where search terms
 * are in a result set, which is exactly that this library does! It uses
 * [Mark.js](https://markjs.io/) to highlight search terms, updating on each
 * draw as required. Column searches, including ColumnControl's search, are
 * highlighted in their column, and global search terms in child rows.
 *
 * To enable, make sure you load Mark.js on your page (as well as this plug-in)
 * and then add `mark: true` to your DataTables initialisation.
 *
 * @name        Mark.js
 * @summary     Search term highlighting using the Mark.js library
 * @author      Julian Kühnel, SpryMedia Ltd
 * @license     MIT
 * @requires    DataTables 3+
 *
 * @example
 *   new DataTable('#myTable', {
 *     mark: true
 *   });
 */

import DataTable, { Api, Context, Dom } from 'datatables.net';

declare module 'datatables.net' {
	interface Config {
		mark?: boolean;
	}

	interface Defaults {
		mark?: boolean;
	}
}

declare global {
	interface Window {
		Mark: any; // todo
	}
}

class MarkDataTables {
	private _dt;
	private options;
	private intervalThreshold: number;
	private intervalMs: number;
	private _mark: any;

	constructor(dt: Api, options: any) {
		if (!window.Mark) {
			throw new Error(
				'Mark.js is necessary for datatables.mark.js and must be ' +
					'accessible at window.Mark'
			);
		}

		this._dt = dt;
		this.options = typeof options === 'object' ? options : {};
		this.intervalThreshold = 49;
		this.intervalMs = 300;
		this._mark = new window.Mark(dt.table().body());
		this._listeners();
	}

	private _listeners() {
		let intvl: any = null;
		let ev =
			'draw.dt.dth ' +
			'column-visibility.dt.dth ' +
			'column-reorder.dt.dth ' +
			'responsive-display.dt.dth ' +
			'childRow.dt.dth';

		this._dt.on(ev, () => {
			const rows = this._dt
				.rows({
					filter: 'applied',
					page: 'current'
				})
				.nodes().length;

			if (rows > this.intervalThreshold) {
				clearTimeout(intvl);

				intvl = setTimeout(() => {
					this._performMark();
				}, this.intervalMs);
			}
			else {
				this._performMark();
			}
		});

		this._dt.on('destroy', () => {
			this._dt.off(ev);
		});

		this._performMark();
	}

	/**
	 * The search terms for a column: its column().search() plus any fixed
	 * searches applied to it (e.g. ColumnControl's search, which uses the
	 * `dtcc` fixed search). Fixed searches given as functions can't be
	 * highlighted, so they are skipped.
	 */
	private _columnTerms(colIndex: number): Array<string | RegExp> {
		const column = this._dt.column(colIndex);
		const terms: Array<string | RegExp> = [];
		const search = column.search();

		if (search) {
			terms.push(search);
		}

		const names: string[] = column.search.fixed().toArray();

		names.forEach(name => {
			const fixed = column.search.fixed(name);

			if (
				(typeof fixed === 'string' && fixed) ||
				fixed instanceof RegExp
			) {
				terms.push(fixed);
			}
		});

		return terms;
	}

	private _performMark() {
		const globalSearch = this._dt.search();

		// Remove any previous highlights
		this._mark.unmark({
			done: () => {
				// Don't want to highlight the "No data" message!
				if (! this._dt.rows({ search: 'applied' }).count()) {
					return;
				}

				// Global search highlighting
				if (globalSearch) {
					this._mark.mark(globalSearch, this.options);
				}

				// Column search highlighting
				this._dt
					.columns({
						search: 'applied',
						page: 'current'
					})
					.nodes()
					.each((nodes, colIndex) => {
						const terms = this._columnTerms(colIndex);

						if (terms.length) {
							const mark = new window.Mark(nodes);

							terms.forEach(term => {
								if (term instanceof RegExp) {
									mark.markRegExp(term, this.options);
								}
								else {
									mark.mark(term, this.options);
								}
							});
						}
					});
			}
		});
	}
}

Dom.s(document).on('init.dt.dth', (event, settings: Context) => {
	if (event.namespace !== 'dt') {
		return;
	}

	const dtInstance = new DataTable.Api(settings);
	let options: boolean | undefined = false;

	if (dtInstance.init().mark) {
		options = dtInstance.init().mark;
	}
	else if (DataTable.defaults.mark) {
		options = DataTable.defaults.mark;
	}

	if (!options) {
		return;
	}

	new MarkDataTables(dtInstance, options);
});
