import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface AuditFindFormRequestDTO extends BaseRequestDTO {
    amsn?: number;
    supplier?: string;
    factoryCode?: string;
    location?: string;
    dateStartedFrom?: string;
    dateStartedTo?: string;
    dateCompletedFrom?: string;
    dateCompletedTo?: string;
    dateModifiedFrom?: string;
    dateModifiedTo?: string;
    customerNumber?: string;
    programCode?: string;
    project?: string;
    partNumber?: string;
    commRefNumb?: string;
    partGroup?: string;
}