import { GOperation } from '../domain/gOperation.model';
import { OperationSkillRelationDTO } from '../dto/operationSkillRelationDTO.model';
import { OperationDefectRelationDTO } from '../dto/operationDefectRelationDTO.model';
import { OpCritRequiredTools } from '../domain/opCritRequiredTools.model';
export interface SaveOperationCodeDataRequestDTO {
    isOperationCodeDetailUpdated?: boolean;
    isOpCodeToSkillLevelRelUpdated?: boolean;
    isOpCodeToDefectCodeRelUpdated?: boolean;
    operationRecord?: GOperation;
    opeartionCodeToSkillLevelList?: OperationSkillRelationDTO[];
    operationCodeToDefectCodeList?: OperationDefectRelationDTO[];
    requiredToolsList?: OpCritRequiredTools[];
}