import { BaseDTO } from '../dto/baseDTO.model';
export interface SnLogEventSummaryDTO extends BaseDTO {
    snLogEventSummaryPk?: number;
    partNumber?: string;
    serialNumber?: string;
    currentIntervalHours?: number;
    totalIntervalHours?: number;
    currentIntervalUse?: number;
    totalIntervalUse?: number;
    businessUnit?: string;
    RStatus?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    partDesc?: string;
    traceBySerialNumber?: string;
    partPlanner?: string;
    commRefNum?: string;
    prodGroup?: string;
    intervalControlledItem?: string;
}