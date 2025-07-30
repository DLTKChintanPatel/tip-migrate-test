import { BaseDTO } from '../dto/baseDTO.model';
import { PersonnelToSkillRelationObject } from '../dto/personnelToSkillRelationObject.model';
export interface PersonnelToSkillRelationQueryResponseDTO extends BaseDTO {
    personnelToSkillRelList?: PersonnelToSkillRelationObject[];
	totalCount?: number;
}