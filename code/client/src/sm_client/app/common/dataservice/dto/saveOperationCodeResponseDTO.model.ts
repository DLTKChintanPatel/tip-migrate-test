import { BaseDTO } from '../dto/baseDTO.model';
import { GOperation } from '../domain/gOperation.model';
import { OperationSkillRelationDTO } from '../dto/operationSkillRelationDTO.model';
import { OperationDefectRelationDTO } from '../dto/operationDefectRelationDTO.model';
import { OpCritRequiredTools } from '../domain/opCritRequiredTools.model';
export interface SaveOperationCodeResponseDTO extends BaseDTO {
    operationRecord?: GOperation;
    opSkillRelationList?: OperationSkillRelationDTO[];
    opDefectRelationList?: OperationDefectRelationDTO[];
    requiredToolsList?: OpCritRequiredTools[];
    concatenatedRouteCode?: string;
}