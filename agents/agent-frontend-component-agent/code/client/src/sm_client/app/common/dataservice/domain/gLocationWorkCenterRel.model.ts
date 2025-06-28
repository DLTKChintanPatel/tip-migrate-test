import { DomainBase } from '../domain/domainBase.model';
export interface GLocationWorkCenterRel extends DomainBase {
    glocationWorkCenterRelPk?: number;
    locateCode?: string;
    workCenter?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    whoModified?: string;
    dateModified?: string;
}