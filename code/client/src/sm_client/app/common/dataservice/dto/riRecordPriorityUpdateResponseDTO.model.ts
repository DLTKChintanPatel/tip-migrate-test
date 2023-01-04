import { BaseDTO } from "./baseDTO.model";
import { RiPriorityByInspDTO } from "./riPriorityByInspDTO.model";

export interface RiRecordPriorityUpdateResponseDTO extends BaseDTO {
    riPriorityByInsp?: RiPriorityByInspDTO;
}