import { BaseDTO } from "./baseDTO.model";
import { RiPriorityWithNamesDTO } from "./riPriorityWithNamesDTO.model";

export interface RiPriorityListResponseDTO extends BaseDTO {
    riPriorityList?: (RiPriorityWithNamesDTO)[];
}