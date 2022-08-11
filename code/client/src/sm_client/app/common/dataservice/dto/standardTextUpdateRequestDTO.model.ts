import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GStandardText } from "../domain/gStandardText.model";

export interface StandardTextUpdateRequestDTO extends BaseRequestDTO {
    standardText?: GStandardText;
    isNew?: boolean;
    textUpdated?: boolean;
    memoText?: string;
}