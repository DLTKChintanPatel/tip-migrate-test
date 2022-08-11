import { BaseDTO } from '../dto/baseDTO.model';
import { GApprGroupsToLoginRel } from '../domain/gApprGroupsToLoginRel.model';
export interface ApprovalGroupResponseDTO extends BaseDTO {
    loginIdList?: GApprGroupsToLoginRel[];
    approvalGroup?: string;
}