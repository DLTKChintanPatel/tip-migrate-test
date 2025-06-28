import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtPmHistoryReportRequestDTO extends BaseRequestDTO {
    maintenanceDateFrom?: Date;
    maintenanceDateTo?: Date;
    assetNumber?: string;
    description?: string;
    categoryCode?: string;
    stockRoomLocation?: string;
    assetStatusCode?: string;
    workCenter?: string;
    locationCode?: string;
    assetType?: string;
    stockRoom?: string;
    groupBy?: string;
    pmTypes?: string[];
    showSqlQuery?: boolean;
    isReportTypePDF?: boolean;
}