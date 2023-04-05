import { BaseDTO } from '../dto/baseDTO.model';
import { GSkillsToEmpHist } from '../domain/gSkillsToEmpHist.model';
export interface EmployeeToSkillRelationHistoryResponseDTO extends BaseDTO {
    skillToEmployeeRelHistList?: GSkillsToEmpHist[];
}