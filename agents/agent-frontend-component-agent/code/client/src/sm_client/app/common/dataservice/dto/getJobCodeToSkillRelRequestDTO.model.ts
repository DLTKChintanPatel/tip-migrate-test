import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetJobCodeToSkillRelRequestDTO extends BaseRequestDTO {
    jobCode?: string;
}