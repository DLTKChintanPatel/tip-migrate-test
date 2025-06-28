import { DomainBase } from '../domain/domainBase.model';
export interface GLocToBinLocRel extends DomainBase {
    glocToBinLocRelPk?: number;
    locateCode?: string;
    binLocationCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}