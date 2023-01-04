import { BaseRequestDTO } from "./baseRequestDTO.model";




export interface SkillClassificationListRequestDTO extends BaseRequestDTO {
    skillClass?: string;
    skillClassDesc?: string;
    
}