import { BaseRequestDTO } from './baseRequestDTO.model';

export interface PreventionControlListRequestDTO extends BaseRequestDTO {
    preventionControl?: string;
}