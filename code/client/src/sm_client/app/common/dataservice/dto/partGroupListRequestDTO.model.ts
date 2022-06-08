import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface PartGroupListRequestDTO extends BaseRequestDTO {
    partGroup?: string;
    partGroupDesc?: string;
    RStatus?: string;
    clauseCode?: string;
    businessUnit?: string;
    queryLbu?: boolean;
}