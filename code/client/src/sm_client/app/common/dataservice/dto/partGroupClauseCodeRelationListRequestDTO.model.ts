import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface PartGroupClauseCodeRelationListRequestDTO extends BaseRequestDTO {
    partGroup?: string;
    businessUnit?: string;
}