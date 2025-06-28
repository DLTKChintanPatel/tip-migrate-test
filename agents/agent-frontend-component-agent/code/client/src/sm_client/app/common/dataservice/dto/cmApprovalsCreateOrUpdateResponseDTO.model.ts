import { BaseDTO } from '../dto/baseDTO.model';
import { CmAppr } from '../domain/cmAppr.model';
import { CmRecord } from '../domain/cmRecord.model';
export interface CmApprovalsCreateOrUpdateResponseDTO extends BaseDTO {
    cmApprList?: CmAppr[];
    cmRecord?: CmRecord;
}