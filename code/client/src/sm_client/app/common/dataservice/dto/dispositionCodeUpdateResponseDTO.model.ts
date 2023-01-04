import { GDispCodes } from '../domain/gDispCodes.model';
import { BaseDTO } from './baseDTO.model';

export interface DispositionCodeUpdateResponseDTO extends BaseDTO{
    dispositionRecord?: GDispCodes;
}