import { BaseDTO } from '../dto/baseDTO.model';
export interface SFEDashboardNcActivityDataDTO extends BaseDTO {
    ncNumber?: string;
    operatorCode?: string;
    partNumber?: string;
    author?: string;
    responsible?: string;
    dateCreated?: Date;
    workOrder?: string;
    businessUnit?: string;
    ncStatus?: string;
    taskCode?: string;
    taskPlanAssignTo?: string;
}