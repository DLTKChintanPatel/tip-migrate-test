import { BaseDTO } from "./baseDTO.model";
import { TmWorkShift } from '../domain/tmWorkShift.model';

export interface WorkShiftListResponseDTO extends BaseDTO {
    workShiftList?: (TmWorkShift) [];
    message?: string;
    messageType?: string;
}