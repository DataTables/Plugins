/*! © SpryMedia Ltd - datatables.net/license */
declare module 'datatables.net' {
    interface DataTablesStaticRender {
        latLng: (format?: LatLngFormat, link?: boolean) => (data: unknown, type: string) => string;
    }
}
type LatLngFormat = 'hemisphere' | 'decimal' | 'dms';
export {};
