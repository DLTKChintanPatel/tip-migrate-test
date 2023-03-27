import { BaseInterface } from "../domain/baseInterface.model";

export interface TimeLapseOperationDataRowDTO extends BaseInterface {
    operationTimeLapseDataPk?: number;
    gUiElementsPk?: number;
    segmentName?: string;
    segmentType?: string;
    attributes?: string;
    gOperationPk?: number;
    operationCode?: string;
    stepOrder?: number;
    subStepOrder?: number;
    batchNumber?: string;
    opCollectionBatchNumber?: string;
}