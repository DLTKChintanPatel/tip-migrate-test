import { BaseDTO } from "./baseDTO.model";
import { GClauseCode } from "../domain/gClauseCode.model";

export interface ClauseCodeListResponseDTO extends BaseDTO {
    clauseCodeList?: (GClauseCode)[];
}