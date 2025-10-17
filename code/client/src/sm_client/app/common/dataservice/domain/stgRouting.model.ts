import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgRouting extends StgMasterBase {
    routeCodeId?: number;
    routeCode?: string;
    operationCode?: string;
    workOrder?: string;
    routingRevision?: string;  // TFS-2506375: Renamed from mrpRouteRev
    routeDesc?: string;
    supersedePrev?: string;
    stepOrder?: number;
    operationDesc?: string;
    operationRemarks?: string;
    workCenter?: string;
    operationStatus?: string;
    deptCode?: string;
    reworkType?: string;
    processCode?: string;
    toolNum?: string;
    priorityOverrideType?: string;
    skillLevel?: string;
    launchExternalType?: string;
    whoModified?: string;
    dateModified?: Date;
    stepOrderDesc?: string;
    altOperation?: string;
    opControlInspection?: string;
    opControlManufacturing?: string;
    opControlOsp?: string;
    typeRecord?: string;
    routeReleased?: string;
    routeType?: string;
    routingSequenceId?: number;
    alternate?: string;
    stepOrderSub?: number;
    routeNumber?: number;
    operationHours?: number;
}