import { BaseDTO } from '../dto/baseDTO.model';
import { GtStdUsedResponeDTO } from '../dto/gtStdUsedResponeDTO.model';
export interface GtStdUsedResponeListDTO extends BaseDTO {
    gtStdUsedResponeList?: GtStdUsedResponeDTO[];
}