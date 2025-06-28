import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GDepartmentToAprovals } from '../domain/gDepartmentToAprovals.model';
export interface UpdateDerpartmentToApprovalRelationRequestDTO extends BaseRequestDTO {
    relationList?: GDepartmentToAprovals[];
    deptNumber?: string;
    isNew?: boolean;
}