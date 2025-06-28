import { StgBase } from '../domain/stgBase.model';
export interface StgWorkOrderOperationSteps extends StgBase {
    workOrderOperationStepsId?: number;
    workOrderRouteHeaderId?: number;
    stepOrder?: number;
    stepOrderDesc?: string;
    operationCode?: string;
    workCenter?: string;
    operationStatus?: string;
    deptCode?: string;
    reworkType?: string;
    processCode?: string;
    toolNum?: string;
    priorityOverrideType?: string;
    skillLevel?: string;
    launchExternalType?: string;
    operationRemarksClob?: string;
    operationRemarks?: string;
    altOperation?: string;
    operationDesc?: string;
    opControlInspection?: string;
    opControlManufacturing?: string;
    opControlOsp?: string;
    hostLastImportDate?: Date;
    stepOrderSub?: number;
    operationHours?: number;
}