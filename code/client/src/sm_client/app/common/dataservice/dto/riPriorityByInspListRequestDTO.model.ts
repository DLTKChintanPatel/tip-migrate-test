import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface RiPriorityByInspListRequestDTO extends BaseRequestDTO {
    receiverNum?: string;
    poNumber?: string;
    lineNumber?: number;
    supplier?: string;
    inspPriority?: string;
    inspStatus?: string;
    partNumber?: string;
    siteCode?: string;
    risn?: number;
}