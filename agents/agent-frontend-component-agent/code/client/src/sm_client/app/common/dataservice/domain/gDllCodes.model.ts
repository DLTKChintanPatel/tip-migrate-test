import { DomainBase } from '../domain/domainBase.model';
export interface GDllCodes extends DomainBase {
    gdllCodesPk?: number;
    codetypeSn?: number;
    codeId?: string;
    codeDesc?: string;
    rstatus?: string;
    isDefault?: string;
    businessUnit?: string;
    loginid?: string;
    parentPk?: number;
}