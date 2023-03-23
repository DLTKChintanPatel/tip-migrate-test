import { DomainBase } from '../domain/domainBase.model';
export interface NcProLog extends DomainBase {
    ncProLogPk?: number;
    ncProject?: string;
    loginid?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}