import { BaseDTO } from '../dto/baseDTO.model';
import { CmRecord } from '../domain/cmRecord.model';
export interface CmApprovalCommentsAttachResponseDTO extends BaseDTO {
    cmRecord?: CmRecord;
}