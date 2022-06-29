import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ChangeClassificationListRequestDTO extends BaseRequestDTO {
    changeClassification?: string;
    changeClassificationDesc?: string;
}