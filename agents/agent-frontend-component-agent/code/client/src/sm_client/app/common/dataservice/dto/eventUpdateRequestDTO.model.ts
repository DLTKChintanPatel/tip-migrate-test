import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnEvent } from '../domain/snEvent.model';
export interface EventUpdateRequestDTO extends BaseRequestDTO {
    event?: SnEvent;
    isNew?: boolean;
}