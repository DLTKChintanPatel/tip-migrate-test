import { BaseDTO } from "./baseDTO.model";
import { AmPfCodes } from "../domain/amPfCodes.model"; 

export interface AmPassFailCodeSaveResponseDTO extends BaseDTO {
    amPfCodesRec?: (AmPfCodes) [];
}