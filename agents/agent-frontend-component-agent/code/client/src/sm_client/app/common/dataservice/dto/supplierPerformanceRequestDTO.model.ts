import { BaseRequestDTO } from './baseRequestDTO.model';
import {
    SUPPLIER_PERFORMANCE_BY_MONTH_TYPE,
    SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE
} from "../../../components/common/enums-angular";
export interface SupplierPerformanceRequestDTO extends BaseRequestDTO {
    ratingBySupplier?: boolean;
    ratingByPartNumber?: boolean;
    ratingByCommodityCode?: boolean;
    supplier?: string;
    partNumber?: string;
    commodityCode?: string;
    printGroup?: string;
    processType?: SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE;
    ratingMonth?: string;
    ratingYear?: string;
    ratingEndMonth?: string;
    ratingEndYear?: string;
    monthType?: SUPPLIER_PERFORMANCE_BY_MONTH_TYPE;
    siteCode?: string;
    srCategorySupplier?: string;
    srCategoryPartNumber?: string;
    srCategoryCommodity?: string;
    debugMode?: boolean;
    businessUnit?: string;
    agentType?: string;
    doNotCalculateRating?: boolean;
    logId?: number;
}