import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface  FindFormSkillLevelRequestDTO extends BaseRequestDTO {
     skillLevel?: string;
     skillDesc?: string;
     trainingTypeCode?: string;
     trainingType?: string;
     skillClass?: string;
     moduleType?: string;
}