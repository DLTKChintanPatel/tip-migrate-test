import { BaseDTO } from '../dto/baseDTO.model';
import { ChApprovalGroupListResponseDTO } from '../dto/chApprovalGroupListResponseDTO.model';
export interface ChApprovalGroupListResp extends BaseDTO {
    approvalGroupList?: ChApprovalGroupListResponseDTO[];
}