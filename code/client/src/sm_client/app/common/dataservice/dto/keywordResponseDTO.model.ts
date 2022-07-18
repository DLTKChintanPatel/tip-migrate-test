
import { GKeyword } from "../domain/gKeyword.model";
import { BaseDTO } from "./baseDTO.model";

export interface KeywordResponseDTO extends BaseDTO {
    gKeywordList?: GKeyword[];
    gkeyword?: GKeyword;
}