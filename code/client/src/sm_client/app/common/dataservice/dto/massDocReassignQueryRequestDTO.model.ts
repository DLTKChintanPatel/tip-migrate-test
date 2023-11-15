import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface MassDocReassignQueryRequestDTO extends BaseRequestDTO {
    seqNumber?: number;
    assignedTo?: string;
    author?: string;
    supervisor?: string;
    moduleList?: string[];
    queryBy?: string;
}