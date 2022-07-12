import { BaseDTO } from "./baseDTO.model";
import { RiPriorityByInspDTO } from "./riPriorityByInspDTO.model";

export interface RiPriorityByInspListResponseDTO extends BaseDTO {
    riPriorityByInspList?: (RiPriorityByInspDTO)[];
}