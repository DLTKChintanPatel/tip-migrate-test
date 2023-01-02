import { BaseDTO } from '../dto/baseDTO.model';
import { GStandardClosure } from '../domain/gStandardClosure.model';
export interface StandardClosureResponseDTO extends BaseDTO {
    standardClosure?: GStandardClosure[];
}