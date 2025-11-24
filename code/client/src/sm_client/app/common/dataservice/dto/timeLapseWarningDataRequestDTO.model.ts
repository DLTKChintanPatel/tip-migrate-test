import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TimeLapseWarningDataRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    auditTrailRevision?: number;
    moduleName?: string;
    snsn?: number;
    operationStepPk?: number;
}