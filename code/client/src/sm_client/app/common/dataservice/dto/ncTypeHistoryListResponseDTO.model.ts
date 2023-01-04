import { BaseDTO } from '../dto/baseDTO.model';
import { NcTypeHist } from '../domain/ncTypeHist.model';
export interface NcTypeHistoryListResponseDTO extends BaseDTO {
    ncTypeHistList?: NcTypeHist[];
}