import {BaseRequestDTO} from "./baseRequestDTO.model";
import {GStandardText} from "../domain/gStandardText.model";

export interface StandardTextListRequestDTO extends BaseRequestDTO{
    standardText?: GStandardText;
    module?: string;
    type?: string;
}