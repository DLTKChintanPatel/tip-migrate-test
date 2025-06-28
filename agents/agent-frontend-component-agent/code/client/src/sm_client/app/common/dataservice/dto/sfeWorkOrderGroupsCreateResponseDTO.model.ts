import { BaseDTO } from '../dto/baseDTO.model';
import { SfeWorkOrderGroups } from '../domain/sfeWorkOrderGroups.model';
export interface SfeWorkOrderGroupsCreateResponseDTO extends BaseDTO {
    sfeWorkOrderGroupList?: SfeWorkOrderGroups[];
}