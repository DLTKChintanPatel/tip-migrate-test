import { BaseDTO } from '../dto/baseDTO.model';
import { RiResultToolUsageHist } from '../domain/riResultToolUsageHist.model';
export interface RiResultToolUsageHistResponseDTO extends BaseDTO {
    riResultToolUsageHistList?: RiResultToolUsageHist[];
}