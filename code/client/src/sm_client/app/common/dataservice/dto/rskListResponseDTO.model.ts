import { BaseDTO } from '../dto/baseDTO.model';
import { RskListResultDTO } from '../dto/rskListResultDTO.model';
export interface RskListResponseDTO extends BaseDTO {
    rskResultDTOList?: RskListResultDTO[];
}