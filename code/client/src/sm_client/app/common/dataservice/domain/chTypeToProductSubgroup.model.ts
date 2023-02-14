import { DomainBase } from '../domain/domainBase.model';
export interface ChTypeToProductSubgroup extends DomainBase {
    chTypeToProdSubgroupPk?: number;
    chType?: string;
    productSubgroup?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}