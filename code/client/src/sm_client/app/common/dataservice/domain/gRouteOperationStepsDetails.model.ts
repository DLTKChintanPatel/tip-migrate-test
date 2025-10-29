import { BaseInterface } from "./baseInterface.model";

export interface GRouteOperationStepsDetails extends BaseInterface {
    stepOrder?: number;
    stepOrderDesc?: string;
    stepOrderSub?: number;
    operationCode?: string;
    operationDesc?: string;
    launchExternalType?: string;
    opControlInspection?: string;
    opControlManufacturing?: string;
    opControlOsp?: string;
    opcodeRevision?: number;
    reworkStep?: string;
    altOperation?: string;
    fromHost?: string;
    routingSequenceId?: number;
    routeNumber?: number;
    operationHours?: number;
    businessUnit?: string;
    commonOperation?: string;
    reworkType?: string;
    deptCode?: string;
    workCenter?: string;
    priorityOverrideType?: string;
    routingRevision?: string;
    alternate?: string;
    alternateGrp?: number;
    isWas?: string;
    deleted?: boolean;
    preventIfPriorIncomplete?: string;
    GOperationHistPk?: number;
}