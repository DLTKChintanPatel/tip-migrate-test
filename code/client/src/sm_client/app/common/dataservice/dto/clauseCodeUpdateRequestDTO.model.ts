import {BaseRequestDTO} from "./baseRequestDTO.model";
import {GClauseCode} from "../domain/gClauseCode.model";

export interface ClauseCodeUpdateRequestDTO extends BaseRequestDTO {
    clauseCode?: GClauseCode;
    isNew?: boolean;
    textUpdated?: boolean;
    memoText?: string;
}