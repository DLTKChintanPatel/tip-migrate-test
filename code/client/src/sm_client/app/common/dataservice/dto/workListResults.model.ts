import { BaseDTO } from '../dto/baseDTO.model';
import { WorkListRouting } from '../dto/workListRouting.model';
export interface WorkListResults extends BaseDTO {
    workOrder?: string;
    partNumber?: string;
    workOrderStatus?: string;
    partHeld?: string;
    openNc?: string;
    partRevision?: string;
    project?: string;
    orderQty?: number;
    dateCompletionScheduled?: string;
    workListRouting?: WorkListRouting[];
}