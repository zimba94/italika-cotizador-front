export interface CotizacionListado {
    id: number;
    fechaCotizacion: string;

    clienteId: number;
    clienteNombre: string;
    clienteTelefono: string;
    clienteCorreo: string;

    modeloId: number;
    modeloNombre: string;
    versionId: number;
    versionNombre: string;
    precioBase: number;

    precioSinIva: number;
    iva: number;
    gastosAdministrativos: number;
    costoAccesorios: number;
    costoSeguro: number;
    costoTotal: number;

    enganche: number;
    mesesFinanciamiento: number | null;
    tasaAnual: number | null;
}
