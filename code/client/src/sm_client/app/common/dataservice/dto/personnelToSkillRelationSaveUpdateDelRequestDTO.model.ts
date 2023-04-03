import { BaseDTO } from '../dto/baseDTO.model';
import { GSkillsToEmp } from '../domain/gSkillsToEmp.model';
export interface PersonnelToSkillRelationSaveUpdateDelRequestDTO extends BaseDTO {
    personnelToSkillRelList?: GSkillsToEmp[];
    businessUnit?: string;
    pisn?: number;
}