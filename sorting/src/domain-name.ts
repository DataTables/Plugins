/*! © ArabyHost - datatables.net/license */

/**
 * Sort a column of domain names the way DNS itself orders them: label by label,
 * starting from the right. A domain is followed by its own subdomains, and the
 * names under one extension stay together, where sorting by letters would
 * scatter `mail.example.com` and `www.example.com` across the table.
 *
 * This is the canonical order of RFC 4034, section 6.1. Upper case and a final
 * dot make no difference, an address inside a link is read from its text, and
 * international names can be in their own letters or in their `xn--` form.
 *
 *  @name Domain names
 *  @summary Sort domain names label by label from the right, so that subdomains follow their domain
 *  @author [ArabyHost](https://arabyhost.com)
 *
 *  @example
 *    new DataTable('#example', {
 *       columnDefs: [
 *         { type: 'domain-name', targets: 0 }
 *       ]
 *    });
 */

import DataTable from 'datatables.net';

DataTable.ext.type.order['domain-name-pre'] = function (data: any) {
	if (data === null || data === undefined) {
		return '';
	}

	return (
		DataTable.util
			.stripHtml(String(data))
			.trim()
			.toLowerCase()
			// The full stops of East Asian keyboards separate labels too
			.replace(/[\u3002\uff0e\uff61]/g, '.')
			.replace(/\.$/, '')
			.split('.')
			.reverse()
			// Lower than any character of a name, so that a domain comes
			// before its subdomains, and `example` before `example-shop`
			.join('\u0000')
	);
};
