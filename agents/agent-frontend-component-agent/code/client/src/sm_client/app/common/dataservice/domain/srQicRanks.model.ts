import { DomainBase } from '../domain/domainBase.model';
export interface SrQicRanks extends DomainBase {
    supplierNumber?: string;
    qicCode?: string;
    qicWeight?: number;
    rank?: number;
    businessUnit?: string;
    srCategory?: string;
    siteCode?: string;
    score?: number;
    attachmentGrp?: number;
    commentsMtsn?: number;
    revisedBy?: string;
    dateRevised?: string;
    revision?: number;
    commentText?: string;
    commentsRevised?: boolean;
}