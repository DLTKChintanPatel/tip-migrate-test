import { BaseDTO } from '../dto/baseDTO.model';
export interface WoOperationStepCompletionQtyUpdateResponseDTO extends BaseDTO {
    isWorkOrderComplete?: boolean;
    isStepComplete?: boolean;
    woCloseVerificationMsg?: string;
}