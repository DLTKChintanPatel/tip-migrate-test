import { BaseDTO } from "./baseDTO.model";
import { GModelNumber } from "../domain/gModelNumber.model";

export interface FindFormModelNumberResponseDTO extends BaseDTO {
    modelNumberList?: (GModelNumber)[];
}