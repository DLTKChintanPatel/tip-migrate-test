import { BaseDTO } from '../dto/baseDTO.model';
import { TraceableCustomData } from '../domain/traceableCustomData.model';
import { LowerLevelResponseDTO } from '../dto/lowerLevelResponseDTO.model';
export interface TraceableConfigCustomDataResponseDTO extends BaseDTO {
    customElementsData?: TraceableCustomData[];
    lowerLevelList?: LowerLevelResponseDTO[];
}