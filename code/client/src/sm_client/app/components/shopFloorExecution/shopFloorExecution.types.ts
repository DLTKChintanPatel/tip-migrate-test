import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular"
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types"
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { WorkOrderOperationsResponseDTO } from "src/sm_client/app/common/dataservice/dto/workOrderOperationsResponseDTO.model";
import { SFETraceableItemDTO } from "src/sm_client/app/common/dataservice/dto/sFETraceableItemDTO.model";
import { SfeWorkOrderDTO } from "src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model";
import { GOperation } from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { OpCritRequiredTools } from "src/sm_client/app/common/dataservice/domain/opCritRequiredTools.model";
import { TimeLapseOperationDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRequestDTO.model";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { MaterialAllocationDTO } from "src/sm_client/app/common/dataservice/dto/materialAllocationDTO.model";
import DataSource from "devextreme/data/data_source";
import { WorkOrderOperationStepBatchDTO } from "src/sm_client/app/common/dataservice/dto/workOrderOperationStepBatchDTO.model";
import { SfeMaterialAllocationDTO } from "src/sm_client/app/common/dataservice/dto/sfeMaterialAllocationDTO.model";
import { Subscription } from "rxjs";
import { TipBooleanType } from "../../types/tipBasicTypes";
import { MachineRetrievalMethods } from "./shopFloorExecution.enums";
import { SnTransactMaterialGridDataDTO } from "src/sm_client/app/common/dataservice/dto/snTransactMaterialGridDataDTO.model";
import { GLotTransactMaterialGridDataDTO } from "src/sm_client/app/common/dataservice/dto/gLotTransactMaterialGridDataDTO.model";
import { SfeBatchRecords } from "src/sm_client/app/common/dataservice/domain/sfeBatchRecords.model";
import { TimeLapseOperationDataRowDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRowDTO.model";
import { SnCustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/snCustomElementDataDTO.model";
import { SFEInstructionDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataResponseDTO.model";
import { GUiCustomRecords } from "src/sm_client/app/common/dataservice/domain/gUiCustomRecords.model";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GWorkOrderOperationSteps } from "src/sm_client/app/common/dataservice/domain/gWorkOrderOperationSteps.model";
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import { WOIPRecordsDTO } from "src/sm_client/app/common/dataservice/dto/wOIPRecordsDTO.model";
import { WOTIRecordsDTO } from "src/sm_client/app/common/dataservice/dto/wOTIRecordsDTO.model";
import { LowerLevelResponseDTO } from "src/sm_client/app/common/dataservice/dto/lowerLevelResponseDTO.model";
import { TimeLapseBatchSelectListRecordDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseBatchSelectListRecordDTO.model";
import { TipSfeQueryBuilderModuleType } from "src/sm_client/app/components/tipBasicComponents/sfe-query-builder/sfe-query-builder.types"
import { TCMAllocationStatusDTO } from "src/sm_client/app/common/dataservice/dto/tcmAllocationStatusDTO.model";
import { TestInspectCreateSetupResponseDTO } from "src/sm_client/app/common/dataservice/dto/testInspectCreateSetupResponseDTO.model";
import { TcmInventory } from "src/sm_client/app/common/dataservice/domain/tcmInventory.model";
import { QueryBuilderQueryType } from "../tipBasicComponents/query-builder/query-builder.types";

export type SfeListInfo<T> = {
    "queryType"?: TipSfeQueryBuilderModuleType,
    "query"?: string,
    "gridConfig"?: TipGridConfig<T>,    
    "gridData"?: T[],   
    "gridContainer"?: string,
    "genericName"?: GRID_CONTAINERS_GENERIC_NAMES,
    "showRouteOperations"?: boolean,
    "lastQuery"?: QueryBuilderQueryType,
    "gridHelper"?: GridHelper,
    "woBatches"?: WorkOrderOperationStepBatchDTO[],
    "sfeMaterialAllocationList"?: SfeMaterialAllocationDTO[],
    "intervals"?: Subscription[]
}

export type ListQueryType = {
    "loadFunction": Function,
    "refreshFunction": Function,
    "context": any
}

export interface ShopFloorWorkOrderStep extends WorkOrderOperationsResponseDTO {
    
}

export interface SfeTimeLapseOperationDataRowDTO extends TimeLapseOperationDataRowDTO {
    completionDate?: Date;
}

export interface ShopFloorOperationInfo {
    woOperationStepRecord?: ShopFloorWorkOrderStep;
    isOperationReadOnly?: boolean;
    operation?: GOperation;
    hasBeenOverridden?: boolean;
    isOperationNotesReadOnly?: boolean;
    isOperationEditable?: boolean;
    overrideComments?: string;
    overrideAttachmentGrp?: number;
    isActionItemsReadOnly?: boolean;
}

export type ShopFloorWorkOrderItem = SfeWorkOrderDTO & SFETraceableItemDTO & {

}

export type GroupManagementCompletionStatus = {
    stepSn?: number,
    status?: string,
    warningMsg?: string,
    failureMsg?: string,
    sfeWorkOrderGroupsPk?: number,
    skipWorkOrderSpecificInfoFromFailMsg?: boolean
}

export interface OpCritRequiredToolsExtended extends OpCritRequiredTools {
    req_satisfied?: boolean;
}

export type DataCaptureLevel = "P" | "O";

export interface TimeLapseGridFetchInfo extends TimeLapseOperationDataRequestDTO {
    timeLapseElemIdx?: number;
}

export type FailedValidation = {customElement: SfeTipQaUiElement, batchRecord: SfeBatchRecords};

export type SfeTipQaUiElement = Omit<TipQaUiElement, "subElements"> & {
    addedToCustomDTO?: boolean;
    isReadOnlyOrig?: boolean;
    ovenAutoclaveNeeded?: string;
    requireInventoryItems?: string;
    promptInvItemNumberGridData?: MaterialAllocationDTO[];
    dateTimeRow?: any;
    dataCaptureLevel?: DataCaptureLevel;
    elementId?: number;
    gridGenerated?: boolean;
    dataFetched?: boolean;
    method?: string;
    customGrid?: any[];
    required?: boolean|TipBooleanType;
    previousValue?: any;
    recordAssetGroupsGrid?: any[];
    spcDataEntryCanEdit?: boolean;
    machineDataRetrievalMethod?: MachineRetrievalMethods;
    machineDataDeviceId?: string;
    machineDataTestName?: string;
    machineCapable?: TipBooleanType;
    selectedRowIndex?: number;
    samplesLeft?: number;
    disableStartTime?: boolean;
    snSpecInstructionsPk?: number;
    toleranceValidation?: string;
    ovenAutoclave?: string;
    subElements?: SfeTipQaUiElement[];
    machineEventName?: string;
    acceptPolingValueEventName?: string;
    lastTypedValue?: string;  // Stores last typed value from ngChangeEvent, survives customElementData.set({}) resets
    currentValue?: string;    // Bound directly by [(ngModel)] in the embedded template, always reflects what user typed
}

export type TransactMaterialGridData = SnTransactMaterialGridDataDTO & GLotTransactMaterialGridDataDTO & {
    isLotTransaction?: boolean;
    transactionType?: string;
}

export type ShopDataInfoType = {
    stepOrder?: number;
    stepOrderDesc?: string;
    stepOrderSub?: number;
    operationCode?: string;
    groupNumber?: string;
}

export type ValidateToolNumberPromiseType = {
    validated?: boolean;
    message?: string;
    askToContinue?: boolean;
    toolNumDesc?: string;
}

export interface WOIPRecordsExtendedDTO extends WOIPRecordsDTO {
    linkedNC?: boolean;
}

export interface WOTIRecordsExtendedDTO extends WOTIRecordsDTO {
    linkedNC?: boolean;
}

export type ToolNumberEntryType = {
    toolNum: string,
    toolNumDesc: string,
    toolBeingValidated: boolean
}

export type SfeSnCustomElementDataDTO = SnCustomElementDataDTO & {
    numMaxValue?: number;
    numMinValue?: number;
    screenName?: string;
    ovenAutoclave?: string;
}

export type SfeGridInfo<T> = {
    selectedRow: T,
    selectedIdx: number,
    container:   string,
    gridData:    T[],
    component:  GridComponent
}

export type SfeInstructionData = SFEInstructionDataResponseDTO & {
    stepSn: number;
}

export type SfeCustomElementsInfo = {
    elements?: CustomElementDTO[];
    customRecordDetail?: GUiCustomRecords;
    message?: string;
}

export type ValidationFailObj = {
    message: string;
    failedField: string;
    isActionRequired: boolean;
}

export type DataSegmentListingValidationObj = {
    message?: string;
    success: boolean;
    dataSegments?: string;
}

export type OpStepObj = {
    operationStep: GWorkOrderOperationSteps;
    workOrder: GWorkOrders;
    operationCode: GOperation;
}

type TcLowerLevelDateTypeKeys = 'dateModified' | 'dateQaConfirmed';

export interface TcLowerLevel extends Omit<LowerLevelResponseDTO, TcLowerLevelDateTypeKeys> {
    ulSerialNumber?: string;        
    ulLotCode?: string;             
    ulPartNumber?: string;          
    partDescription?: string;       
    ulQuantity?: number;            
    isConfigComplete?: TipBooleanType;      
    ulInventoryItemNumber?: string; 
    ulWorkOrder?: string;   
    totalRequiredQuantity?: number; 
    id?: number;     
    validateHeatCode?: boolean;
    validateDateCode?: boolean;
    validateTraceCode?: boolean;
    validateLotCode?: boolean;
    validateWorkOrder?: boolean;
    validateSerialNumber?: boolean;
    validatePartNumber?: boolean;
    validateReceiverNumber?: boolean;
    validateInventoryItemNumber?: boolean;
    validateShelfLifeExpire?: boolean;
    validateShelfLifeWipExpire?: boolean;
    llcustText?: string;
    llcustTextLoaded?: boolean;
    isLowerLevelTextRevised?: boolean;
    availableQuantity?: number;
    dateModified?: Date | string;
    dateQaConfirmed?: Date | string;
}

export type SetWorkingQuantityParam = {
    operationTimeLapseDataPk?: number;
    opCollectionBatchNumber?: string;
    remainingQuantity?: number;
}

export type SfeTimeLapseBatchSelectListRecordDTO = TimeLapseBatchSelectListRecordDTO & {
    isAssigned?: boolean;
}

export type IssuedQuantityMapEntry = {
    oldIssuedQuantity?: number, 
    lowerRecord?: TcLowerLevel, 
    reached?: boolean,
    issuedQuantityChange?: number,
    lowerLevelTransactionType?: TCMAllocationStatusDTO,
}

export type SfeTestInspCreateSetup = TestInspectCreateSetupResponseDTO & {
    selectedSerials?: any;
    isSerialized?: any;
    orderNum?: any,
    partNumber?: string;
    isPass?: boolean;
    isSingleOrMultipleDefect?: string;
    resultAttachmentGrp?: number;
    resultRemarks?: string;
    component?: any[];
    componentDetails?: any;
    failureSn?: number;
    failureGrouping?: number;
    failureParent?: number;
    isFailChain?: boolean;
    isMultipleDefectFC?: boolean;
    isTraceBySerialNumber?: boolean;
    multipleDefectFailureParentSN?: number;
    multipleDefectFCList?: any;
    dloginIdefectFCChildNum?: number;
    inspPartRevision?: any;
    toolUsageData?: any[];
    selectedDefectCode?: any;
    defectQty?: number;
    inspQty?: number;
    defectCodeDesc?: string;
    tIPopup?: any;
    loginId?: string;
    password?: string;
    ncsn?: number;
    serialNumberList?: string[];
    defectFCChildNum?: number;
    multipleDefectFailureParentSerialNumber?: any;
    parentSerialNumber?: any;
    multipleDefectFailureParentPartNumber?: string
    parentPartNumber?: string;
    isRetest?: boolean;
}

export type ProductIdentReportType = {
    labelOption?: string;
    barcodeLabelOption?: string;
    pdfType?: string;
    optionDisabled?: boolean;
}

type TcmInventoryDateTypeKeys = 'dateContainerOpened' | 'shelfLifeWipExpirationDate';
export interface TcmInventoryDTO extends Omit<TcmInventory, TcmInventoryDateTypeKeys> {
    dateContainerOpened?: string | Date;
    shelfLifeWipExpirationDate?: string | Date;
    handlingLifeExpirationDate?: string | Date;
    validationFailMessage?: string;
}
