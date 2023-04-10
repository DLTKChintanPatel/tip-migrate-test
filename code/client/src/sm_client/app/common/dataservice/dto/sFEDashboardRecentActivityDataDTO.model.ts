import { BaseDTO } from '../dto/baseDTO.model';
export interface SFEDashboardRecentActivityDataDTO extends BaseDTO {
    operator?: string;
    operatorCode?: string;
    clockOn?: string;
    clockOff?: string;
    workOrder?: string;
    stepOrder?: number;
    duration?: number;
    standard?: number;
    timeSpentPercentage?: number;
    operationHours?: number;
    businessUnit?: string;
}