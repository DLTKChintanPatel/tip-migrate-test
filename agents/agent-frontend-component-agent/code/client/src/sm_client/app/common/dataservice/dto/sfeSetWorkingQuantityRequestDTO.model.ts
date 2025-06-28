import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SfeSetWorkingQuantityBatchCreateInfoDTO } from '../dto/sfeSetWorkingQuantityBatchCreateInfoDTO.model';
export interface SfeSetWorkingQuantityRequestDTO extends BaseRequestDTO {
    batchCreateInfoList?: SfeSetWorkingQuantityBatchCreateInfoDTO[];
    groupNumber?: string;
}