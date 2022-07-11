import { BaseRequestDTO } from "./baseRequestDTO.model";
import { RiPriority } from '../domain/riPriority.model';

export interface RiPriorityUpdateRequestDTO extends BaseRequestDTO {
    riPriorityRecord?: RiPriority;
    isNew?: boolean;
    loginId?: string;
}