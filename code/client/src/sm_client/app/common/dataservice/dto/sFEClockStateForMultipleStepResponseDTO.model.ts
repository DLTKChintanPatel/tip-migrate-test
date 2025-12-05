import { BaseDTO } from '../dto/baseDTO.model';
import { SFEClockDTO } from '../dto/sfeClockDTO.model';
export interface SFEClockStateForMultipleStepResponseDTO extends BaseDTO {
    sfeClockStateForMultipleStepList?: SFEClockDTO[];
}