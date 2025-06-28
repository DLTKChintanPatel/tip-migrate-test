import { NcApprovals } from '../domain/ncApprovals.model';
export interface CreateOrUpdateNcApprovalGroupRequestDTO {
    ncApprovalsList?: NcApprovals[];
    businessUnit?: string;
    typeCode?: string;
}