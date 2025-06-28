import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface TaskCodeListRequestDTO extends BaseRequestDTO {
    taskCode?: string;
    taskDesc?: string;
    skillLevel?: string;
}