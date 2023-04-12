import { BaseDTO } from '../dto/baseDTO.model';
import { RICriteriaRecordDTO } from '../dto/rICriteriaRecordDTO.model';
import { RiToolUsageDTO } from '../dto/riToolUsageDTO.model';
import { RiCritRequiredTools } from '../domain/riCritRequiredTools.model';
export interface RiCritReqToolsValidationResponseDTO extends BaseDTO {
    riCriteriaRecordList?: RICriteriaRecordDTO[];
    riToolUsageList?: RiToolUsageDTO[];
    riCritRequiredToolsList?: RiCritRequiredTools[];
}