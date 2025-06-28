import { BaseDTO } from '../dto/baseDTO.model';
import { gtToolCriteriaDTO } from '../dto/gtToolCriteriaDTO.model';
import { GtCritRequiredTools } from '../domain/gtCritRequiredTools.model';
import { GtResultToolUsage } from '../domain/gtResultToolUsage.model';
import { GtCalRecord } from '../domain/gtCalRecord.model';
import { GOperationStatus } from '../domain/gOperationStatus.model';
export interface GtProcessResponseDTO extends BaseDTO {
    toolCriteria?: gtToolCriteriaDTO[];
    requiredTools?: GtCritRequiredTools[];
    gtToolUsage?: GtResultToolUsage[];
    gtCalRecord?: GtCalRecord;
    operationStatusList?: GOperationStatus[];
    warning?: string[];
}