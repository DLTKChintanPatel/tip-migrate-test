import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { OperationTimeLapseData } from '../domain/operationTimeLapseData.model';
export interface CreateOperationTimeLapseRequestDTO extends BaseRequestDTO {
    timeLapseEventData?: OperationTimeLapseData[];
}