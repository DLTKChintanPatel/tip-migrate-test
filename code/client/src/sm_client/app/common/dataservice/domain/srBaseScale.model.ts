import { DomainBase } from '../domain/domainBase.model';
export interface SrBaseScale extends DomainBase {
    daysEarlyLate?: number;
    scaleFactor?: number;
    businessUnit?: string;
    srCategory?: string;
}