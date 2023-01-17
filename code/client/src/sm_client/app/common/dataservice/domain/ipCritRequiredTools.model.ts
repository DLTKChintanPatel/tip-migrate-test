import { DomainBase } from '../domain/domainBase.model';
export interface IpCritRequiredTools extends DomainBase {
    ipCritReqToolsPk?: number;
    critSn?: number;
    critCode?: string;
    critRev?: number;
    businessUnit?: string;
    assetName?: string;
    assetType?: string;
}