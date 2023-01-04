import { FmeDetectionControl } from '../domain/fmeDetectionControl.model';
import { BaseDTO } from './baseDTO.model';

export interface DetectionControlListResponseDTO extends BaseDTO{
    detectionControlList?: (FmeDetectionControl) [];
}