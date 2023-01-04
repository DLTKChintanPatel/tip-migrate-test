import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TmSkillsReportRequestDTO extends BaseRequestDTO {
    dateSkillExpiresFrom?: Date;
    dateSkillExpiresTo?: Date;
    dateExtendedFrom?: Date;
    dateExtendedTo?: Date;
    loginId?: string;
    personnelId?: string;
    firstName?: string;
    lastName?: string;
    departmentNumber?: string;
    supervisor?: string;
    skillLevel?: string;
    groupBy?: string;
}