import { DomainBase } from '../domain/domainBase.model';
export interface DmChildDocs extends DomainBase {
    dmChildDocsPk?: number;
    dmsn?: number;
    childDmsn?: number;
    docRev?: string;
    childDocRev?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    reasonModified?: string;
    childUseGroup?: number;
    ownedByParent?: string;
}