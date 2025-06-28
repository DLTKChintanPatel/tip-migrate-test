import { BaseDTO } from '../dto/baseDTO.model';
import { SfePriority } from '../domain/sfePriority.model';
export interface MassUpdateOrSaveSfePriorityResponseDTO extends BaseDTO {
    sfePriorityList?: SfePriority[];
}