import { BaseDTO } from '../dto/baseDTO.model';
import { FmeAging } from '../domain/fmeAging.model';
export interface FmeActionHistoryListResponseDTO extends BaseDTO {
    fmeAgingList?: FmeAging[];
}