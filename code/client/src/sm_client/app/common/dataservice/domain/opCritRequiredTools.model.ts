import { DomainBase } from '../domain/domainBase.model';
export interface OpCritRequiredTools extends DomainBase {
    opCritReqToolsPk?: number;
    operationCode?: string;
    revision?: number;
    businessUnit?: string;
    assetName?: string;
    assetType?: string;
    saveItem?: boolean;
}