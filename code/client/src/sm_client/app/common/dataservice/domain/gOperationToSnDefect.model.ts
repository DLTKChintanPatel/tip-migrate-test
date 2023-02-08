import { DomainBase } from '../domain/domainBase.model';
export interface GOperationToSnDefect extends DomainBase {
    goperationToSnDefectPk?: number;
    operationCode?: string;
    defectCode?: string;
    businessUnit?: string;
    planNumber?: number;
    planRevision?: number;
    defLongDesc?: string;
    origBusinessUnit?: string;
}