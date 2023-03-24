import { RequestDTO } from '../dto/requestDTO.model';
export interface RIBlankCritInsertRequestDTO extends RequestDTO {
    businessUnit?: string;
    risn?: number;
    addAfter?: number;
    blankCritDesc?: string;
    blankInstText?: string;
    instAttachmentGrp?: number;
    inspOrigin?: string;
}