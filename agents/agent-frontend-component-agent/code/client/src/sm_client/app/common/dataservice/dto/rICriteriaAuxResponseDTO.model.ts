import { BaseDTO } from '../dto/baseDTO.model';
import { GDefectCodes } from '../domain/gDefectCodes.model';
import { RiToolUsageDTO } from '../dto/riToolUsageDTO.model';
import { GOperationStatus } from '../domain/gOperationStatus.model';
export interface RICriteriaAuxResponseDTO extends BaseDTO {
    defectCodes?: GDefectCodes[];
    toolList?: RiToolUsageDTO[];
    operationStati?: GOperationStatus[];
}