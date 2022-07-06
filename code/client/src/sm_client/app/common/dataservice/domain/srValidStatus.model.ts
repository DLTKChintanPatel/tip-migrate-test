import {BaseInterface} from "./baseInterface.model";

export class SrValidStatus implements BaseInterface {
    srValidStatusPk?: number;
    statusCode?: string;
    statusDesc?: string;
    interfaceType?: string;
    supplierStatus?: string;
    tipDefault?: string;
    revisedBy?: string;
    dateRevised?: Date;
    rstatus?: string;
    businessUnit?: string;
    appliesToSupplier?: string;
    appliesToPart?: string;
    appliesToCommodity?: string;
    pnAslStatus?: string;
    hostLastImportDate?: Date;
    hostMrpType?: string;
    hostOrganization?: string;
}