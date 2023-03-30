import { BaseDTO } from "./baseDTO.model";


export interface DashboardQueryDTO extends BaseDTO {
     active?: boolean;
     displayType?: string;
     sqlQuery?: string;
     frequency?: string;

     lastRunTime?: Date;
     nextStartTime?: Date;
     threshold?: number;
     highAlert?: number;
     lowAlert?: number;
     emailOnHighAlert?: boolean;
     emailOnLowAlert?: boolean;
     highAlarm?: number;
     lowAlarm?: number;
     businessUnit?: string;
     lastModifiedBy?: string;
     lastModifiedDate?: Date;
     chartId?: number;
    chartName?: string;
     queryId?: number;
     itemId?: number;
    chartType?: string;
     yAxisColumn?: number;
     chartPointsToPlot?: number;
     xAxisLabel?: string;
     yAxisLabel?: string;

     gDashboardConfigWebPk?: number;
     userType?: string;
     queryType?: string;
     rStatus?: string;
     gDashboardChartPK?: number;
     aggregateFunction?: string;
     aggregateColumn?: string;

     scheduleType?: string;
     scheduleInterval?: string;
    scheduleIntervalTime?: number;
    columnList?: number[];
     description?: string;
     conditions?: Map<string, Object>[];

     trendLow?: number;
     trendHigh?: number;
     pointsToSave?: number;
     pointsToPlot?: number;
     isDefined?: string;
     drillDownTable?: string;

     highAlertNotiTemplatePk?: number;
     lowAlertNotiTemplatePk?: number;
}