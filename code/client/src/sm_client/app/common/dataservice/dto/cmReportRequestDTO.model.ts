import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmReportRequestDTO extends BaseRequestDTO {
    cmsn?: number;
    cmsnList?: number[];
    reportType?: string;
    reportOption?: string;
    printRelatedAttachments?: boolean;
    headerImage?: boolean;
}