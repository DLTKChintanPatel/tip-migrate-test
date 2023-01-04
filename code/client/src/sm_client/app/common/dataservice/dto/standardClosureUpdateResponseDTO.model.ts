import { GStandardClosure } from '../domain/gStandardClosure.model';
import { BaseDTO } from './baseDTO.model';

export interface StandardClosureUpdateResponseDTO extends BaseDTO {
    closureRecord?: GStandardClosure;
}