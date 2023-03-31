
export interface DashboardTrendDataDTO {
    displayOrder?: number;
    description?: string;
    alertHigh?: number;
    alertLow?: number;
    alarmHigh?: number;
    alarmLow?: number;
    slope?: number;
    trendHigh?: number;
    trendLow?: number;
    drillDownTable?: string;
    loginid?: string;
    itemId?: number;
    value?: number;
    gDashboardValueWebPk?: number;
    gDashboardUserWebPk?: number;
    isDefined?: string;
    emailOnAlertHigh?: string;
    emailOnAlertLow?: string;
    emailSent?: string;
}