import { BaseDTO } from '../dto/baseDTO.model';
export interface TimeLapseOperationDataForAllBatchesResponseDTO extends BaseDTO {
    timeLapseOperationDataList?: List;
    attribute?: string;
    gOperationPk?: number;
    gUiElementsPk?: number;
    timeLapseBatchSelectList?: List;
}