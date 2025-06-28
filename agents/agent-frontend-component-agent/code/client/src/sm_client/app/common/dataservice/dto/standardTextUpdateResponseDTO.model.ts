import { BaseDTO } from "./baseDTO.model";
import { GStandardText } from "../domain/gStandardText.model";

export interface StandardTextUpdateResponseDTO extends BaseDTO {
    standardText?: GStandardText;
}