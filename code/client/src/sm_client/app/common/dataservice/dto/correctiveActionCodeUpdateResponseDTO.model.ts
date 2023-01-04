import { BaseDTO } from './baseDTO.model';
import { GCaCode } from '../domain/gCaCode.model';

export interface CorrectiveActionCodeUpdateResponseDTO extends BaseDTO{
    correctiveRecord?: GCaCode;
}