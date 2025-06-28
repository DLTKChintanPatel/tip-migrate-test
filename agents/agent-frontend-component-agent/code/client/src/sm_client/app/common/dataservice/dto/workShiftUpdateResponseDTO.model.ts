import { BaseDTO } from './baseDTO.model';
import { TmWorkShift } from '../domain/tmWorkShift.model';

export interface WorkShiftUpdateResponseDTO extends BaseDTO {
    workShiftRecord?: TmWorkShift;
}