import {BaseDTO} from "./baseDTO.model";
import { GtFedSupplyClassResponseDTO } from "./gtFedSupplyClassResponseDTO.model";


export interface GtFedSupplyClassResponseListDTO extends BaseDTO {
    gtFedSupplyClassList?: GtFedSupplyClassResponseDTO[];
}