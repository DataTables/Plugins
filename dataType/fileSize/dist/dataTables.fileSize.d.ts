/*! © SpryMedia Ltd - datatables.net/license */
declare module 'datatables.net' {
    interface DataTablesStaticRender {
        fileSize: (base?: 1024 | 1000, precision?: number) => (data: unknown, type: string) => string | number;
    }
}
export {};
