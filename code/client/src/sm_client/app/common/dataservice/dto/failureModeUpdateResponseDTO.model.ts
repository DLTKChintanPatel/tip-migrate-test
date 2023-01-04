import { FmeFailureMode } from '../domain/fmeFailureMode.model';
import { BaseDTO } from './baseDTO.model';

export interface FailureModeUpdateResponseDTO extends BaseDTO{
    failureMode?: FmeFailureMode;
}