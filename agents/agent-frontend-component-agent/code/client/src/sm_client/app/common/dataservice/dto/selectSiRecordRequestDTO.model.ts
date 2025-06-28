import { RequestDTO } from '../dto/requestDTO.model';
export interface SelectSiRecordRequestDTO extends RequestDTO {
    businessUnit?: string;
    poNumber?: string;
    releaseNum?: number;
    lineNumber?: number;
}