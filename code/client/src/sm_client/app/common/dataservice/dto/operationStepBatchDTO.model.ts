import { BaseInterface } from "../domain/baseInterface.model";
import { SfeBatchToSerialNums } from './sfeBatchToSerialNums.model';

export interface OperationStepBatchDTO extends BaseInterface {
    stepSn?: number;
    minStepSn?: number;
    operationStatus?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    stepOrderDesc?: string;
    operationCode?: string;
    operationDesc?: string;
    qtyMfg?: number;
    gOperationPk?: number;
    opcodeRevision?: number;
    businessUnit?: string;
    auditTrailRevision?: number;  // TFS-2506375: Renamed from routeRev to match backend
    opControlManufacturing?: string;
    launchExternalType?: string;
    allowProcessPreReleaseTcm?: string;
    preventIfPriorIncomplete?: string;
    reqSfeWitness?: string;
    warnOfOpenNc?: string;
    allowProWOpennc?: string;
    minToolsRequired?: number;
    reqToolUsage?: string;
    openNcCount?: number;
    closedNcCount?: number;
    openFailchainNcCount?: number;
    manufacturingPlanRequired?: string;
    operator?: string;
    stepOrderAttachmentGrp?: number;
    reworkStep?: string;
    gworkOrderOperStepsPk?: number;

    //Group related fields
    sfeWorkOrderGroupsPk?: number;
    groupNumber?: string;
    groupQuantity?: number;
    groupStatus?: string;
    revision?: number;
    startLoginId?: string;
    stopLoginId?: string;
    startDateTime?: string;
    stopDateTime?: string;
    groupNoteMtsn?: number;
    groupNoteAttachGrp?: number;
    groupNoteText?: string;
    serialNum?: string;

    //work order related fields
    workOrder?: string;
    workOrderQty?: number;
    partNumber?: string;
    partDesc?: string;
    planNumber?: number;
    planRevision?: number;
    partRevision?: string;
    templateRouteCodeUsed?: string;
    templateRouteRevUsed?: number;
    routingNumber?: number;



    //Batches
    sfeBatchRecordsPk?: number;
    batchNumber?: string;
    batchRevision?: number;
    quantity?: number;
    status?: string;
    serialNumbersAssociatedToBatch?: (SfeBatchToSerialNums)[];

    availableQtyForStep?: number;
    lastCreatedBatchNumber?:string;
    consumedSerialPks?: number[];
}