import { BaseDTO } from '../dto/baseDTO.model';
import { SfePriority } from '../domain/sfePriority.model';
export interface SfePriorityResponseDTO extends BaseDTO {
    sfePriority?: SfePriority;
    prioritySequence?: number;
}