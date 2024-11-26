import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ChClsLetterRequestDTO extends BaseRequestDTO {
    chsn?: number;
    chLetter?: string;
}