import {BaseDTO} from "./baseDTO.model";
import {GProgramCode} from "../domain/gProgramCode.model";

export interface ProgramCodeListResponseDTO extends BaseDTO {
    programCodes?: (GProgramCode) [];
}