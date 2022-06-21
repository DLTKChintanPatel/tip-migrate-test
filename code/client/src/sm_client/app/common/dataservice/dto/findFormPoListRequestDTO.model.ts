import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormPoListRequestDTO extends BaseRequestDTO {
    poNumber?: string;
    releaseNumber?: number;
    poLineNumber?: number;
    partNumber?: string;
    supplier?: string;
    partGroup?: string;
    commodityCode?: string;
    routeCode?: string;
    siteCode?: string;
}