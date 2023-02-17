import { BaseDTO } from '../dto/baseDTO.model';
import { SfeClockSubDTO } from '../dto/sfeClockSubDTO.model';
export interface GetSfeMultipleOperarionClockWarningDataResponseDTO extends BaseDTO {
    sfeClockData?: SfeClockSubDTO[];
}