import { BaseDTO } from './baseDTO.model';
import { GCaCode } from '../domain/gCaCode.model';

export interface CorrectiveActionCodeListResponseDTO extends BaseDTO{
    correctiveRecordList?: (GCaCode) [];
}