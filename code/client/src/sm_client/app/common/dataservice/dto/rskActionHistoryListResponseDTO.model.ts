import { BaseDTO } from '../dto/baseDTO.model';
import { RskAging } from '../domain/rskAging.model';
export interface RskActionHistoryListResponseDTO extends BaseDTO {
    rskAgingList?: RskAging[];
}