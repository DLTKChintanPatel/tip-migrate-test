import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface RiRecordPriorityUpdateRequestDTO extends BaseRequestDTO {
    risn?: number;
    inspPriority?: string;
}