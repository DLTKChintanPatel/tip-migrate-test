import { BaseDTO } from '../dto/baseDTO.model';
import { GtResultToolUsageHist } from '../domain/gtResultToolUsageHist.model';
export interface GtResultToolUsageHistResponseDTO extends BaseDTO {
    gtResultToolUsageHistList?: GtResultToolUsageHist[];
}