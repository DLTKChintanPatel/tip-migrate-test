import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ClauseCodeListRequestDTO extends BaseRequestDTO{
    clauseCode?: string;
    clauseDesc?: string;
    rstatus?: string;   // use in RI > Clause
}