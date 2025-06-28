import { FmePreventionControl } from '../domain/fmePreventionControl.model';
import { BaseDTO } from './baseDTO.model';

export interface PreventionControlUpdateResponseDTO extends BaseDTO{
    preventionControl?: FmePreventionControl;
}