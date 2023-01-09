import { RequestDTO } from '../dto/requestDTO.model';
export interface GDepartmentToAprovalRequestDTO extends RequestDTO {
    gdepartmentToAprovalsPk?: number;
    deptNumber?: string;
    approvalGroup?: string;
    asmntOrder?: number;
    approvals?: string;
    notification?: string;
    businessUnit?: string;
    isDelete?: boolean;
}