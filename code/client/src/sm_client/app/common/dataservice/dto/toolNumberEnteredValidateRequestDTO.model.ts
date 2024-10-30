import { UserLoginResponseDTO } from '../dto/userLoginResponseDTO.model';
import { GSkillsToEmp } from '../domain/gSkillsToEmp.model';
export interface ToolNumberEnteredValidateRequestDTO extends UserLoginResponseDTO {
    toolNum?: string;
    skillsToEmpList?: GSkillsToEmp[];
    gageValidate?: string;
    preventInactiveRecords?: boolean;
}