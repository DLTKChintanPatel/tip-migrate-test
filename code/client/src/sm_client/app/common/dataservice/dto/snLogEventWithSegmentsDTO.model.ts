import { BaseDTO } from '../dto/baseDTO.model';
import { SnLogEventDTO } from '../dto/snLogEventDTO.model';
import { SnCustomData } from '../domain/snCustomData.model';
export interface SnLogEventWithSegmentsDTO extends BaseDTO {
    logEvent?: SnLogEventDTO;
    customDataSegments?: SnCustomData[];
}