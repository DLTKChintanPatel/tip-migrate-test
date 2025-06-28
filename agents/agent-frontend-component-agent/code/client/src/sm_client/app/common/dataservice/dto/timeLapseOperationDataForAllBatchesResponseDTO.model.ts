import { BaseDTO } from '../dto/baseDTO.model';
import { TimeLapseBatchSelectListRecordDTO } from './timeLapseBatchSelectListRecordDTO.model';
import { TimeLapseOperationDataResponseDTO } from './timeLapseOperationDataResponseDTO.model';
export interface TimeLapseOperationDataForAllBatchesResponseDTO extends BaseDTO {
    timeLapseOperationDataList?: TimeLapseOperationDataResponseDTO[];
    attribute?: string;
    gOperationPk?: number;
    gUiElementsPk?: number;
    timeLapseBatchSelectList?: TimeLapseBatchSelectListRecordDTO[];
}