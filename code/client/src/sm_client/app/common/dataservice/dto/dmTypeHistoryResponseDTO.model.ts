import { BaseDTO } from '../dto/baseDTO.model';
import { DmTypeHist } from '../domain/dmTypeHist.model';
import { DmTypeExtHist } from '../domain/dmTypeExtHist.model';
export interface DmTypeHistoryResponseDTO extends BaseDTO {
    dmTypeHistList?: DmTypeHist[];
    dmTypeExtHistList?: DmTypeExtHist[];
}