import { BaseDTO } from '../dto/baseDTO.model';
export interface SFEDashboardSkillsDataDTO extends BaseDTO {
    skill?: string;
    dateSkillObtained?: Date;
    dateSkillExpires?: Date;
    classScheduledDate?: Date;
    dateExtended?: Date;
}