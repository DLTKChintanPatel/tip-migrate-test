import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ProcessCodeListRequestDTO extends BaseRequestDTO {
    processCode?: string;
    processDesc?: string;
    appliesToAm?: string;
    appliesToCa?: string;
    appliesToIp?: string;
    appliesToNcCreate?: string;
    appliesToNcIdent?: string;
    appliesToSr?: string;
    customerApproval?: boolean;
    processCategory?: string;
    processIntS?: string;
    processIntSRev?: string;
    processSRev?: string;
    processSpec?: string;
    specialProcess?: string;
}