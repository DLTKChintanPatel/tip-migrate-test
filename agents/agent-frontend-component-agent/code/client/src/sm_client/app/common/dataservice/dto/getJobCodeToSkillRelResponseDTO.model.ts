import { BaseDTO } from '../dto/baseDTO.model';
import { TmJobCodeToSkillLevelRelationDetailsDTO } from '../dto/tmJobCodeToSkillLevelRelationDetailsDTO.model';
export interface GetJobCodeToSkillRelResponseDTO extends BaseDTO {
    jobCodeToSkillRelationList?: TmJobCodeToSkillLevelRelationDetailsDTO[];
    duplicateEntry?: boolean;
}