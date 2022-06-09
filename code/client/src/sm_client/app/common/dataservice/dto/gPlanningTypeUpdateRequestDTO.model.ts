import { GPlanningType } from '../domain/gPlanningType.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface GPlanningTypeUpdateRequestDTO extends BaseRequestDTO{
    gPlanningType?: GPlanningType;
    isReactivating?: boolean;
    isNew?: boolean;
}