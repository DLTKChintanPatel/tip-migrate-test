import { BaseDTO } from './baseDTO.model';
import { GtToolCriticalityResponseDTO } from './gtToolCriticalityResponseDTO.model';

export interface GtToolCriticalityResponseListDTO extends BaseDTO {
    toolCriticalities?: (GtToolCriticalityResponseDTO)[];
}