import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormChangeManagementListRequestDTO extends BaseRequestDTO {
    cmnumber?: string;
    cmSummary?: string;
    cmType?: string;
    cmStyle?: string;
    partNumber?: string;
    cmSupplier?: string;
}