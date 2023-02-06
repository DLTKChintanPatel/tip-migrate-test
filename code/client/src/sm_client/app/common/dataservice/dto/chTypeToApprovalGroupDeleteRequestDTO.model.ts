import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChApprovals } from '../domain/chApprovals.model';
export interface ChTypeToApprovalGroupDeleteRequestDTO extends BaseRequestDTO {
    chTypeToApproval?: ChApprovals;
}