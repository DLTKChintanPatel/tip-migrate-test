import { BaseDTO } from '../dto/baseDTO.model';
import { GApprGroupsToLoginRel } from '../domain/gApprGroupsToLoginRel.model';
export interface NcReverseResponseDTO extends BaseDTO {
    loginIdList?: GApprGroupsToLoginRel[];
}