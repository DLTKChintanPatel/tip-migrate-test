import { BaseDTO } from '../dto/baseDTO.model';
import { GtStdUsedRequestDTO } from './gtStdUsedRequestDTO.model';
export interface GtStdUsedRequestListDTO extends BaseDTO {
    toolNum?: string;
    businessUnit?: string;
    gtStdUsedRequestList?: GtStdUsedRequestDTO[];
}