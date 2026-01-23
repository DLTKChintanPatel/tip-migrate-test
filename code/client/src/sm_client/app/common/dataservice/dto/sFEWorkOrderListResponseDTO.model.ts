import { BaseDTO } from '../dto/baseDTO.model';
import { SfeWorkOrderDTO } from '../dto/sfeWorkOrderDTO.model';
import { WorkOrderOperationStepBatchDTO } from '../dto/workOrderOperationStepBatchDTO.model';
import { SfeMaterialAllocationDTO } from '../dto/sfeMaterialAllocationDTO.model';
import { CustomDataFieldDTO } from './customDataFieldDTO.model';
export interface SFEWorkOrderListResponseDTO extends BaseDTO {
    list?: SfeWorkOrderDTO[];
    customDataFields?: { [key: string]: CustomDataFieldDTO };
    workOrderBatchs?: WorkOrderOperationStepBatchDTO[];
    sfeMaterialAllocationList?: SfeMaterialAllocationDTO[];
    totalCount?: number;
}