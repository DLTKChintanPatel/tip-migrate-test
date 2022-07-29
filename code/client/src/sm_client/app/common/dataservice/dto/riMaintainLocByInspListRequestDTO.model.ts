import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface RiMaintainLocByInspListRequestDTO extends BaseRequestDTO {
    receiverNum?: string;
    partNumber?: string;
    dateRecFrom?: Date;
    dateRecTo?: Date;
    supplier?: string;
    siteCode?: string;
    poNumber?: string;
    location?: string;
    warehouse?: string;
    factoryCode?: string;
    risn?: number;
}