import { BaseInterface } from "./baseInterface.model";

export interface GCommCode extends BaseInterface {
    GCommCodePK?: number;
    commRefNum?: string;
    commDesc?: string;
    RStatus?: string;
    businessUnit?: string;
    opportunityCount?: string;
    hostLastImportDate?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    revisedBy?: string;
    dateRevised?: string;
}