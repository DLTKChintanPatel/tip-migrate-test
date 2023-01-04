import { BaseInterface } from "../domain/baseInterface.model";
import { OperationStepBatchDTO } from "./operationStepBatchDTO.model";

export interface WorkOrderOperationStepBatchDTO extends BaseInterface {
    workOrder?: string;
    businessUnit?: string;
    batchesUnderWo?: (OperationStepBatchDTO)[];
}