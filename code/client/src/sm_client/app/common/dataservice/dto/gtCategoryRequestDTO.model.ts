import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GtCategoryRequestDTO extends BaseRequestDTO {
    category?: string;
    categoryDesc?: string;
    status?: string;
    businessUnit?: string;
    isNew?: boolean;
    queryLbu?: boolean;
}