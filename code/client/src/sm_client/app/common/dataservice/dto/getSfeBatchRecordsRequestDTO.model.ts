import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TimeLapseOperationDataRequestDTO } from '../dto/timeLapseOperationDataRequestDTO.model';
export interface GetSfeBatchRecordsRequestDTO extends BaseRequestDTO {
    snsn?: number;
    businessUnit?: string;
    workOrderSerializable?: boolean;
    groupNumber?: string;
    serialNumForGroup?: string;
    timeLapseElemInfo?: TimeLapseOperationDataRequestDTO;
    moduleFk?: number;
    moduleRev?: number;
    moduleName?: string;
}