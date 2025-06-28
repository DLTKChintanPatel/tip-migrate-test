import { BaseDTO } from '../dto/baseDTO.model';
import { CaAging } from '../domain/caAging.model';
export interface CaActionHistoryListResponseDTO extends BaseDTO {
    caActionHistoryList?: CaAging[];
    caAging?: CaAging;
}