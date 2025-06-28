import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SkillLevelListByLogInIdRequestDTO extends BaseRequestDTO {
    loginId?: string;
}