import { DomainBase } from '../domain/domainBase.model';
export interface GUiAssetSpecData extends DomainBase {
    guiAssetSepecDataPk?: number;
    guiCustomRecordsPk?: number;
    GUiElementsId?: number;
    screenName?: string;
    rowId?: number;
    groupNo?: number;
    assetValue?: string;
    groupName?: string;
    isRequired?: string;
    whoModified?: string;
    dateModified?: string;
}