import { ValidateApprovedGrpResponseDTO } from '../dto/validateApprovedGrpResponseDTO.model';
export interface ValidatePermissionToDeleteResponseDTO extends ValidateApprovedGrpResponseDTO {
    missingApprovalGroupList?: string[];
}