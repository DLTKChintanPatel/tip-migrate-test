import { BaseDTO } from '../dto/baseDTO.model';
export interface TestInspectSaveResponseDTO extends BaseDTO {
    failureSn?: number;
    failureGrouping?: number;
    woCloseVerificationMsg?: string;
    allOpStepsCompleted?: boolean;
}