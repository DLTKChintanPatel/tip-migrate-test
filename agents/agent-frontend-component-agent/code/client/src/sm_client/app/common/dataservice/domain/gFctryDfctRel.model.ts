import { DomainBase } from '../domain/domainBase.model';
export interface GFctryDfctRel extends DomainBase {
    gfctryDfctRelPk?: number;
    factoryCode?: string;
    defectCode?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}