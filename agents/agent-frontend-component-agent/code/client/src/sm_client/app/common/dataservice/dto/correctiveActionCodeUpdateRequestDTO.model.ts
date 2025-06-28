import { BaseRequestDTO } from './baseRequestDTO.model';
import { GCaCode } from '../domain/gCaCode.model';

export interface CorrectiveActionCodeUpdateRequestDTO extends BaseRequestDTO{
    correctiveRecord?: GCaCode;
    isNew?: boolean;
    isReactivating?: boolean;
}