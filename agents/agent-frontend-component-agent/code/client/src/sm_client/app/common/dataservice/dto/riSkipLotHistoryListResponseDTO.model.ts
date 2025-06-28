import { BaseDTO } from '../dto/baseDTO.model';
import { RiSkipLotHist } from '../domain/riSkipLotHist.model';
export interface RiSkipLotHistoryListResponseDTO extends BaseDTO {
    riSkipLotHistList?: RiSkipLotHist[];
}