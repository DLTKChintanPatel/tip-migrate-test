import { BaseDTO } from '../dto/baseDTO.model';
export interface DefaultDashboardNotificationTemplateDTO extends BaseDTO {
    highAlertNotiTemplatePk?: number;
    lowAlertNotiTemplatePk?: number;
    highAlertNotiTemplate?: string;
    lowAlertNotiTemplate?: string;
}