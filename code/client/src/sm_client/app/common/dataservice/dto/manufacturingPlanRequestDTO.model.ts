import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ManufacturingPlanRequestDTO extends BaseRequestDTO {
    planNumber?: number;
    planRevision?: number;
    actionItem?: string;
}