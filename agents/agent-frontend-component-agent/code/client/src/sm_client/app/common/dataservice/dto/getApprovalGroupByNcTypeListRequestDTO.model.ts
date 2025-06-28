import { BaseDTO } from '../dto/baseDTO.model';
import { NcApprovals } from '../domain/ncApprovals.model';
export interface GetApprovalGroupByNcTypeListRequestDTO extends BaseDTO {
    approvalGroupList?: NcApprovals[];
}