import { BaseDTO } from '../dto/baseDTO.model';
import { SkillToEmpTestRecord } from '../dto/skillToEmpTestRecord.model';
export interface SkillsTestResultsResponseDTO extends BaseDTO {
    skillTestResultList?: SkillToEmpTestRecord[];
}