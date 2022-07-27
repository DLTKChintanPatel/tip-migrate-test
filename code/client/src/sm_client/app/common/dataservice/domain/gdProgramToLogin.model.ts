import { DomainBase } from '../domain/domainBase.model';
export interface GdProgramToLogin extends DomainBase {
    gdProgramToLoginPk?: number;
    programCode?: string;
    loginid?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}