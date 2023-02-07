import { BaseDTO } from '../dto/baseDTO.model';
import { GApprGroups } from '../domain/gApprGroups.model';
export interface ApprGroupsListResponseDTO extends BaseDTO {
    groupList?: GApprGroups[];
}