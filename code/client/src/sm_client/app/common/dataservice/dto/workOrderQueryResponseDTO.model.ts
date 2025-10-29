import { BaseDTO } from '../dto/baseDTO.model';
import { WorkOrderQueryResult } from '../dto/workOrderQueryResult.model';
export interface WorkOrderQueryResponseDTO extends BaseDTO {
    workOrderQueryResult?: WorkOrderQueryResult[];
    message?: string;
    totalCount: number;
}