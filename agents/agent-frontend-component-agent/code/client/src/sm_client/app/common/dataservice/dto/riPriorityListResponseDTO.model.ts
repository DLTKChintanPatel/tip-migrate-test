import { BaseRequestDTO } from "./baseRequestDTO.model";
import { RiPriorityWithNamesDTO } from "./riPriorityWithNamesDTO.model";


export interface  RiPriorityListResponseDTO extends BaseRequestDTO {
    riPriorityList?: RiPriorityWithNamesDTO[];
}