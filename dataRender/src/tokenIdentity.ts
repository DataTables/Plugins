/**
 * Show a token symbol and a short address in a table for one network.
 * Select the label to see the complete address and decimal precision.
 * Filtering, ordering and export use the complete address.
 *
 * For an example, use the data.items array returned by the request in
 * [Bitpont’s swap-pair guide](https://www.bitpont.com/help/ai-agents/browse-directional-swap-markets/).
 * Its Aptos directory includes separate addresses with the same symbol.
 * Use the full address and network for matching. Use the short label only
 * for display.
 *
 * Pass a cell object with string properties symbol and address. The
 * optional decimals property is a non-negative integer. Missing addresses
 * are marked explicitly. Null cells stay empty.
 *
 * @name Token identity
 * @summary Distinguish tokens with the same symbol by their network address
 * @requires DataTables 3+
 *
 * @example
 *   // Each pair contains two objects with symbol, address and decimals.
 *   new DataTable('#pairs', {
 *       data: pairs,
 *       columns: [
 *           { data: 'from', render: DataTable.render.tokenIdentity() },
 *           { data: 'to', render: DataTable.render.tokenIdentity() }
 *       ]
 *   });
 */
import DataTable from 'datatables.net';

declare module 'datatables.net' {
    interface DataTablesStaticRender {
        /** Render a token label with an expandable address in a single-network table. */
        tokenIdentity(): (value: unknown, type?: string) => string | HTMLElement;
    }
}

DataTable.render.tokenIdentity = function () {
    return function (value: unknown, type?: string) {
        if (value == null || typeof value !== 'object') {
            return '';
        }

        const token = value as { symbol?: unknown; address?: unknown; decimals?: unknown };
        const symbol = typeof token.symbol === 'string' ? token.symbol.trim() : '';
        const address = typeof token.address === 'string' ? token.address.trim() : '';
        const label = symbol || 'Unknown symbol';

        if (type !== 'display') {
            return label + ' ' + (address || '[missing address]');
        }

        const heading = document.createElement('bdi');
        heading.textContent = label;
        if (!address) {
            heading.append(' [missing address]');
            return heading;
        }

        const details = document.createElement('details');
        const summary = document.createElement('summary');
        const short = document.createElement('bdi');
        short.textContent = address.length > 16
            ? address.slice(0, 7) + '…' + address.slice(-6)
            : address;
        summary.append(heading, ' ', short);

        const full = document.createElement('code');
        full.dir = 'ltr';
        full.textContent = address;
        details.append(summary, full);

        const decimals = token.decimals;
        if (typeof decimals === 'number' && Number.isSafeInteger(decimals) && decimals >= 0) {
            details.append(' (' + decimals + ' decimals)');
        }

        return details;
    };
};
