import { BaseDTO } from "./baseDTO.model";
import { ChStandardLetter } from "../domain/chStandardLetter.model";

export interface SaveOrUpdateChLetterTypeResponseDTO extends BaseDTO {
    chLetterType?: ChStandardLetter;
}