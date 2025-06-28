import { DomainBase } from '../domain/domainBase.model';
export interface SrQicWeights extends DomainBase {
    qicCode?: string;
    qicWeight?: number;
    businessUnit?: string;
    srCategory?: string;
}