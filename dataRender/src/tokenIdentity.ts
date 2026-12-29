/**
 * Show a cryptocurrency token's symbol and a shortened address.
 *
 * In a table of token swaps, each row shows what someone gives up
 * (from) and what they receive (to). On the Aptos blockchain, for
 * example, APT stands for Aptos Coin and USDC stands for USD Coin,
 * a stablecoin. Different tokens can use the same symbol. Two rows
 * that both say APT to USDC can refer to different assets.
 *
 * Use one blockchain network per table. Here the network is Aptos
 * and the address identifies a token on that blockchain. To match
 * tokens across tables, compare both the network and the full address.
 *
 * Select a label to see the full address and decimal precision. With
 * six decimals, for example, one token equals 1,000,000 base units.
 * Filtering, ordering and export use the full address, so searching
 * for 0cbead6d finds the row below even when the middle is hidden.
 *
 * Each cell takes an object with string properties symbol and address.
 * The optional decimals property is a non-negative integer. Missing
 * addresses are marked explicitly. Null cells stay empty.
 *
 * For more rows, use the data.items array from the Aptos example in
 * [Bitpont’s swap-pair guide](https://www.bitpont.com/help/ai-agents/browse-directional-swap-markets/).
 *
 * @name Token identity
 * @summary Distinguish cryptocurrency tokens that share a symbol
 * @requires DataTables 3+
 *
 * @example
 *   const pairs = [{
 *       from: { symbol: 'APT', address: '0xa', decimals: 8 },
 *       to: {
 *           symbol: 'USDC',
 *           address: '0xbae207659db88bea0cbead6da0ed00aac12edcdda169e591cd41c94180b46f3b',
 *           decimals: 6
 *       }
 *   }];
 *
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
