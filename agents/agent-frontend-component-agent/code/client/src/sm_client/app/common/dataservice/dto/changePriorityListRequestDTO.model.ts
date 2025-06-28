import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ChangePriorityListRequestDTO extends BaseRequestDTO {
    changePriority?: string;
    changePriorityDesc?: string;
}