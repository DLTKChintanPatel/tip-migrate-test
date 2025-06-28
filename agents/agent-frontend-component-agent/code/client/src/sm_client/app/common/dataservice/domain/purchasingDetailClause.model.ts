import { DomainBase } from '../domain/domainBase.model';
export interface PurchasingDetailClause extends DomainBase {
    businessUnit?: string;
    clauseCode?: string;
    origBusinessUnit?: string;
    clauseDesc?: string;
    clauseMtsn?: number;
    attachmentGrp?: number;
    riPoLineItemClausePk?: number;
    shipmentNumber?: number;
    releaseNumber?: number;
    poLine?: number;
}