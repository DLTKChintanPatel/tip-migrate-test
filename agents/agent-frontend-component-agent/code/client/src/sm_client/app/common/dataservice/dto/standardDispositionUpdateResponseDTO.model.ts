import { GStandardDisp } from '../domain/gStandardDisp.model';
import { BaseDTO } from './baseDTO.model';

export interface StandardDispositionUpdateResponseDTO extends BaseDTO {
    dispositionRecord?: GStandardDisp;
}