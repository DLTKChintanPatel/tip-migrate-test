import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface DmTypeListRequestDTO extends BaseRequestDTO {
    businessUnit?: string;
    dmTypeCode?: string;
    typeDesc?: string;
    forDmViewerQuery?: boolean;
    forDmFindForm?: boolean;
}