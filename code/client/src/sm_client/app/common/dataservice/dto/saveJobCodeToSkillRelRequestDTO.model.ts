import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TmJobCodeToSkillLevelRelationDetailsDTO } from '../dto/tmJobCodeToSkillLevelRelationDetailsDTO.model';
export interface SaveJobCodeToSkillRelRequestDTO extends BaseRequestDTO {
    jobCodeToSkillRelationList?: TmJobCodeToSkillLevelRelationDetailsDTO[];
    jobCode?: string;
    isNew?: boolean;
    isDeleting?: boolean;
}