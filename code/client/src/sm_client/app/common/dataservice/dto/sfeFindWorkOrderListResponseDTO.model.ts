import { BaseDTO } from "./baseDTO.model";
import { CustomDataFieldDTO } from './customDataFieldDTO.model';
import { SfeMaterialAllocationDTO } from "./sfeMaterialAllocationDTO.model";
import { SfeWorkOrderDTO } from "./sfeWorkOrderDTO.model";
import { WorkOrderOperationStepBatchDTO } from "./workOrderOperationStepBatchDTO.model";

export interface SfeFindWorkOrderListResponseDTO extends BaseDTO {
    list?: (SfeWorkOrderDTO)[];
    customDataFields?: Map<string, CustomDataFieldDTO>;
    workOrderBatchs?: (WorkOrderOperationStepBatchDTO)[];
    sfeMaterialAllocationList?: (SfeMaterialAllocationDTO)[];
}