import { BaseDTO } from "./baseDTO.model";

export interface CheckSkillLevelActiveResponseDTO extends BaseDTO {
    isActive: boolean;
    skillLevel?: string;
}