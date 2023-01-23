import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtInactiveToolsRequestDTO extends BaseRequestDTO {
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    gtype?: string;
    stockRoom?: string;
    activeStatus?: string;
    showQuery?: boolean;
    isReportTypePDF?: boolean;
}