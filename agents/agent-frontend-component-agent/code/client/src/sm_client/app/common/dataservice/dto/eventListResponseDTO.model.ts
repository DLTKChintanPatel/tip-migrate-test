import { BaseDTO } from '../dto/baseDTO.model';
import { SnEvent } from '../domain/snEvent.model';
export interface EventListResponseDTO extends BaseDTO {
    eventList?: SnEvent[];
}