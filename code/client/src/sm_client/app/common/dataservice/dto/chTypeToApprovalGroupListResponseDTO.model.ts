import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeToApprovalGroupDTO } from '../dto/chTypeToApprovalGroupDTO.model';
export interface ChTypeToApprovalGroupListResponseDTO extends BaseDTO {
    chTypeToApprovalGroupList?: ChTypeToApprovalGroupDTO[];
}