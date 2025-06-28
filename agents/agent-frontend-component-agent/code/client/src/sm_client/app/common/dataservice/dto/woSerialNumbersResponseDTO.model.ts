import { BaseDTO } from '../dto/baseDTO.model';
import { SnTransCurr } from '../domain/snTransCurr.model';
export interface WoSerialNumbersResponseDTO extends BaseDTO {
    snTransCurrList?: SnTransCurr[];
}