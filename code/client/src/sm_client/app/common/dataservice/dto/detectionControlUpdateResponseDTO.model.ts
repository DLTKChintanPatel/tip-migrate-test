import { FmeDetectionControl } from '../domain/fmeDetectionControl.model';
import { BaseDTO } from './baseDTO.model';

export interface DetectionControlUpdateResponseDTO extends BaseDTO{
    detectionControl?: FmeDetectionControl;
}