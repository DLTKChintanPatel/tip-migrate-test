import { BaseDTO } from '../dto/baseDTO.model';
import { SnLogEventDTO } from '../dto/snLogEventDTO.model';
import { SnLogEventWithSegmentsDTO } from '../dto/snLogEventWithSegmentsDTO.model';
import { GUiElementsDTO } from '../dto/gUiElementsDTO.model';
export interface LogEventListResponseDTO extends BaseDTO {
    logEventList?: SnLogEventDTO[];
    logEventWithSegmentsList?: SnLogEventWithSegmentsDTO[];
    gUiElementsList?: GUiElementsDTO[];
}