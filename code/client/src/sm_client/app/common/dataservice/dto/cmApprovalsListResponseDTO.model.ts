import { BaseDTO } from '../dto/baseDTO.model';
import { CmAppr } from '../domain/cmAppr.model';
export interface CmApprovalsListResponseDTO extends BaseDTO {
    cmApprList?: CmAppr[];
}