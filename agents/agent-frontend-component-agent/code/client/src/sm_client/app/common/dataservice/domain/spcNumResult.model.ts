import { DomainBase } from '../domain/domainBase.model';
export interface SpcNumResult extends DomainBase {
    spcNumResultPk?: number;
    sessionSn?: number;
    critSn?: number;
    measure?: number;
    dateModified?: string;
    resultCounter?: number;
    businessUnit?: string;
}