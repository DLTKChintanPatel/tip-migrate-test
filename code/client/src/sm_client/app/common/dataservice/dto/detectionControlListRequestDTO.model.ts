import { BaseRequestDTO } from './baseRequestDTO.model';

export interface DetectionControlListRequestDTO extends BaseRequestDTO{
    detectionControl?: string;
}