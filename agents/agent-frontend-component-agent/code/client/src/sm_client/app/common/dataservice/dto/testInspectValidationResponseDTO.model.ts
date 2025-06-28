import { BaseDTO } from '../dto/baseDTO.model';
import { WorkOrderOperationsResponseDTO } from '../dto/workOrderOperationsResponseDTO.model';
export interface TestInspectValidationResponseDTO extends BaseDTO {
    validated?: boolean;
    askToContinue?: boolean;
    createNc?: boolean;
    failedSerialNumList?: string[];
    workOrderOperationsList?: WorkOrderOperationsResponseDTO[];
    toolsValidationFail?: boolean;
    failedFields?: string[];
    validationTypeOfFailure?: string;
}