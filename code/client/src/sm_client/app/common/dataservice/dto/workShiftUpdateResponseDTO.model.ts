import { BaseRequestDTO } from "./baseRequestDTO.model";
import { TmWorkShift } from '../domain/tmWorkShift.model';

export interface WorkShiftUpdateResponseDTO extends BaseRequestDTO {
    workShiftRecord?: TmWorkShift;
    message?: string;
    messageType?: string;
}