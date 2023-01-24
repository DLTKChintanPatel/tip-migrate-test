import { BaseDTO } from '../dto/baseDTO.model';
export interface WorkOrderTravellerValidationResponseDTO extends BaseDTO {
    approvedWorkOrderList?: string[];
    commaSeparatedUnApprovedWorkOrderList?: string;
    planApprovalStatus?: string;
}