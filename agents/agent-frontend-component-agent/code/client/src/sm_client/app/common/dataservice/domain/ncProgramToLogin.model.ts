import { DomainBase } from '../domain/domainBase.model';
export interface NcProgramToLogin extends DomainBase {
    ncProgramToLoginPk?: number;
    programCode?: string;
    loginid?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}