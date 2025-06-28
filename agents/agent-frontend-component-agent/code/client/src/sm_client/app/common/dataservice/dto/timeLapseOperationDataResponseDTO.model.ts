import { BaseDTO } from '../dto/baseDTO.model';
import { TimeLapseOperationDataRowDTO } from '../dto/timeLapseOperationDataRowDTO.model';
export interface TimeLapseOperationDataResponseDTO extends BaseDTO {
    dateTimeRow?: TimeLapseOperationDataRowDTO;
    gridRows?: TimeLapseOperationDataRowDTO[];
    completionDate?: string;
    attribute?: string;
    gOperationPk?: number;
    gUiElementsPk?: number;
    batchNumber?: string;
    opCollectionBatchNumber?: string;
}