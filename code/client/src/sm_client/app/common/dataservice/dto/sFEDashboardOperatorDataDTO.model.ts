import { BaseDTO } from '../dto/baseDTO.model';
export interface SFEDashboardOperatorDataDTO extends BaseDTO {
    operator?: string;
    operatorName?: string;
    operatorCode?: string;
    workOrder?: string;
    partNumber?: string;
    clockOn?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    duration?: number;
    standard?: number;
    timeSpentPercentage?: number;
    operationHours?: number;
    clockOff?: Date;
}