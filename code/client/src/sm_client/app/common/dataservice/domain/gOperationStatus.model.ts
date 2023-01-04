import { BaseInterface } from "./baseInterface.model";

export class GOperationStatus implements BaseInterface {
    gOperationStatusPk?: number;
    statusCode?: string;
    statusCodeDesc?: string;
    riComplete?: string;
    ipComplete?: string;
    gtComplete?: string;
    amComplete?: string;
    businessUnit?: string;
    appliesToAm?: string;
    appliesToGt?: string;
    appliesToIp?: string;
    appliesToRi?: string;
    excludeCriteriaReportsAm?: string;
    excludeCriteriaReportsGt?: string;
    excludeCriteriaReportsIp?: string;
    excludeCriteriaReportsRi?: string;
    suppressCriteriaMeasureAm?: string;
    suppressCriteriaMeasureGt?: string;
    suppressCriteriaMeasureIp?: string;
    suppressCriteriaMeasureRi?: string;
    RStatus?: string;
    whoModified?: string;
    dateModified?: Date;
    revision?: number;

    constructor(record: any = null) {
         this.gOperationStatusPk = record?.gOperationStatusPk;
         this.statusCode = record?.statusCode;
         this.statusCodeDesc = record?.statusCodeDesc;
         this.riComplete = record?.riComplete;
         this.ipComplete = record?.ipComplete;
         this.gtComplete = record?.gtComplete;
         this.amComplete = record?.amComplete;
         this.businessUnit = record?.businessUnit;
         this.appliesToAm = record?.appliesToAm;
         this.appliesToGt = record?.appliesToGt;
         this.appliesToIp = record?.appliesToIp;
         this.appliesToRi = record?.appliesToRi;
         this.excludeCriteriaReportsAm = record?.excludeCriteriaReportsAm;
         this.excludeCriteriaReportsGt = record?.excludeCriteriaReportsGt;
         this.excludeCriteriaReportsIp = record?.excludeCriteriaReportsIp;
         this.excludeCriteriaReportsRi = record?.excludeCriteriaReportsRi;
         this.suppressCriteriaMeasureAm = record?.suppressCriteriaMeasureAm;
         this.suppressCriteriaMeasureGt = record?.suppressCriteriaMeasureGt;
         this.suppressCriteriaMeasureIp = record?.suppressCriteriaMeasureIp;
         this.suppressCriteriaMeasureRi = record?.suppressCriteriaMeasureRi;
         this.RStatus = record?.RStatus;
         this.whoModified = record?.whoModified;
         this.dateModified = record?.dateModified;
         this.revision = record?.revision;
    }
}