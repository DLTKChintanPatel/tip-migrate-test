import { BaseDTO } from '../dto/baseDTO.model';
export interface WitnessCompletionResponseDTO extends BaseDTO {
    success?: boolean;
    isOperationStatusChanged?: boolean;
    changedOperationStatus?: string;
}