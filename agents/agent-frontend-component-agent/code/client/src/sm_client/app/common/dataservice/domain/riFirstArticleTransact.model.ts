import { DomainBase } from '../domain/domainBase.model';
export interface RiFirstArticleTransact extends DomainBase {
    riFirstArticleTransactPk?: number;
    riFirstArticleId?: number;
    revision?: number;
    businessUnit?: string;
    serialNum?: string;
    dateCode?: string;
    lotCode?: string;
    heatCode?: string;
    traceCode?: string;
    storedUid?: string;
    concatenatedUid?: string;
    qtySn?: number;
}