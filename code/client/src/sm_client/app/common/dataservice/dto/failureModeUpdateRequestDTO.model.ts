import { FmeFailureMode } from '../domain/fmeFailureMode.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FailureModeUpdateRequestDTO extends BaseRequestDTO{
    failureMode?: FmeFailureMode;
    isNew?: boolean;
    reactivate?: boolean;
}