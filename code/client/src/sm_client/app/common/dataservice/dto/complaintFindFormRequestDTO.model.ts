import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ComplaintFindFormRequestDTO extends BaseRequestDTO {
    chnumber?: string;
    chSummary?: string;
    chType?: string;
    customerNumber?: string;
    chDateCreatFrom?: string;
    chDateCreatTo?: string;
    dateModifiedFrom?: string;
    dateModifiedTo?: string;
    partNumber?: string;
    productGroup?: string;
    project?: string;
    programCode?: string;
}