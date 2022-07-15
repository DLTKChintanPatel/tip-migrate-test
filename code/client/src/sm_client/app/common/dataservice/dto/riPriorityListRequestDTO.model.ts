import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface RiPriorityListRequestDTO extends BaseRequestDTO {
     partNumber?: string;
     poNumber?: string;
     lineNumber?: number;
     inspPriority?: string;
     project?: string;
     riPrioritySn?: number;
     onlyWithPartNumber?: boolean;
     onlyWithPoLineNumber?: boolean;
     onlyWithProject?: boolean;
}
