import { BaseDTO } from '../dto/baseDTO.model';
export interface AmApprovalResponseDTO extends BaseDTO {
    amsn?: number;
    businessUnit?: string;
    auditApproved?: string;
    whoApproved?: string;
    dateApproved?: string;
    whoModified?: string;
    dateModified?: string;
}