import { RequestDTO } from '../dto/requestDTO.model';
export interface AuditResultAddRequestDTO extends RequestDTO {
    amsn?: number;
    blankCritDesc?: string;
    blankInstMtsn?: number;
    blankInstructions?: string;
    critSn?: number;
    critCode?: string;
    critCodeOrder?: number;
    critGroupOrder?: number;
    critRev?: number;
    critType?: string;
    passFailCode?: string;
    score?: number;
    operationStatus?: string;
    caRequired?: string;
    caNumber?: string;
    instAttachmentGrp?: number;
    resultAttachmentGrp?: number;
    businessUnit?: string;
    origBusinessUnit?: string;
    amCommCritPk?: number;
}