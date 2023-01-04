import { GDispCodes } from '../domain/gDispCodes.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface DispositionCodeUpdateRequestDTO extends BaseRequestDTO{
    dispositionRecord?: GDispCodes;
    isNew?: boolean;
    isReactivating?: boolean;
}