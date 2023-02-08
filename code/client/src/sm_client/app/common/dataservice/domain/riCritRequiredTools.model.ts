import { DomainBase } from '../domain/domainBase.model';
export interface RiCritRequiredTools extends DomainBase {
    riCritReqToolsPk?: number;
    critSn?: number;
    critCode?: string;
    critRev?: number;
    businessUnit?: string;
    assetName?: string;
    assetType?: string;
}