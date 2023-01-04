import { DomainBase } from '../domain/domainBase.model';
export interface CaLinkedDocuments extends DomainBase {
    caLinkedDocumentsPk?: number;
    casn?: number;
    modLinkFrom?: string;
    modLinkSn?: number;
    modLinkNum?: string;
    ismaster?: string;
    businessUnit?: string;
}