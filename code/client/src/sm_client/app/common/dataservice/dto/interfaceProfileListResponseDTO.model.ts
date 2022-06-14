import { BaseDTO } from "./baseDTO.model";
import { InterfaceProfileToBuDTO } from "../dto/interfaceProfileToBuDTO.model";

export interface InterfaceProfileListResponseDTO extends BaseDTO {
    interfaceProfileToBuDTO?: (InterfaceProfileToBuDTO)[];
}