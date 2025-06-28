import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqReportRequestDTO extends BaseRequestDTO {
    apqsn?: number;
    apqsnList?: number[];
    reportType?: string;
    reportOption?: string;
    printRelatedAttachments?: boolean;
    headerImage?: boolean;
    includeTaskPlanning?: boolean;
    reportBusinessUnit?: string;
}