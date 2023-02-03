import { BaseDTO } from '../dto/baseDTO.model';
import { OperationSkillRelationDTO } from '../dto/operationSkillRelationDTO.model';
export interface OperationSkillRelationListResponseDTO extends BaseDTO {
    opSkillRelationList?: OperationSkillRelationDTO[];
}