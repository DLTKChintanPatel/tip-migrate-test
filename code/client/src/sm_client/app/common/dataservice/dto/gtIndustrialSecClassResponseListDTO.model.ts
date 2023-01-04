import {BaseDTO} from "./baseDTO.model";
import { GtIndustrialSecClassResponseDTO } from "./gtIndustrialSecClassResponseDTO.model";

export interface GtIndustrialSecClassResponseListDTO extends BaseDTO {
    gtIndustrialSecClassList?: GtIndustrialSecClassResponseDTO[];
}