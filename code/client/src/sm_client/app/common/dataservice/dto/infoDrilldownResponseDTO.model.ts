import { BaseDTO } from "./baseDTO.model";
import { KeyValueDTO } from "./keyValueDTO.model";

export interface InfoDrilldownResponseDTO extends BaseDTO {
    items: (KeyValueDTO)[];
}