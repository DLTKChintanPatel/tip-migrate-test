import { RequestDTO } from '../dto/requestDTO.model';
export interface DmCatToApprovalsRequestDTO extends RequestDTO {
    dmCatToAprovalsPk?: number;
    dmCategory?: string;
    approvalGroup?: string;
    asmntOrder?: number;
    approvals?: string;
    notification?: string;
    businessUnit?: string;
    isDelete?: boolean;
}