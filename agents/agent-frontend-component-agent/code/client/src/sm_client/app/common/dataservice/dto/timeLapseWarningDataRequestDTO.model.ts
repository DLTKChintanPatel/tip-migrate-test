import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TimeLapseWarningDataRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    routeRev?: number;
    moduleName?: string;
    snsn?: number;
    operationStepPk?: number;
}