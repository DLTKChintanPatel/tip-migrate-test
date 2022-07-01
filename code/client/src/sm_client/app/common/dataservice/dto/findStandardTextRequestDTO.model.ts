import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindStandardTextRequestDTO extends BaseRequestDTO {
    shortDesc?: string;
    moduleType?: string;
}