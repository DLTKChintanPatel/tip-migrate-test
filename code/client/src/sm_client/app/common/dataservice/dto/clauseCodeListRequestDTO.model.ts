import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ClauseCodeListRequestDTO extends BaseRequestDTO{
    clauseCode?: string;
    clauseDesc?: string;
}