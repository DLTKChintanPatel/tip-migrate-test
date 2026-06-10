
export interface DataSegmentExportDTO {
    workOrder?: string;
    partNumber?: string;
    partRev?: string;
    routingRevision?: string;  // TFS-2506375: Renamed from mrpRouteRev
    alternate?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    stepOrderDesc?: string;
    operationCode?: string;
    operationDesc?: string;
    snTransHistSnsn?: number;
    serialNum?: string;
    lotCode?: string;
    operator?: string;
    opDateTime?: string;
    workShift?: string;
    deviceId?: string;
    elementType?: string;
    elementRevision?: number;
    elementLabel?: string;
    attributes?: string;
    textVal?: string;
    numberVal?: number;
    textMtsn?: number;
    dateVal?: string;
    assetValue?: string;
    batchNumber?: string;
    stepSn?: number;
    elementId?: number;
    customDataCalcGrid?: string;
    businessUnit?: string;
    gOperationPk?: number;
    gUiElementsPk?: number;
    screenName?: string;
    opCodeRevision?: number;
    timeLapseDateTimeRowCompletionDate?: string;
    spcDataEntryText?: string;
    startTime?: string;
    endTime?: string;
    elapsedTime?: number;
    defaultSegmentLabel?: string;
}