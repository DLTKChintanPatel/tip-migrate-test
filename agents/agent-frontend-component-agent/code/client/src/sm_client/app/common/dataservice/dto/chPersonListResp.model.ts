import { BaseDTO } from '../dto/baseDTO.model';
import { ChPersonListResponseDTO } from '../dto/chPersonListResponseDTO.model';
export interface ChPersonListResp extends BaseDTO {
    chPersonList?: ChPersonListResponseDTO[];
}