import { BaseDTO } from '../dto/baseDTO.model';
import { GtIntervalResult } from '../domain/gtIntervalResult.model';
export interface GtIntervalResultResponseListDTO extends BaseDTO {
    gtIntervalResultList?: GtIntervalResult[];
}