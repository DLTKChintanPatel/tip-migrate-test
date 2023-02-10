import { BaseDTO } from '../dto/baseDTO.model';
import { ChAging } from '../domain/chAging.model';
export interface ChActionHistoryResponseDTO extends BaseDTO {
    chActionHistoryList?: ChAging[];
}