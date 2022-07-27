import { DomainBase } from '../domain/domainBase.model';
export interface GdProjectToLogin extends DomainBase {
    gdProjectToLoginPk?: number;
    project?: string;
    loginid?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}