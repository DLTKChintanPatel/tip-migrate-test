import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormCommonCriteriaRequestDTO extends BaseRequestDTO {
    critCode?: string;
    critDesc?: string
}