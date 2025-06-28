import { RequestDTO } from '../dto/requestDTO.model';
export interface AmApprovalRequestDTO extends RequestDTO {
    amsn?: number;
    businessUnit?: string;
    auditApproved?: string;
    whoApproved?: string;
}