import { GStandardClosure } from '../domain/gStandardClosure.model';
import { BaseDTO } from './baseDTO.model';

export interface StandardClosureListResponseDTO extends BaseDTO {
    closureRecordList?: (GStandardClosure)[];
}