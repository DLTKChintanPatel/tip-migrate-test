import { DomainBase } from '../domain/domainBase.model';
export interface AmTypeCaTypeRel extends DomainBase {
    amTypeCaTypeRelPk?: number;
    amType?: string;
    caType?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}