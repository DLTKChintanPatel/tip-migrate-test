import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormTaskCodeListRequestDTO extends BaseRequestDTO {
    taskCode?: string;
    taskDesc?: string;
    businessUnit?: string;
    skillLevel?: string;
}