import { DomainBase } from '../domain/domainBase.model';
export interface GPnToOperation extends DomainBase {
    gpnToOperationPk?: number;
    partNumber?: string;
    operationCode?: string;
    opportunityCount?: number;
    loginid?: string;
    dateModified?: string;
    groupSize?: number;
    lastCalcDate?: string;
    emailTo?: string;
    cpv?: number;
    calcFrequency?: number;
    processCode?: string;
    processDefault?: string;
    applyToDpm?: string;
    businessUnit?: string;
    revision?: number;
    isNew?: boolean;
    isModified?: boolean;
}