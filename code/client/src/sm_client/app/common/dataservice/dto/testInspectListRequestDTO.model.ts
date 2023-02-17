
export interface TestInspectListRequestDTO {
    workOrder?: string;
    operationCode?: string;
    stepOrder?: string;
    stepOrderSub?: string;
    stepSn?: number;
    businessUnit?: string;
    masterBusinessUnit?: string;
    serials?: string[];
    operationCodeRevision?: number;
    loginid?: string;
    planNumber?: number;
    planRevision?: number;
    gOperationPk?: number;
    operationStatus?: string;
    qtyMfg?: number;
    goperationHistPk?: number;
}