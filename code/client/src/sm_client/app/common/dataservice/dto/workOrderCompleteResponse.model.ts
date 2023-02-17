import { BaseDTO } from "./baseDTO.model";

export interface WorkOrderCompleteResponse extends BaseDTO {
    canClose?: string;
    results?: string[];
    changeOperationStatusToS?: boolean;
}
