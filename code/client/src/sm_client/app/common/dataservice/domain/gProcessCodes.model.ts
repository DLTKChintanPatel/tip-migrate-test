import { DomainBase } from '../domain/domainBase.model';
export interface GProcessCodes extends DomainBase {
    gprocessCodesPk?: number;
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
    rstatus?: string;
    appliesToNcIdent?: string;
    appliesToNcCreate?: string;
    appliesToCa?: string;
    customerApproval?: string;
    specialProcess?: string;
    revisedBy?: string;
    dateRevised?: string;
}