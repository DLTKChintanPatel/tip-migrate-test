import { BaseDTO } from '../dto/baseDTO.model';
import { NcAging } from '../domain/ncAging.model';
export interface NcActionHistoryResponseDTO extends BaseDTO {
    ncActionHistoryList?: NcAging[];
    ncAging?: NcAging;
}