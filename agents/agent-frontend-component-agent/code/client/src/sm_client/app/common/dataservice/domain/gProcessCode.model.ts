import { BaseInterface } from "./baseInterface.model";

export interface GProcessCode extends BaseInterface {
    gProcessCodePk?: number;
    processCode?: string;
    processDesc?: string;
    processSpec?: string;
    processSRev?: string;
    processCategory?: string;
    processIntS?: string;
    processIntSRev?: string;
    appliesToIp?: string;
    appliesToSr?: string;
    appliesToAm?: string;
    businessUnit?: string;
    RStatus?: string;
    appliesToNcIdent?: string;
    appliesToNcCreate?: string;
    appliesToCa?: string;
    customerApproval?: string;
    specialProcess?: string;
    revisedBy?: string;
    dateRevised?: string;
}