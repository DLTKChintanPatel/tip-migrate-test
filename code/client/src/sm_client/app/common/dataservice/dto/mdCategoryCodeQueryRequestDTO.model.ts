import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface MDCategoryCodeQueryRequestDTO extends BaseRequestDTO {
    category?: string;
    categoryDesc?: string;
    RStatus?:  string;
    appliesToCa?: string;
    appliesToApq?: string;
    appliesToRsk?: string;
    appliesToFme?: string;
    appliesToCm?: string;
    appliesToSfe?: string;
}