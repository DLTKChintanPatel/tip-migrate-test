import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface PersonnelIdWithExpiredSkillRequestDTO extends BaseRequestDTO {
    skillLevel?: string;
    lookAheadDays?: number;
}