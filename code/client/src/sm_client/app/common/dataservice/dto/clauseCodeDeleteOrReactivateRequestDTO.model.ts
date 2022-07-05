import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ClauseCodeDeleteOrReactivateRequestDTO extends BaseRequestDTO {
    clauseCode?: string;
    reactivate?: boolean;
}