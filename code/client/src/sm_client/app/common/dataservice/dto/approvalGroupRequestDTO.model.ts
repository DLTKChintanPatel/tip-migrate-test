import { NcBaseDTO } from '../dto/ncBaseDTO.model';
export interface ApprovalGroupRequestDTO extends NcBaseDTO {
    approvalGroup?: string;
    module?: string;
    appliesToApprovalOnly?: boolean;
}