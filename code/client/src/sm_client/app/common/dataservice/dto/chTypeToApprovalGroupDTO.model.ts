import { ChApprovals } from '../domain/chApprovals.model';
export interface ChTypeToApprovalGroupDTO extends ChApprovals {
    description?: string;
}