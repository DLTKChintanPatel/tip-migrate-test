import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WorkOrderApprovalValidationRequestDTO extends BaseRequestDTO {
    project?: string;
    loginId?: string;
}