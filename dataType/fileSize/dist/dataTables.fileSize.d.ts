/*! © SpryMedia Ltd - datatables.net/license */
declare module 'datatables.net' {
    interface DataTablesStaticRender {
        fileSize: (base?: 1024 | 1000, precision?: number) => (data: unknown, type: string) => string | number;
    }
}
/**
 * File size display renderer for DataTables.
 *
 * @param base 1024 (default, IEC: KiB/MiB/GiB) or 1000 (SI: KB/MB/GB)
 * @param precision Maximum decimal places for scaled units (default: 1)
 */
export declare function render(base?: 1024 | 1000, precision?: number): (data: unknown, type: string) => string | number;
