import { BaseDTO } from "./baseDTO.model";
import { PartGroup } from '../domain/partGroup.model';

export interface PartGroupListResponseDTO extends BaseDTO {
    partGroupList?: (PartGroup) [];
    message?: string;
    messageType?: string;
}