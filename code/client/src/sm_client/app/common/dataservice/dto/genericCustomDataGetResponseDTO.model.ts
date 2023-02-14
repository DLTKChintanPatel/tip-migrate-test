import { CustomData } from "../interfaces/customData.model";
import { BaseDTO } from "./baseDTO.model";

export interface GenericCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: any[];
}