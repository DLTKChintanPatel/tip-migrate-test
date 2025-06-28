import { BaseRequestDTO } from "./baseRequestDTO.model";
import { ChStandardLetter } from "../domain/chStandardLetter.model";

export interface SaveOrUpdateChLetterTypeRequestDTO extends BaseRequestDTO {
    chLetterType?: ChStandardLetter;
    introductionUpdated?: boolean;
    introductionText?: string;
    closingUpdated?: boolean;
    closingText?: string;
    isNew?: boolean;
    isDeleting?: boolean;
}