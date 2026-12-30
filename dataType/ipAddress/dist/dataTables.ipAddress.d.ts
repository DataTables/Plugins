/*! © SpryMedia Ltd - datatables.net/license */
declare module 'datatables.net' {
    interface DataTablesStaticRender {
        ipAddress: () => ((data: unknown, type: string) => string);
    }
}
export {};
