import { BaseDTO } from "./baseDTO.model";

export interface GtToolCriticalityRequestDTO extends BaseDTO {
    toolCriticalityCode?: string;
    toolCriticalityDesc?: string;
    priority?: number;
    status?: string;
    isDefault?: string;
    businessUnit?: string;
    isNew?: boolean;
    queryLbu?: boolean;
}