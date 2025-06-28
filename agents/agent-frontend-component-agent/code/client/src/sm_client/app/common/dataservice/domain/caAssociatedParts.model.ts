import { DomainBase } from '../domain/domainBase.model';
export interface CaAssociatedParts extends DomainBase {
    caAssociatedPartsPk?: number;
    casn?: number;
    partNumber?: string;
    businessUnit?: string;
}