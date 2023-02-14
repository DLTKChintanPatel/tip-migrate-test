import { DomainBase } from '../domain/domainBase.model';
export interface DmReleased extends DomainBase {
    dmReleasedPk?: number;
    dmsn?: number;
    docRev?: string;
    dmrsn?: number;
    filename?: string;
    dateReleased?: Date;
    docSuperseded?: string;
    revSupersedesPreRev?: string;
    businessUnit?: string;
    factoryCode?: string;
    location?: string;
    dmReferenceDoc?: string;
    documentRevision?: string;
    docRevIndex?: string;
    documentIdentifier?: string;
    ncsn?: number;
    documentStoredAs?: string;
}