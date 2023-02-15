import { BaseDTO } from '../dto/baseDTO.model';
import { SFEWorkOrderDTO } from '../dto/sFEWorkOrderDTO.model';
import { WorkOrderOperationStepBatchDTO } from '../dto/workOrderOperationStepBatchDTO.model';
import { SfeMaterialAllocationDTO } from '../dto/sfeMaterialAllocationDTO.model';
export interface SFEWorkOrderListResponseDTO extends BaseDTO {
    list?: SFEWorkOrderDTO[];
    customDataFields?: Map<String,;
    workOrderBatchs?: WorkOrderOperationStepBatchDTO[];
    sfeMaterialAllocationList?: SfeMaterialAllocationDTO[];
}