import { DomainBase } from '../domain/domainBase.model';
export interface DmNotifications extends DomainBase {
    dmNotificationsPk?: number;
    dmsn?: number;
    approvalGroup?: string;
    businessUnit?: string;
    revision?: number;
    nextEscDate?: string;
    lastEscLoginid?: string;
    docReviewDate?: Date;
    docRev?: string;
    Status?: string;
    isVerified?: string;
    supplier?: string;
    supplierName?: string;
    siteCode?: string;
    customer?: string;
    customerName?: string;
}