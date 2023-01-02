import { BaseDTO } from '../dto/baseDTO.model';
import { NonconformanceDTO } from '../dto/nonconformanceDTO.model';
export interface CreateMultiNcDTO extends BaseDTO {
    ncList?: NonconformanceDTO[];
}