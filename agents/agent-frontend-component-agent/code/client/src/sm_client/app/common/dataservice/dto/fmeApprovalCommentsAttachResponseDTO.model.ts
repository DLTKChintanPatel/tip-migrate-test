import { BaseDTO } from '../dto/baseDTO.model';
import { FmeRecord } from '../domain/fmeRecord.model';
export interface FmeApprovalCommentsAttachResponseDTO extends BaseDTO {
    fmeRecord?: FmeRecord;
}