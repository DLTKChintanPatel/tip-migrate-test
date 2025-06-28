import { BaseDTO } from '../dto/baseDTO.model';
import { SkillRelationRecord } from '../dto/skillRelationRecord.model';
export interface SkillRelationRecordsListResponseDTO extends BaseDTO {
    skillRealtionList?: SkillRelationRecord[];
}