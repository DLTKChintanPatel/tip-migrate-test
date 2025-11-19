import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface UpdateWorkOrderOperationStepsRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    operationStatus?: string;
    operationCode?: string;
    whoModifiedStep?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    auditTrailRevision?: number;
    mfgQty?: number;
    partNumber?: string;
    partRevision?: string;
    dateCodeQuantity?: number;
    hostOrganization?: string;
    overrideBy?: string;
    overrideComment?: string;
    overrideAttachmentGrp?: number;
    storedUID?: string;
    concatenatedUID?: string;
    heatCode?: string;
    dateCode?: string;
    lotCode?: string;
    traceCode?: string;
    qtyAccepted?: number;
    altOperation?: string;
    fromHost?: string;
    isStepReversedFromComplete?: string;
    mfgPercentageCmplt?: number;
}
