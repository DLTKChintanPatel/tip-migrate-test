import { BaseDTO } from '../dto/baseDTO.model';
import { NonconformanceDispositionManagerDTO } from '../dto/nonconformanceDispositionManagerDTO.model';
export interface DispositionManagerResponseDTO extends BaseDTO {
    dispositionManagerList?: NonconformanceDispositionManagerDTO[];
}