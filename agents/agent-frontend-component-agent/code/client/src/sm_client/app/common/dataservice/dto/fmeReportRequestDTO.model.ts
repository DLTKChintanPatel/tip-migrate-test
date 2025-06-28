import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeReportRequestDTO extends BaseRequestDTO {
    fmesn?: number;
    fmesnList?: number[];
    reportType?: string;
    reportBusinessUnit?: string;
    reportOption?: string;
    printRelatedAttachments?: boolean;
    headerImage?: boolean;
    includeTaskPlanning?: boolean;
}