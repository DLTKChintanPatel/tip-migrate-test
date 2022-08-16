import { BaseDTO } from '../dto/baseDTO.model';
import { NonconformanceDTO } from '../dto/nonconformanceDTO.model';
import { Nonconform } from '../domain/nonconform.model';
export interface NonconformSplitTraceResponseDTO extends BaseDTO {
    nonconformanceDTO?: NonconformanceDTO;
    createdNC?: Nonconform[];
}