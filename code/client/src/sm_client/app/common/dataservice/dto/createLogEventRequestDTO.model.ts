import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnLogEvent } from '../domain/snLogEvent.model';
import { SnCustomElementDataDTO } from '../dto/snCustomElementDataDTO.model';
export interface CreateLogEventRequestDTO extends BaseRequestDTO {
    logEvent?: SnLogEvent;
    customElementsData?: SnCustomElementDataDTO[];
}