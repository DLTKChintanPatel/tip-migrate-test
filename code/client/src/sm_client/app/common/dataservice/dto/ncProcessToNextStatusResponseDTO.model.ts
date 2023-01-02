import { BaseDTO } from '../dto/baseDTO.model';
import { Nonconform } from '../domain/nonconform.model';
import { NcApprovals } from '../domain/ncApprovals.model';
export interface NcProcessToNextStatusResponseDTO extends BaseDTO {
    ncRecord?: Nonconform;
    isCreateApprovalGroup?: boolean;
    approvalGroups?: NcApprovals[];
}