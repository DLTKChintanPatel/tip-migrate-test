import { BaseDTO } from '../dto/baseDTO.model';
import { FmeListResultDTO } from '../dto/fmeListResultDTO.model';
export interface FmeListResponseDTO extends BaseDTO {
    fmeResultDTOList?: FmeListResultDTO[];
}