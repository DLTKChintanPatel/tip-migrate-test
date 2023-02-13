import { DomainBase } from '../domain/domainBase.model';
export interface ChTypeToProductGroup extends DomainBase {
    chTypeToProductGroupPk?: number;
    chType?: string;
    productGroup?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}