import { BaseDTO } from '../dto/baseDTO.model';
import { TimeLapseOperationDataForAllBatchesResponseDTO } from '../dto/timeLapseOperationDataForAllBatchesResponseDTO.model';
import { NonCompletableOpStepBatchDTO } from '../dto/nonCompletableOpStepBatchDTO.model';
export interface TimeLapseWarningDataResponseDTO extends BaseDTO {
    timeLapseEventsData?: TimeLapseOperationDataForAllBatchesResponseDTO[];
    currentDate?: string;
    showTimeLapseWarning?: boolean;
    nonCompletableTimeLapseOpStepKeys?: NonCompletableOpStepBatchDTO[];
}