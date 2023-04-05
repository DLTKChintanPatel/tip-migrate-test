import { DomainBase } from '../domain/domainBase.model';
export interface GtCalResult extends DomainBase {
    gtCalResultPk?: number;
    gtsn?: number;
    critSn?: number;
    critRev?: number;
    passFail?: string;
    beforeCal?: string;
    afterCal?: string;
    loginId?: string;
    skillLevel?: string;
    operationStatus?: string;
    calResultMtsn?: number;
    revisionDate?: string;
    critType?: string;
    critCodeOrder?: number;
    critGroupOrder?: number;
    businessUnit?: string;
    revision?: number;
    isTextRevised?: string;
    critCode?: string;
    insertedCriteriaSn?: number;
    resultAttachmentGrp?: number;
    instAttachmentGrp?: number;
    critDesc?: string;
    blankInstMtsn?: number;
    resultText?: string;
    instructionText?: string;
}