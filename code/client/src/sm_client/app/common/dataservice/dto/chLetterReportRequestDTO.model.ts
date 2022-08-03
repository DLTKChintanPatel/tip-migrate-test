import { RequestDTO } from '../dto/requestDTO.model';
export interface ChLetterReportRequestDTO extends RequestDTO {
    chnumber?: string;
    businessUnit?: string;
    letterType?: string;
    letterBusinessUnit?: string;
    includeGraphic?: boolean;
    requestedBy?: string;
    showName?: boolean;
}