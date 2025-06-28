import { BaseInterface } from "../domain/baseInterface.model";

export interface FindFormGWorkOrderOperationStepsDTO extends BaseInterface {
    stepOrder?: number;
    stepOrderSub?: number;
    operationCode?: string;
    operationDesc?: string;
    businessUnit?: string;
    workOrder?: string;

    //additional fields
    routeRev?: number;
    operationStatus?: string;
    GOperationHistPk?: number;
}