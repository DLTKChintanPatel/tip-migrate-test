import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface WorkDaysNewRequestDTO extends BaseRequestDTO {
    businessUnit?: string;
    rangeStart?: string;
    rangeEnd?: string;
    sun?: boolean;
    mon?: boolean;
    tue?: boolean;
    wed?: boolean;
    thu?: boolean;
    fri?: boolean;
    sat?: boolean;
}