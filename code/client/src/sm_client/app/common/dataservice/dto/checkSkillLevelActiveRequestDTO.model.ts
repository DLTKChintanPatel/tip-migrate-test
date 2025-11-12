import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface CheckSkillLevelActiveRequestDTO extends BaseRequestDTO {
    skillLevel: string;
}