import { FmeDetectionControl } from '../domain/fmeDetectionControl.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface DetectionControlUpdateRequestDTO extends BaseRequestDTO{
    detectionControl?: FmeDetectionControl;
    isNew?: boolean;
    reactivate?: boolean;
}