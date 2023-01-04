import {BaseDTO} from "./baseDTO.model";
import {GStandardText} from "../domain/gStandardText.model";

export interface StandardTextListResponseDTO extends BaseDTO{
    standardTextList?: GStandardText[];
}