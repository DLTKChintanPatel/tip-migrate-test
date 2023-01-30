import { BaseDTO } from './baseDTO.model';

export interface AssetInventoryDTO extends BaseDTO {
    updatedRecord?: string;
    toolNum?: string;
    toolNumRev?: number;
    gtStatusCode?: string;
    VNumber?: string;
    location?: string;
    invDate?: Date;
    invRefDoc?: string;
    invRefDocDate?: Date;
    invPostDate?: Date;
    testStationNum?: string;
    toolNumDesc?: string;
    locationCode?: string;
    businessUnit?: string;
    stockRoom?: string;
    gtype?: string;
    invLastAccounted?: string;
    toolNumStatus?: string;
    outEmployee?: string;
    vNumberInv?: string;
    siteCode?: string;
}