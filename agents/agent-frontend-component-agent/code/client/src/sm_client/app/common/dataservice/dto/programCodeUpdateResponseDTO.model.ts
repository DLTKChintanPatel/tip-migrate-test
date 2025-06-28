import {BaseDTO} from "./baseDTO.model";
import {GProgramCode} from "../domain/gProgramCode.model";

export interface ProgramCodeUpdateResponseDTO extends BaseDTO {
    programRecord?: (GProgramCode);
}