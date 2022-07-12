import { BaseDTO } from "./baseDTO.model";
import { GtRepairCdResponseDTO } from "./gtRepairCdResponseDTO.model";


export interface GtRepairCdResponseListDTO extends BaseDTO {
    gtRepairCdList?: GtRepairCdResponseDTO[];
}