import { FmePreventionControl } from '../domain/fmePreventionControl.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface PreventionControlUpdateRequestDTO extends BaseRequestDTO{
    preventionControl?: FmePreventionControl;
    isNew?: boolean;
    reactivate?: boolean;
}