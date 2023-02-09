import { RequestDTO } from '../dto/requestDTO.model';
import { GApprGroupsToLoginRel } from '../domain/gApprGroupsToLoginRel.model';
export interface ApprGroupsRelUpdateRequestDTO extends RequestDTO {
    approvalGroup?: string;
    businessUnit?: string;
    appliesToModule?: string;
    relations?: GApprGroupsToLoginRel[];
}