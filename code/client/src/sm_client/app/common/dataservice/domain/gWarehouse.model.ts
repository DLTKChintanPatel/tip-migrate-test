import { BaseInterface } from "./baseInterface.model";

export interface GWarehouse extends BaseInterface {
    GWarehousePk?: number;
    warehouse?: string;
    location?: string;
    country?: string;
    reqBaanAutomation?: string;
    businessUnit?: string;
    locationAccept?: string;
    locationReject?: string;
    locationMrb?: string;
    reasonCdScrap?: string;
    reasonCdReject?: string;
    autoCompleteReceiver?: string;
    reasonCdDestroy?: string;
    costpointPrepend?: string;
    costpointLeftpadRisn?: string;
    RStatus?: string;
    locationScrap?: string;
    locationDit?: string;
    locationAcceptBin?: string;
    locationRejectBin?: string;
    locationMrbBin?: string;
    locationScrapBin?: string;
    locationDitBin?: string;
    defaultItemType?: string;
}