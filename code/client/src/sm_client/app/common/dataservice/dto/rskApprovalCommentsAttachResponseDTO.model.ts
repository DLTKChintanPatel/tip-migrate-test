import { BaseDTO } from '../dto/baseDTO.model';
import { RskRecord } from '../domain/rskRecord.model';
export interface RskApprovalCommentsAttachResponseDTO extends BaseDTO {
    rskRecord?: RskRecord;
}