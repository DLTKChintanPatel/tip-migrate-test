import { BaseInterface } from "../domain/baseInterface.model";

export interface FindFormGWorkOrderOperationStepsDTO extends BaseInterface {
    stepOrder?: number;
    stepOrderSub?: number;
    operationCode?: string;
    operationDesc?: string;
    businessUnit?: string;
    workOrder?: string;

    //additional fields
    auditTrailRevision?: number;  // TFS-2506375: Renamed from routeRev
    operationStatus?: string;
    GOperationHistPk?: number;
}