import { DomainBase } from '../domain/domainBase.model';
export interface GLocationFactoryRel extends DomainBase {
    glocationFactoryRelPk?: number;
    locateCode?: string;
    factoryCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    whoModified?: string;
    dateModified?: string;
}