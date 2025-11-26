import { BaseDTO } from "./baseDTO.model";
import { AmPfCodes } from "../domain/AmPfCodes.model"; 

export interface AmPassFailCodeSaveResponseDTO extends BaseDTO {
    amPfCodesRec?: (AmPfCodes) [];
}