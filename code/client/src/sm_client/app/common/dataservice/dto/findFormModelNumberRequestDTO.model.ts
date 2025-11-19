import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormModelNumberRequestDTO extends BaseRequestDTO {
    modelNumber?: string;
    modelDesc?: string;
    includeInactive?: boolean;
}