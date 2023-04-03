import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DashboardUserTrendInsertRequestDTO extends BaseRequestDTO {
    loginid?: string;
    displayOrder?: number;
    itemId?: number;
    emailOnAlertHigh?: string;
    emailOnAlertLow?: string;
    emailSent?: string;
}