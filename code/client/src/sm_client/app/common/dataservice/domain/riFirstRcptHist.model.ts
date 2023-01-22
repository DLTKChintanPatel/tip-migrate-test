import { DomainBase } from '../domain/domainBase.model';
export interface RiFirstRcptHist extends DomainBase {
    riFirstRcptHistPk?: number;
    partNumber?: string;
    partRevision?: string;
    supplier?: string;
    manufacturer?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    useAsFirstRcpt?: string;
    firstDate?: Date;
    forceFOnNextR?: string;
    siteCode?: string;
}