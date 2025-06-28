import {BaseRequestDTO} from "./baseRequestDTO.model";
import {GProgramCode} from "../domain/gProgramCode.model";

export interface ProgramCodeUpdateRequestDTO extends BaseRequestDTO {
    programRecord?: GProgramCode;
    isNew?: boolean;
    isReactivating?: boolean;
}