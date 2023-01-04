export class ExternalClockData {
     externalClockDataPk?: number;
     loginid?: string;
     businessUnit?: string;
     transactType?: string;
     timeChargeType?: string;
     eventOffline?: string;
     clockInOutTime?: Date;
     buTimeZone?: string;
     laborType?: string;
     orgId?: string;
     workOrder?: string;
     workCenter?: string;
     stepOrder?: number;
     stepOrderSub?: number;
     clockedOut?: string;
     RStatus?: string;
     errorMsg?: string;

     // Non-DB field
     errorMsgStr?: string;
}
