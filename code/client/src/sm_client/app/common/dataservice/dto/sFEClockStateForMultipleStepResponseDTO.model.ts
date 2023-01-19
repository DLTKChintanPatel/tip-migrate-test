import { BaseDTO } from '../dto/baseDTO.model';
import { SFEClockDTO } from '../dto/sFEClockDTO.model';
export interface SFEClockStateForMultipleStepResponseDTO extends BaseDTO {
    sfeClockStateForMultipleStepList?: SFEClockDTO[];
}