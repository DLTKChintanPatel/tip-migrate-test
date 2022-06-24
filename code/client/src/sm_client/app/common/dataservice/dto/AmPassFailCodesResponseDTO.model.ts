import { BaseDTO } from "./baseDTO.model";
import { AmPfCodes } from "../domain/AmPfCodes.model"; 

export interface AmPassFailCodesResponseDTO extends BaseDTO {
    amPfCodes?: (AmPfCodes) [];
    maxExceeded?: boolean;
}