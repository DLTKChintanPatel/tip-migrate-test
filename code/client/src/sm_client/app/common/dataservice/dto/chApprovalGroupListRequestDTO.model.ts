import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChApprovalGroupListRequestDTO extends BaseRequestDTO {
    approvalGroup?: string;
    description?: string;
}