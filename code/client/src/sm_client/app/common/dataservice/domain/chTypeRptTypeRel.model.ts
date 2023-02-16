import { DomainBase } from '../domain/domainBase.model';
export interface ChTypeRptTypeRel extends DomainBase {
    chTypeRptTypeRelPk?: number;
    chType?: string;
    chRptType?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}