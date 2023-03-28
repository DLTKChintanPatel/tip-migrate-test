import { BaseDTO } from '../dto/baseDTO.model';
import { SpcPointDTO } from '../dto/spcPointDTO.model';
export interface SpcPointListResponseDTO extends BaseDTO {
    spcPointList?: SpcPointDTO[];
}