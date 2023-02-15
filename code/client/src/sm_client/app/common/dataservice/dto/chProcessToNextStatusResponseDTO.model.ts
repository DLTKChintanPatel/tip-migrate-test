import { BaseDTO } from '../dto/baseDTO.model';
import { ChIdentification } from '../domain/chIdentification.model';
import { ChApprovals } from '../domain/chApprovals.model';
export interface ChProcessToNextStatusResponseDTO extends BaseDTO {
    chRecord?: ChIdentification;
    isCreateApprovalGroup?: boolean;
    approvalGroups?: ChApprovals[];
    openLinkedItems?: number[];
}