import { DomainBase } from '../domain/domainBase.model';
export interface SrNcScale extends DomainBase {
    srNcScalePk?: number;
    ncDisposition?: string;
    scaleFactor?: number;
    businessUnit?: string;
    srCategory?: string;
}