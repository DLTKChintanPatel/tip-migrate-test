import { BaseDTO } from '../dto/baseDTO.model';
import { GApprGroupsToLoginRel } from '../domain/gApprGroupsToLoginRel.model';
export interface ApprGroupsLoginRelationResponseDTO extends BaseDTO {
    relations?: GApprGroupsToLoginRel[];
    invalidLoginIds?: string[];
}