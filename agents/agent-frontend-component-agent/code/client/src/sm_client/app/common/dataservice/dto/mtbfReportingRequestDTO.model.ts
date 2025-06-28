import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface MtbfReportingRequestDTO extends BaseRequestDTO {
    dateEvaluateFrom?: string;
    dateEvaluateTo?: string;
    eventType?: string;
    segmentName?: string;
    segmentType?: string;
    partNumber?: string;
    serialNumber?: string;
    modelNumber?: string;
    partCriticalityCode?: string;
    commRefNum?: string;
    productGroup?: string;
    programCode?: string;
    reportType?: string;
    dataSource?: string;
    orderBy?: string;
}