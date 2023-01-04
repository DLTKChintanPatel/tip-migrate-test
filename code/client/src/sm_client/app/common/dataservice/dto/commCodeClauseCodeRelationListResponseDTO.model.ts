import { BaseDTO } from '../dto/baseDTO.model';
import { CommCodeClauseCodeRelationDTO } from '../dto/commCodeClauseCodeRelationDTO.model';
export interface CommCodeClauseCodeRelationListResponseDTO extends BaseDTO {
    relationList?: CommCodeClauseCodeRelationDTO[];
}