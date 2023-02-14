import { DomainBase } from '../domain/domainBase.model';
export interface ChTypeCaTypeRel extends DomainBase {
    chTypeCaTypeRelPk?: number;
    chType?: string;
    caType?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}