import { BaseDTO } from '../dto/baseDTO.model';
export interface ReassignAuditResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    assignedTo?: string;
    assignedToName?: string;
}