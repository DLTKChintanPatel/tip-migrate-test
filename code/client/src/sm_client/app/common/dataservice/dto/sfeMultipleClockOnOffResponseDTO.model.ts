import { BaseDTO } from '../dto/baseDTO.model';
import { SfeClockOnOffResponseDTO } from '../dto/sfeClockOnOffResponseDTO.model';
export interface SfeMultipleClockOnOffResponseDTO extends BaseDTO {
     sfeClockMultipleOnOffDataList?: SfeClockOnOffResponseDTO[];
}