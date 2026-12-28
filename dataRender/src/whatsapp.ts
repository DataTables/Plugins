/*! © ArabyBot - datatables.net/license */

/**
 * Show a column of phone numbers as links that open a WhatsApp chat with each
 * number. The numbers can be written in any of the usual ways, with spaces,
 * dashes, brackets, `+` or `00`, and with Arabic or Persian digits. They are
 * displayed exactly as they are in your data.
 *
 * Ordering uses the full international number. Searching finds a number as it
 * is written, by its digits alone, and, for the numbers of `countryCode`, both
 * with that code and without it: `0501234567` and `966501234567` find the same
 * row, whichever of the two is in your data.
 *
 * It accepts two optional parameters:
 *
 * 1. `countryCode` - type string - the country calling code, such as `'20'`,
 *    for numbers that are written without one. Without this parameter such
 *    numbers stay plain text.
 * 2. `message` - type string, or a function that is given the row's data and
 *    returns a string - text to put into the message box. The user can change
 *    it, and nothing is sent until they press send.
 *
 *  @name WhatsApp
 *  @summary Display phone numbers as links that open a WhatsApp chat
 *  @author [ArabyBot](https://arabybot.com)
 *  @requires DataTables 3+
 *  @license MIT
 *
 *  @example
 *    // Numbers that are written with their country code
 *    new DataTable('#myTable', {
 *      columnDefs: [{
 *        targets: 2,
 *        render: DataTable.render.whatsapp()
 *      }]
 *    });
 *
 *  @example
 *    // Egyptian numbers such as 0100 123 4567, with a message about the order
 *    new DataTable('#orders', {
 *      columns: [
 *        { data: 'id' },
 *        { data: 'name' },
 *        {
 *          data: 'phone',
 *          render: DataTable.render.whatsapp('20', row => `Your order ${row.id} is ready.`)
 *        }
 *      ]
 *    });
 */

import DataTable from 'datatables.net';

declare module 'datatables.net' {
	interface DataTablesStaticRender {
		/** Display phone numbers as links that open a WhatsApp chat */
		whatsapp(
			countryCode?: string,
			message?: string | ((row: any) => string)
		): any;
	}
}

/** Digits of the full international number, or an empty string if it is not known */
function international(phone: string, countryCode: string): string {
	const digits = phone
		.replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660))
		.replace(/[\u06f0-\u06f9]/g, d => String(d.charCodeAt(0) - 0x6f0))
		.replace(/\(0\)/g, '')
		.replace(/[^\d+]/g, '');
	let number = '';

	if (/^\+/.test(digits)) {
		number = digits.slice(1);
	}
	else if (/^00/.test(digits)) {
		number = digits.slice(2);
	}
	else if (countryCode && digits) {
		// The first 0 is dropped after a country code, except in Italy
		number =
			countryCode +
			(countryCode === '39' ? digits : digits.replace(/^0/, ''));
	}

	return /^[1-9]\d{6,14}$/.test(number) ? number : '';
}

DataTable.render.whatsapp = function (
	countryCode: string = '',
	message: string | ((row: any) => string) = ''
) {
	const code = String(countryCode).replace(/\D/g, '').replace(/^00/, '');

	return function (data: any, type: string, row: any) {
		if (data === null || data === undefined || data === '') {
			return data;
		}

		const written = String(data);
		const number = international(written, code);

		if (type === 'sort' || type === 'type') {
			return number || written;
		}

		if (type === 'filter') {
			const local =
				code && number.indexOf(code) === 0
					? '0' + number.slice(code.length)
					: '';

			return [written, written.replace(/\D/g, ''), number, local].join(' ');
		}

		if (type !== 'display') {
			return data;
		}

		const label = DataTable.util.escapeHtml(written);

		if (!number) {
			return label;
		}

		const text = typeof message === 'function' ? message(row) : message;
		const query = text ? '?text=' + encodeURIComponent(text) : '';

		// dir keeps the groups of the number in order in a right-to-left table
		return `<a href="https://wa.me/${number}${query}" target="_blank" rel="noopener" dir="ltr">${label}</a>`;
	};
};
