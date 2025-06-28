import { GProcessCode } from "../domain/gProcessCode.model";
import { BaseDTO } from "./baseDTO.model";

export interface ProcessCodeUpdateResponseDTO extends BaseDTO {
    processRecord?: GProcessCode
}