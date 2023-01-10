import { BaseDTO } from '../dto/baseDTO.model';
import { GDepartmentToAprovalRelationsDetailsDTO } from '../dto/gDepartmentToAprovalRelationsDetailsDTO.model';
export interface GetDerpartmentToApprovalRelationResponseDTO extends BaseDTO {
    relationList?: GDepartmentToAprovalRelationsDetailsDTO[];
    invalidRecord?: boolean;
    duplicateRecord?: boolean;
}