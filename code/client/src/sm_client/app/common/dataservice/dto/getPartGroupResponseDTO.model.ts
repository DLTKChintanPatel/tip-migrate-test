import {BaseDTO} from './baseDTO.model';
import {GPartGroup} from "../domain/gPartGroup.model";

export interface GetPartGroupResponseDTO extends BaseDTO {
    partGroupList?: (GPartGroup) [];
}