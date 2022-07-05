import { BaseInterface } from "./baseInterface.model";

export interface GClauseCode extends BaseInterface {
    gClauseCodePk?: number;
    clauseCode?: string;
    clauseDesc?: string;
    rStatus?: string;
    rstatus?: string;  // used in RSK Clause
    businessUnit?: string;
    clauseMtsn?: number;
    attachmentGrp?: number;
    hostLastImportDate?: string;
    hostMrpTyp?: string;
    hostOrganization?: string;
    dateRevised?: string;
    revisedBy?: string;
}