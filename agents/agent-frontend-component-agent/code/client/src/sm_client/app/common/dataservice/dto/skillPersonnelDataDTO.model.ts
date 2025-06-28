import { BaseDTO } from "../dto/baseDTO.model";



export interface SkillPersonnelDataDTO extends BaseDTO {
     loginId?: string;
     skillLevel?: string;
     businessUnit?: string;
     rstatus?: string;
     date_skill_obtained?: Date;
     date_skill_expired?: Date;
}