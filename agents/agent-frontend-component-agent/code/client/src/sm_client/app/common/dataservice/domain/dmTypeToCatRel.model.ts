import { DomainBase } from '../domain/domainBase.model';
export interface DmTypeToCatRel extends DomainBase {
    dmTypeToCatRelPk?: number;
    dmTypeCode?: string;
    dmCategory?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}