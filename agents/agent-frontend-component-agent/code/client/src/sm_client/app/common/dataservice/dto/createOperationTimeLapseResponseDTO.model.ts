import { BaseDTO } from '../dto/baseDTO.model';
import { OperationTimeLapseData } from '../domain/operationTimeLapseData.model';
export interface CreateOperationTimeLapseResponseDTO extends BaseDTO {
    timeLapseEventData?: OperationTimeLapseData[];
}