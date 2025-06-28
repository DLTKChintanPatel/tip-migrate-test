import { BaseDTO } from '../dto/baseDTO.model';
import { SnEvent } from '../domain/snEvent.model';
export interface EventUpdateResponseDTO extends BaseDTO {
    event?: SnEvent;
}