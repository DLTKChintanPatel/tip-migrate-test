import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtReprintReceiptsRequestDTO extends BaseRequestDTO {
    toolNum?: string;
    loginId?: string;
    gtype?: string;
    transaction?: string;
    reportOption?: string;
    showSqlQuery?: boolean;
    isReportTypePDF?: boolean;
}