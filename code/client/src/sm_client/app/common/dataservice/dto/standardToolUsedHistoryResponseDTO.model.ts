import { BaseDTO } from '../dto/baseDTO.model';
import { StandardToolUsedHistoryObj } from '../dto/standardToolUsedHistoryObj.model';
export interface StandardToolUsedHistoryResponseDTO extends BaseDTO {
    standardToolUsedHistoryList?: StandardToolUsedHistoryObj[];
}