import { BaseDTO } from '../dto/baseDTO.model';
import { ApqRecord } from '../domain/apqRecord.model';
export interface ApqApprovalCommentsAttachResponseDTO extends BaseDTO {
    apqRecord?: ApqRecord;
}