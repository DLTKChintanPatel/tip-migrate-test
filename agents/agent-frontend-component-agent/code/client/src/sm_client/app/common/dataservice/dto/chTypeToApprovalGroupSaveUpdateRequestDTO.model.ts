import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChApprovals } from '../domain/chApprovals.model';
export interface ChTypeToApprovalGroupSaveUpdateRequestDTO extends BaseRequestDTO {
    chTypeToApprovalGroupList?: ChApprovals[];
}