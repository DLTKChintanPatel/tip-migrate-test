import { BaseRequestDTO } from "./baseRequestDTO.model";
import { TmWorkShift } from '../domain/tmWorkShift.model';

export interface WorkShiftUpdateRequestDTO extends BaseRequestDTO {
    workShiftRecord?: TmWorkShift;
    isNew?: boolean;
    reactivate?: boolean;
}