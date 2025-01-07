import { DomainBase } from '../domain/domainBase.model';
export interface AmCommCrit extends DomainBase {
    amCommCritPk?: number;
    critSn?: number;
    critCode?: string;
    critDesc?: string;
    critRev?: number;
    critDate?: string;
    critCodeOrder?: number;
    whoModified?: string;
    skillLevel?: string;
    instMtsn?: number;
    minScore?: number;
    maxScore?: number;
    weight?: number;
    passFailRequired?: string;
    rstatus?: string;
    attachmentGrp?: number;
    businessUnit?: string;
    attachmentGrpTemplate?: number;
    processCode?: string;
    commRefNum?: string;
    partGroup?: string;
}

export interface ExtendedAmCommCrit extends Omit<AmCommCrit, ""> {
    minimumDecimalPrecision?: number;
    instText?: string;
    reviewText?: string;
}