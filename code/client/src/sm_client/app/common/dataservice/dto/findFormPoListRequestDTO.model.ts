import {BaseRequestDTO} from "./baseRequestDTO.model";
import { PaginatedGridQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";

export interface FindFormPoListRequestDTO extends BaseRequestDTO, PaginatedGridQueryType {
    poNumber?: string;
    releaseNumber?: number;
    poLineNumber?: number;
    partNumber?: string;
    supplier?: string;
    partGroup?: string;
    commodityCode?: string;
    routeCode?: string;
    siteCode?: string;
    businessUnit?: string;
    supplierSiteCodeMap?: { [key: string]: string[] };
    exportingData?: boolean;
}