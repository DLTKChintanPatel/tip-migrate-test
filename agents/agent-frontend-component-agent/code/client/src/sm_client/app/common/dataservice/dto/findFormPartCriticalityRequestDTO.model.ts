import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormPartCriticalityRequestDTO extends BaseRequestDTO {
    partCriticalityCode?: string | null;
    description?: string | null;
}