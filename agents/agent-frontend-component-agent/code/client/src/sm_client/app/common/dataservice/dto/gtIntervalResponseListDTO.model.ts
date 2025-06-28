import {BaseDTO} from "./baseDTO.model";
import { GtIntervalResponseDTO } from "./gtIntervalResponseDTO.model";

export interface GtIntervalResponseListDTO extends BaseDTO {
    gtIntervalList?: GtIntervalResponseDTO[];
}