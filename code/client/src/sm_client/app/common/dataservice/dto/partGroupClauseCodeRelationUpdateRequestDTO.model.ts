import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface PartGroupClauseCodeRelationUpdateRequestDTO extends BaseRequestDTO {
    isNew?: boolean;
    isUpdate?: boolean;
    isDelete?: boolean;
    partGroup?: string;
    clauseCode?: string;
    origBusinessUnit?: string;
    businessUnit?: string;
}