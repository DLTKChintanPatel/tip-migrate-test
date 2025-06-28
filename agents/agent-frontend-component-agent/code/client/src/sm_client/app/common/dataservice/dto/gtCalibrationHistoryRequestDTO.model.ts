import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtCalibrationHistoryRequestDTO extends BaseRequestDTO {
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    toolNum?: string;
    category?: string;
    location?: string;
    gtStatusCode?: string;
    workCenter?: string;
    locationCode?: string;
    gtype?: string;
    stockRoom?: string;
    groupBy?: string;
    showSql?: string;
    isReportTypePDF?: boolean;
}