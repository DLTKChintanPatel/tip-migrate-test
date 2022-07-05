import {BaseDTO} from "./baseDTO.model";
import {GClauseCode} from "../domain/gClauseCode.model";

export interface ClauseCodeUpdateResponseDTO extends BaseDTO {
    clauseCode?: GClauseCode;
}