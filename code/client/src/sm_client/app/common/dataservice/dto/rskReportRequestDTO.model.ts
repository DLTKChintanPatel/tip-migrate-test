import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskReportRequestDTO extends BaseRequestDTO {
    rsksn?: number;
    rsksnList?: number[];
    reportType?: string;
    reportBusinessUnit?: string;
    reportOption?: string;
    printRelatedAttachments?: boolean;
    headerImage?: boolean;
    includeTaskPlanning?: boolean;
}