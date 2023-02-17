import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnCustomElementDataDTO } from '../dto/snCustomElementDataDTO.model';
import { OperationStepBatchDTO } from '../dto/operationStepBatchDTO.model';
export interface ApplyCustomElementChangesToAllBatchInAGroupRequestDTO extends BaseRequestDTO {
    customElementsData?: SnCustomElementDataDTO[];
    loginId?: string;
    operationCode?: string;
    businessUnit?: string;
    screenName?: string;
    customDataEdited?: boolean;
    workOrderSerializable?: boolean;
    groupRecordDtos?: OperationStepBatchDTO[];
    operationTimeLapseDataPk?: number;
    opCollectionBatchNumber?: string;
    gOperationPk?: number;
    workCenter?: number;
}