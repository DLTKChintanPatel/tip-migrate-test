import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface DateRangeRequestDTO extends BaseRequestDTO {
    businessUnit?: string;
    rangeStart?: string;
    rangeEnd?: string;
}