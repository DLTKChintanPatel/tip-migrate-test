import { BaseDTO } from '../dto/baseDTO.model';
import { TmClassScheduleDTO } from '../dto/tmClassScheduleDTO.model';
export interface TmClassListResponseDTO extends BaseDTO {
    tmClassScheduleDTO?: TmClassScheduleDTO[];
}