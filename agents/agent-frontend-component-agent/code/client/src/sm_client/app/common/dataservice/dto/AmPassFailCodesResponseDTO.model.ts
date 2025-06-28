import { BaseDTO } from "./baseDTO.model";
import { AmPfCodes } from "../domain/amPfCodes.model"; 

export interface AmPassFailCodesResponseDTO extends BaseDTO {
    amPfCodes?: (AmPfCodes) [];
    maxExceeded?: boolean;
}