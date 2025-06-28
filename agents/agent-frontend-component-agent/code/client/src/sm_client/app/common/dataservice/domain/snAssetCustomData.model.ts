import { DomainBase } from '../domain/domainBase.model';
export interface SnAssetCustomData extends DomainBase {
    snAssetCustomDataPk?: number;
    snCustomDataPk?: number;
    groupNo?: number;
    assetValue?: string;
    whoModified?: string;
    dateModified?: string;
}