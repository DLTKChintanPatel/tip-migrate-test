import { GPlanningType } from '../domain/gPlanningType.model';
import { BaseRequestDTO } from './baseRequestDTO.model';


export interface GPlanningTypeResponseDTO extends BaseRequestDTO {
    gPlanningType?: GPlanningType;
}