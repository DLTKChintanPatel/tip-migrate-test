import { BaseDTO } from '../dto/baseDTO.model';
import { NonconformanceListDTO } from '../dto/nonconformanceListDTO.model';
export interface NonconformanceListResponseDTO extends BaseDTO {
    nonconformanceList?: NonconformanceListDTO[];
}