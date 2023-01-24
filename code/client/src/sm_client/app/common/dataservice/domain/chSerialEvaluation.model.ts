import { DomainBase } from '../domain/domainBase.model';
export interface ChSerialEvaluation extends DomainBase {
    chSerialEvaluationPk?: number;
    chsn?: number;
    sn?: string;
    chLetter?: string;
    businessUnit?: string;
    ncsn?: number;
    storedUid?: string;
    rawUid?: string;
    concatenatedUid?: string;
    ncStatus?: string;
}