import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ValidatePermissionToDeleteRequestDTO extends BaseRequestDTO {
    loginId?: string;
    moduleName?: string;
    validApprovalGroup?: string;
    planningApprovalRelationList?: string[];
}