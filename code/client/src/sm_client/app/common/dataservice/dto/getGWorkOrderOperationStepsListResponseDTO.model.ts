import { BaseDTO } from "./baseDTO.model";
import { FindFormGWorkOrderOperationStepsDTO } from "./findFormGWorkOrderOperationStepsDTO.model";

export interface GetGWorkOrderOperationStepsListResponseDTO extends BaseDTO {
    operationCodeList?: (FindFormGWorkOrderOperationStepsDTO)[];
    workOrderHoldStepOrder?: number;
    workOrderHoldStepOrderSub?: number;
}