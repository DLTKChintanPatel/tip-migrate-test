import { StgCommon } from '../domain/stgCommon.model';
export interface StgAsl extends StgCommon {
    supplierNumber?: string;
    siteCode?: string;
    partNumber?: string;
    commodityCode?: string;
    status?: string;
}