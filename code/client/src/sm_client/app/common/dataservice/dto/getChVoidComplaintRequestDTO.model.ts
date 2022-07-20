import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GetChVoidComplaintRequestDTO extends BaseRequestDTO {
    chnumber?: string;
    sourceCode?: string;
    customerNumber?: string;
    customerType?: string;
    partNumber?: string;
    productModelNum?: string;
    lotNumber?: string;
    serialNum?: string;
    chDateAwareFrom?: string;
    chDateAwareTo?: string;
    dateOfIncidentFrom?: string;
    dateOfIncidentTo?: string;
    selectedStatus?: string[];
}