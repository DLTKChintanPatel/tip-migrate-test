import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormIpCommonCriteriaRequestDTO extends BaseRequestDTO {
    critCode?: string;
    critDesc?: string;
    classification?: string;
}