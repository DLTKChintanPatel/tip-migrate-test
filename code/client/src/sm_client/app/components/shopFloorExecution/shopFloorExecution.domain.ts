import { Injectable, QueryList, signal } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import * as lodash from 'lodash';
import { SfeClock } from "src/sm_client/app/common/dataservice/domain/sfeClock.model";
import { CustomDataFieldDTO } from "src/sm_client/app/common/dataservice/dto/customDataFieldDTO.model";
import { TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {
    SfeListInfo,
    ListQueryType,
    ShopFloorWorkOrderStep,
    ShopFloorOperationInfo,
    ShopFloorWorkOrderItem,
    GroupManagementCompletionStatus,
    TimeLapseGridFetchInfo,
    OpCritRequiredToolsExtended,
    ShopDataInfoType,
    SfeCustomElementsInfo,
    SfeTipQaUiElement,
    SetWorkingQuantityParam,
    SfeTimeLapseBatchSelectListRecordDTO,
    TcLowerLevel
} from "./shopFloorExecution.types";
import { BasicDropdownElement } from "../../types/tipBasicTypes";
import { TipGridDataSource } from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { WORK_ORDER_FIND_FORM_CONTEXT } from "./shopFloorExecution.enums";
import { ShopFloorExecutionComponent } from "./shopFloorExecution.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { ItemMasterControlFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component";
import { ActionItem } from "src/sm_client/app/common/dataservice/domain/actionItem.model";
import { OperationStepBatchDTO } from "src/sm_client/app/common/dataservice/dto/operationStepBatchDTO.model";
import { TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { WorkOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { OperationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { InventoryItemNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.component";
import { MaterialExpirationWarningMessagesComponent } from "src/sm_client/app/components/common/materialExpirationWarningMessages/materialExpirationWarningMessages.component";
import { AssetNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { NcWorkFlowHoldStatusPromptComponent } from "../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { ItemMasterDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import { SfeBatchRecords } from "src/sm_client/app/common/dataservice/domain/sfeBatchRecords.model";
import { GSerialAssign } from "src/sm_client/app/common/dataservice/domain/gSerialAssign.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { SfeBatchToSerialNums } from "src/sm_client/app/common/dataservice/dto/sfeBatchToSerialNums.model";
import { TimeLapseOperationDataForAllBatchesResponseDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataForAllBatchesResponseDTO.model";
import { GUiAssetSpecData } from "src/sm_client/app/common/dataservice/domain/gUiAssetSpecData.model";
import { SFEInstructionDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataResponseDTO.model";
import { SnAssetCustomData } from "src/sm_client/app/common/dataservice/domain/snAssetCustomData.model";
import { SFEClockOnValidationsResponseDTO } from "src/sm_client/app/common/dataservice/dto/sfeClockOnValidationsResponseDTO.model";
import { SFEToolUsageDTO } from "src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model";
import { OpCodeSpecificSerializedGroupCreateInfoDTO } from "src/sm_client/app/common/dataservice/dto/opCodeSpecificSerializedGroupCreateInfoDTO.model";
import { StepCustomElementSaveDataDTO } from "src/sm_client/app/common/dataservice/dto/stepCustomElementSaveDataDTO.model";
import { SnCustomData } from "src/sm_client/app/common/dataservice/domain/snCustomData.model";
import { GOperation } from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { GWorkOrderOperationSteps } from "src/sm_client/app/common/dataservice/domain/gWorkOrderOperationSteps.model";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import DataSource from "devextreme/data/data_source";
import { SfeClockSubDTO } from "src/sm_client/app/common/dataservice/domain/sfeClockSubDTO.model";
import { TipSfeClockComponent } from "src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component";
import { DataSegmentSupOverride } from "src/sm_client/app/common/dataservice/domain/dataSegmentSupOverride.model";
import { MaterialExpirSupOverride } from "src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model";
import { TipSfeQueryBuilderModuleType } from "src/sm_client/app/components/tipBasicComponents/sfe-query-builder/sfe-query-builder.types";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { NcTypeExtDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model";
import { SnPwadmin } from "src/sm_client/app/common/dataservice/domain/snPwadmin.model";
import { SnSetupDTO } from "src/sm_client/app/common/dataservice/dto/snSetupDTO.model";
import { SfePwadmin } from "src/sm_client/app/common/dataservice/domain/sfePwadmin.model";
import { ImSetup } from "src/sm_client/app/common/dataservice/domain/imSetup.model";
import { SpecInstComponent } from "../tipCommonComponents/specInstComponent/specInstComponent.component";
import { TipSfeMultiOpClockComponent } from "src/sm_client/app/components/common/tipSfeMultiOpClock/tipSfeMultiOpClock.component";
import { ProjectFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { WorkCenterFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { DomainInterface } from "../../interfaces/domain.interface";
import { PaginatedGridDomain } from "../tipBasicComponents/grid/paginatedGrid.domain";

export type DmDomainEvents = "PROCESS_DM" | "BATCH_LOCKED" | "OP_STEP_READONLY_LOGIC_CHANGED" | "LOAD_OPERATIONS" | "GROUP_MANAGEMENT_MODAL_CLOSED" | "FOCUS_ON_INSTRUCTION_DATA_SEGMENT"
      | "CHECK_OP_VALIDATION" | "LAUNCH_GROUP_MANAGEMENT" | "BATCH_RECORD_CANCELED"  | "SFE_RECORD_CHANGED" | "OPERATION_CHANGED" | "BATCH_NUMBER_UPDATE" | "UPDATED_INSPECTION_FOR_OPERATION"
      | "UPDATE_OP_NOTES" | "UPDATE_OP_STATUS" | "UPDATE_STEP_NC_STATUS" | "FOCUS_ON_TRANSACT_QTY";

const TIC: WeakMap<any, any> = new WeakMap();

export type ShopFloorInternalOpenTabId = 'operationNotes' | 'actionItems' | 'customElements' | 'actionItemList' | 'actionItemFormView';

@Injectable({
    providedIn: "root"
})
export class ShopFloorExecutionDomain extends PaginatedGridDomain<ShopFloorWorkOrderItem, DmDomainEvents> implements DomainInterface {

    // ========== SIGNALS - Converted during Angular 20 migration ==========

    refreshSerialModal = signal<number>(0);
    // List/Query info - converted to signals
    infoTI = signal<SfeListInfo<ShopFloorWorkOrderItem>>(null);
    infoWORoute = signal<SfeListInfo<ShopFloorWorkOrderItem>>(null);
    infoWO = signal<SfeListInfo<ShopFloorWorkOrderItem>>(null);

    // Arrays/Collections - converted to signals
    originalOperationGridData = signal<ShopFloorWorkOrderStep[]>([]);
    tcLowerLevelList = signal<TcLowerLevel[]>([]);

    // UI State boolean flags - converted to signals
    sfeOperationsgridCanEdit = signal<boolean>(false);
    disableWOButtons = signal<boolean>(false);
    sfeViewOnly = signal<boolean>(false);
    batchLockedByOther = signal<boolean>(false);
    customElementsUpdated = signal<boolean>(false);
    workOrderSerializable = signal<boolean>(false);
    isMultipleOperationStepSelected = signal<boolean>(false);
    showGroupManagementFooter = signal<boolean>(false);
    readonlyOpSteps = signal<boolean>(false);
    readonlyGroupOpStep = signal<boolean>(false);
    allowGroupManagementOperation = signal<boolean>(false);
    completionDisabled = signal<boolean>(false);
    isBatchRecordEdited = signal<boolean>(false);
    shopDataOpenedFromGroupManagement = signal<boolean>(false);
    serializedGroup = signal<boolean>(false);

    // UI binding objects - converted to signals
    currentSelectedBatch = signal<SfeBatchRecords>({});

    // Other signals
    lockedBatchPk = signal<number>(0);

    // ========== END SIGNALS ==========

    // Regular properties
    userData: any;
    isNcNonTraceble: boolean;
    isNcLotControlled: boolean;
    isNcSerialized: boolean;
    spcModalLoaded: boolean;
    ncSerailMasterList: any;
    ncType: NcTypeExtDTO;
    tab: string;
    highestLetter: string;
    woNotificationSet: Map<string, boolean>;
    subscriptionId: number;
    showSfeHeader: boolean;
    isOperationAccesible: boolean;
    fullScreenDisable: boolean;
    moduleSetup: boolean;
    currentOperationInfo: ShopFloorOperationInfo;
    selectedWorkOrderData: ShopFloorWorkOrderItem;
    currentTestInspection: any;
    failedOpSerialNumbers: any;
    openNcSerialNumbers: any;
    failedPreReleaseMaterialSerialNumbers: any;
    snPwadmin: SnPwadmin;
    tcmSetup: ImSetup;
    current: SfeListInfo<ShopFloorWorkOrderItem>;
    listQuery: ListQueryType;
    snSetup: SnSetupDTO;
    sfePwAdmin: SfePwadmin;
    sfeInstructionData: any;
    sfeOperationNotesData: any;
    opGridResults: ShopFloorWorkOrderStep[];
    opGridController: string;
    sfeOperationsListGenericName: string;
    QEChoice: string;
    opResIndex: number;
    ipInspectionRecordGridData: any[];
    testInspectRecordGridData: any[];
    nonconformanceGridData: any[];
    traceableConfigGridData: any[];
    QEChoices: BasicDropdownElement[];
    quickQueryEntry: boolean;
    opGridContainer: string;
    travelerReportGridConfig: TipGridConfig<ShopFloorWorkOrderStep>;
    sfeOperationsGenericName: string;
    travelerReportSelectedSteps: any[];
    revisionChangeWarningData: any;
    revisionChangeWarningInitializationInProgress: boolean;
    tcLowerLevelDataChanged: boolean;
    eligibleForPerformingReverse: boolean;
    singleModalDialogInstance: any;
    nonSerializedWorkingQty: any;
    isAllocateSerialModalOpenFromAddButton: boolean;
    isFromSfeInstruction: boolean;
    minStepSnMap: any;
    customInstViewNBatchInfoDeferredForSingleQtyWo: (elementList: SfeTipQaUiElement[]) => void;
    completionsStepSnFetchPromises: Map<string, Promise<number>>;
    operationNotes: any;
    userHasSkill = signal<boolean>(false);
    ncData: any;
    workOrderSerialNumbers: GSerialAssign[];
    preventionMessageForLessSerialInWoThenRequired: string;
    sfeClockState: SfeClock;
    serialNumbers: string[];
    sfeOperationQuickGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeOperationQuickListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    timeLapseNonSerializedBatchSelectGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    timeLapseNonSerializedBatchSelectGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    timeLapseSerializedBatchSelectGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeGroupListingGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeGroupListingGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeGroupManagementWoGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeGroupManagementWoGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeSerialListingForGroupCreationGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeSerialListingForGroupCreationGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    witness: {loginId: string};
    disableReverseFunction: boolean;
    showCurrentStepOrderOnlySelected: boolean;
    sfeOperationQuickGridConfig: any
    opQuickGridDoNotSelectRow: boolean;
    sfeClockWarningShownOnStateChange: boolean;
    completionMemoTextCache: Map<string, MemoResponseDTO> = new Map();
    refreshData: boolean;
    fromSfeInstruction: boolean;
    refreshOpGridOnHoldStepChanged: boolean;
    batchRecordLockNotificationReceived: boolean;
    currentGroupManagementModalState: string;
    batchRecordLockStatusMessage: string;
    selectedWoRows: any;
    customDataCaptureView: TipQaUiElement[];
    customDataCaptureInstView: TipQaUiElement[];
    clockMode: string;
    stateChangeGoingState: string;
    stateChangeParam: any;
    canInitiateOp: boolean;
    woIsActive: boolean;
    shopDataDisabled: boolean;
    clockOnDisable: boolean;
    viewTimeDisabled: boolean;
    serialNumbersDisabled: boolean;
    selectedWoHasLessSerialThanOrderQty: boolean;
    headerWorkOrder: string;
    headerOrderQuantity: number;
    headerPartNumber: string;
    clockStatePromise: Promise<void>;
    assignedSerialNumbers: string[];
    stepsToDisable: any[];
    opGridDataSource: TipGridDataSource<ShopFloorWorkOrderStep>;
    opGridHelper: GridHelper;
    opGridConfig: TipGridConfig<ShopFloorWorkOrderStep>;
    stepsToColor: {stepOrder: number, stepOrderSub: number}[];
    stepsToColorGroups: {stepOrder: number, stepOrderSub: number}[];
    workOrderFindFormContext: WORK_ORDER_FIND_FORM_CONTEXT;
    opCodeForGroup: string;
    sfSessionVarsPromise: Promise<void>;
    prevWo: string;
    parentScope: ShopFloorExecutionComponent;
    orderQty: number;
    sfeOperationQuickGridData: ShopFloorWorkOrderStep[];
    timeLapsePrevCheck: string;
    preventCompletionInGroup: boolean;
    clockOnValidationPerformedForThisOpStep: boolean;
    groupManagementCompletionStatusAndMsg: GroupManagementCompletionStatus[];
    groupManagementWoGridData: OperationStepBatchDTO[];
    completionMemoTextFetchPromises: Map<string, Promise<MemoResponseDTO>> = new Map();
    batchList: SfeBatchRecords[];
    hasCustomDataCapure: boolean;
    workOrderActionItemList: ActionItem[];
    timeLapseGridFetchInfo: TimeLapseGridFetchInfo;
    warningMessage = signal<string>('');
    selectedGroupManagementWoTabListingRow: OperationStepBatchDTO;
    submitData: any;
    partNumberRecordWithExtention: ItemMasterDTO;
    opListResPromise: Promise<void>;
    showGroupOperationList: boolean;
    operationListModifiedNotApproved: any[];
    batchToSerialNumsMap: Map<string, SfeBatchToSerialNums[]>;
    currentBatchSerialNumbers: GSerialAssign[];
    serialNumbersInfoFetchedForCompletion: boolean;
    notCompletedSerials: string[];
    currentSelectedBatchIndex: number;
    pendingHighlightRowKey: string; // Bug 2641233: dynamicKey of just-saved batch to highlight on return to List tab
    routeCustomDataFields: { [key: string]: CustomDataFieldDTO }; // Bug 2641233: persisted route custom fields so segment columns survive return to List tab
    batchNumbers: string[];
    totalBatchQty: number;
    timeLapseOperationBatchData: TimeLapseOperationDataForAllBatchesResponseDTO;
    timeLapseBatchSelectGridData: SfeTimeLapseBatchSelectListRecordDTO[];
    currentSelectedTimeLapseBatchRecords: SfeTimeLapseBatchSelectListRecordDTO[];
    timeLapseSerializedBatchSelectGridConfig: TipGridConfig<SfeTimeLapseBatchSelectListRecordDTO>;
    timeLapseNonSerializedBatchSelectGridConfig: TipGridConfig<SfeTimeLapseBatchSelectListRecordDTO>;
    currentSelectedTimeLapseBatchRecord: SfeTimeLapseBatchSelectListRecordDTO;
    isTimeLapseElementInStep: boolean;
    timeLapseElementIndex: number;
    timeLapseWarningData: any;
    isNewBatch: boolean;
    completingMultipleSteps: boolean;
    hasCustomElement: {moduleFk: number, moduleRev: number, moduleName: string};
    recordAssetGroupsGridData: GUiAssetSpecData[];
    sfeInstEnableCustomDataCapture: boolean;
    customElementsAssociatedToTheGroupOp: SfeCustomElementsInfo;
    instructionDataList: SFEInstructionDataResponseDTO[];
    showSpecInstIdx: number;
    scrapQty: number;
    recordAssetSavedData: SnAssetCustomData[];
    opChngEventBroadcastedFromOpSelChange: boolean;
    clockOnValidationResponseForOpCompletion: SFEClockOnValidationsResponseDTO;
    savedAttachmentGroupForCurrentOpStep: number;
    scrapStatusBySerial: Map<string, boolean>;
    ClockOffCompletingSFEOP: boolean;
    enableDefaultOperationCodeForNewTC: boolean;
    defaultOperationCode: string;
    promptWhenSNAssignTCCreateIsInited: boolean;
    isFromPartialComplete: boolean;
    isSerializedPartialComplete: boolean;
    fromGroupManagement: boolean;
    completeGroupRow: OperationStepBatchDTO;
    selectedOps: string[];
    tempSerialNumbers: string[];
    tempAssignedSerialNumbers: string[];
    serialsForExtendCheck: string[];
    tempCompleteWitnessSerials: string[];
    offClockOffWarn: boolean;
    stepOrderChangeNotification: boolean;
    tabSaved: boolean;
    timeLapseSerializedBatchPromptFirstLoad: boolean;
    allShopToolsGridData: SFEToolUsageDTO[];
    critReqToolListingData: OpCritRequiredToolsExtended[];
    groupCreationStepsCandidateDetailInfo: OpCodeSpecificSerializedGroupCreateInfoDTO[];
    saveElementDataForGroupManagment: StepCustomElementSaveDataDTO[];
    customElementsInstDataFromDb: SnCustomData[];
    timeLapseSerializedBatchSelectGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    workOrderHasBatch: Map<string, boolean>;
    completeGroupListingData: OperationStepBatchDTO[];
    groupListingGridData: OperationStepBatchDTO[];
    groupManagementInfoForSaveCustomData: OperationStepBatchDTO;
    batchInfoFetchedAfterSaving: boolean;
    shopDataInfo: ShopDataInfoType = {};
    snTransHistSnList: number[];
    customElementDtoList: SfeCustomElementsInfo[][];
    groupManagementWoTabListingSelectedIdx: number;
    focusWoTabWoCell: boolean;
    focusWoTabSerialCell: boolean;
    groupInfoSet: boolean;
    allowGroupManagementWoGridCellEdit: boolean;
    woTabWoCellFocusCount: number;
    lastEditedWoTabGridCell: string;
    sfeGroupManagementWoGridConfig: TipGridConfig<OperationStepBatchDTO>;
    newGroupRowCount: number;
    startLoginId: string;
    startDateTime: string;
    stopLoginId: string;
    stopDateTime: string;
    currentlySelectedGroupManagementRow: OperationStepBatchDTO;
    selectedOperationRecordForGroupCreation: GOperation;
    preserveGroupManageWoTabRowSelection: boolean;
    currentlySelectedGroupManagementRowIndex: number;
    serialNumToSerialPkForGroupCreation: Map<string, number>;
    sfeSerialListingForGroupCreationGridData: OperationStepBatchDTO[];
    newlyCreatedGroup: OperationStepBatchDTO;
    focusWorkOrderCell: boolean;
    focusSerialNumberCell: boolean;
    currentSelectedSerailListingForGroupCreationIdx: number;
    newRowWoCellFocusCount: number;
    currentSelectedSerialListingForGroupCreationRow: OperationStepBatchDTO;
    lastEditedSerializedGridCell: string;
    validStepsCandidateForGroupCreate: GWorkOrderOperationSteps[];
    woOpStepToDataSegmentListMap: Map<string, string>;
    sfeSerialListingForGroupCreationGridConfig: TipGridConfig<OperationStepBatchDTO>;
    rowIdentifierForGroupCreationRow: number;
    woBOMGridData: SnBomLower[];
    woBOMGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    woBOMGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    woBOMGridConfig: TipGridConfig<SnBomLower>;
    isBatchSelectForWarning: boolean;
    copyOfSelectedTimeLapseBatchRec: SfeTimeLapseBatchSelectListRecordDTO;
    sfeGroupListingGridConfig: TipGridConfig<OperationStepBatchDTO>;
    multipleOperationClockOnWarningGridData: SfeClockSubDTO[];
    materialExpirViewOverrideGridData: DataSegmentSupOverride[] | MaterialExpirSupOverride[];
    viewOverrideAttachSettings: TipAttachmentSettings;
    currentSelectedViewOverrideRecord: DataSegmentSupOverride | MaterialExpirSupOverride;
    disableTraceabilityAndShopData: boolean;
    firstPaneVisible: boolean;
    secondPaneVisible: boolean;
    tipSfeClockComponent: TipSfeClockComponent;
    timeLapseNonSerializedBatchSelectDataGrid: GridComponent;
    pieceLevelDataCaptureDataGrid: GridComponent;
    timeLapseSerializedBatchSelectDataGrid: GridComponent;
    refreshPromise: Promise<void>;
    focusId: string;
    savedDataWarningMsgs: string[][];
    userAcceptedWarnings: string[];
    sfeOperation: ShopFloorOperationInfo;
    step: ShopFloorWorkOrderStep;
    clockState: SfeClock;
    sfeIncompleteOpGridData: any[];
    operationAttachSettings: TipAttachmentSettings;
    timeLapseWarningResolveFunc: () => void;
    groupManagementCompleteBatchDeferred: (groupManagementCompletionStatus: GroupManagementCompletionStatus) => void;
    timeLapsePromptCheckDeferred: (currentSetWorkingQuantityParams?: SetWorkingQuantityParam) => void;
    singleStepCompletionPromise: (resolve: boolean) => void;
    workingQtyModalDeffer: (resolve: boolean) => void;
    setRecordDataCapture: Function;
    currentMinStepSn: number;
    
    sfeOperationQuickGridHelper: GridHelper;
    traverReportGridHelper: GridHelper;
    timeLapseNonSerializedSelectGridHelper: GridHelper;
    timeLapseNonSerializedBatchSelectGridHelper: GridHelper;
    timeLapseSerializedBatchSelectGridHelper: GridHelper;
    sfeSerialListingForGroupCreationGridHelper: GridHelper;
    sfeGroupListingGridHelper: GridHelper;
    sfeGroupManagementWoGridHelper: GridHelper;
    woBOMGridHelper: GridHelper;
    sfeOperationsGridHelper: GridHelper;
    sfeOperationQuickDataGrid: GridComponent;
    sfeOperationsDataGrid: GridComponent;
    customElementGridComponents: Map<TipQaUiElementId, GridComponent> = new Map();

    itemMasterControlFindFormComponent = new LazyLoadedChildHelper<ItemMasterControlFindFormComponent>();
    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    operationFindFormComponent = new LazyLoadedChildHelper<OperationFindFormComponent>();
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    inventoryItemNumberFindFormComponent = new LazyLoadedChildHelper<InventoryItemNumberFindFormComponent>();
    materialExpirationWarningMessageComponent = new LazyLoadedChildHelper<MaterialExpirationWarningMessagesComponent>();
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    ncWorkFlowHoldStatusComponent = new LazyLoadedChildHelper<NcWorkFlowHoldStatusPromptComponent>();
    reassignFindFormComponent = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();

    operationFindFormParams: any;
    reassignFindFormSettings: any;

    opMapSource: DataSource;
    preventOpStepSelectionChangeDueToLinkedNCInProgress: boolean;
    serialNumbersClickOK: Function;
    tipDownloadFileComponent: TipDownloadFileComponent;

    customDatCalcDataGridsOnShopData: QueryList<GridComponent>;
    invItemNumberDataGridsOnShopData: QueryList<GridComponent>;
    sfeTimeLapseDataGridsOnShopData: QueryList<GridComponent>;
    customDataCalcDataGridsOnGroup: GridComponent[];
    sfeTimeLapseInfoDataGridsOnGroup: GridComponent[];
    customDataCalcDataGridsOnInstruction: GridComponent[];
    sfeTimeLapseInfoDataGridsOnInstruction: GridComponent[];
    specInstDispalyComponentForGroup: SpecInstComponent;
    tipSfeMultiOpClockComponent = new LazyLoadedChildHelper<TipSfeMultiOpClockComponent>();
    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();

    tcLowerLevelListCopy: TcLowerLevel[];
    firstPaneSize: number;
    secondPaneSize: number;

    originalSerialNumbers: string[];
    originalAssignedSerialNumbers: string[];

    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.setUserData(userData)
    }

    setUserData(userData: any): void {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear(): void {
        this.setNcData({});
        this.ncType = {};
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.woNotificationSet = new Map();
        this.spcModalLoaded = false;
        this.subscriptionId = -1;
        this.showSfeHeader = true;
        this.isOperationAccesible = true;
        this.fullScreenDisable = true;
        this.currentOperationInfo = {};
        this.selectedWorkOrderData = {};
        this.currentTestInspection = {};
        this.failedOpSerialNumbers = {};
        this.openNcSerialNumbers = {};
        this.failedPreReleaseMaterialSerialNumbers = {};
        this.submitData = {};
        this.snPwadmin = {};
        this.tcmSetup = {};

        this.infoTI.set({
            "queryType":      'SFE_TI',
            "query":          'getSFETraceableItemList',
            "gridConfig":     {},
            "gridData":       [],
            "gridContainer":  'gridContainerTI',
            "genericName":    GRID_CONTAINERS_GENERIC_NAMES.SFE_LIST_GENERIC_NAME_TI
        });

        this.clearInfoWo();

        this.infoWORoute.set({
            "queryType":      'SFE_WO_ROUTE',
            "query":          'getSFEWorkOrderList',
            "gridConfig":     {},
            "gridData":       [],
            "gridContainer":  'gridContainerWORoute',
            "genericName":    GRID_CONTAINERS_GENERIC_NAMES.SFE_LIST_GENERIC_NAME_WO_ROUTE
        });

        this.snSetup = {};
        this.current = this.infoWO();
        this.sfePwAdmin = {};
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
        this.originalOperationGridData.set([]);
        this.currentOperationInfo = {};
        this.opGridController = 'sfeOperationsGridContainer';
        this.opGridResults = [];
        this.sfeOperationsListGenericName = "";
        this.opResIndex;

        this.ipInspectionRecordGridData = [];
        this.testInspectRecordGridData = [];
        this.nonconformanceGridData = [];
        this.traceableConfigGridData = [];

        this.QEChoices = [];

        this.quickQueryEntry = false;
        this.opGridContainer;
        this.travelerReportGridConfig;
        this.sfeOperationsgridCanEdit.set(false);
        this.sfeOperationsGenericName;
        this.travelerReportSelectedSteps = [];
        this.revisionChangeWarningData = {};
        this.revisionChangeWarningInitializationInProgress = false;
        this.tcLowerLevelDataChanged = true;
        this.woNotificationSet = new Map();
        this.eligibleForPerformingReverse = false;
        this.singleModalDialogInstance = null;
        this.nonSerializedWorkingQty = null;
        this.isAllocateSerialModalOpenFromAddButton = false;
        this.isFromSfeInstruction = false;
        this.minStepSnMap = {};
        this.customInstViewNBatchInfoDeferredForSingleQtyWo = null;
        this.completionsStepSnFetchPromises = new Map();
        this.operationNotes = null;
        this.currentMinStepSn = null;
        this.initGridStateInfo();
    }

    clearNcData() {
        this.setNcData( {} );
        this.ncType = {};
        this.ncSerailMasterList = {};
        this.isNcNonTraceble = false;
        this.isNcLotControlled = false;
        this.isNcSerialized = false;
        this.highestLetter = '';
        this.woNotificationSet = new Map();
        this.spcModalLoaded = false;
    }

    clearData(): void {
        TIC.set(this, {});
    }
    addData(tiData: any): void {
        TIC.set(this, lodash.merge(TIC.get(this), tiData));
    }

    getData(): any {
        return TIC.get(this);
    }

    setTiCreateObj(dto: any): void {
        this.addData({ "tiCreateObj": null });
        this.addData({ "tiCreateObj": dto });
    }

    clearDomainForClearScreen(): void {
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
        this.userHasSkill.set(false);
        // Update gridData via signal to maintain reactivity
        this.updateCurrentInfo(info => {
            info.gridData = [];
            return info;
        });
        this.originalOperationGridData.set([]);
        this.opGridResults = [];
        this.opResIndex = 0;
        this.selectedWorkOrderData = {};
        this.currentOperationInfo = {};
        this.disableWOButtons.set(true);
        this.currentMinStepSn = null;
    }

    clearOperationDependentData(): void {
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
    }

    setOpCurrentGridResults(results: ShopFloorWorkOrderStep[]): void {
        this.opGridResults = results;
    }

    getOpCurrentGridResults(): ShopFloorWorkOrderStep[] {
        return this.opGridResults;
    }

    getQueryType(): TipSfeQueryBuilderModuleType {
        return this.current.queryType;
    }

    setQueryType(qt: TipSfeQueryBuilderModuleType) {
        let showRouteOperations = this.current.showRouteOperations;
        if (qt == "SFE_WO" && this.current !== this.infoWO()) {
            this.current = this.infoWO();
        }
        if (qt == "SFE_TI" && this.current !== this.infoTI()) {
            this.current = this.infoTI();
        }
        if (qt == "SFE_WO_ROUTE" && this.current !== this.infoWORoute()) {
            this.current = this.infoWORoute();
        }
        // The preset objects do not hold showRouteOperation - update via signal
        this.updateCurrentInfo(info => {
            info.showRouteOperations = showRouteOperations;
            return info;
        });
    }

    /**
     * Helper method to update properties of the current signal (infoWO, infoTI, or infoWORoute)
     * This ensures signal reactivity is properly triggered
     */
    updateCurrentInfo(updateFn: (info: SfeListInfo<ShopFloorWorkOrderItem>) => SfeListInfo<ShopFloorWorkOrderItem>): void {
        const queryType = this.getQueryType();
        if (queryType === "SFE_WO") {
            this.infoWO.update(updateFn);
            this.current = this.infoWO();
        } else if (queryType === "SFE_TI") {
            this.infoTI.update(updateFn);
            this.current = this.infoTI();
        } else if (queryType === "SFE_WO_ROUTE") {
            this.infoWORoute.update(updateFn);
            this.current = this.infoWORoute();
        }
    }

    setSfePwadmin(pwadmin: any): void {
        this.sfePwAdmin = pwadmin;
    }

    getSfePwadmin(): any {
        return this.sfePwAdmin;
    }

    setSnSetup(snSetup: any): void {
        this.snSetup = snSetup;
    }

    getSnSetup(): any {
        return this.snSetup;
    }

    setSfeInstructionData(data: any): void {
        this.sfeInstructionData = data;
    }

    getSfeInstructionData(): any {
        return this.sfeInstructionData;
    }

    setNcData(result: any): void {
        this.ncData = result;
    }

    getNcData(): any {
        return this.ncData;
    }

    setNcType(type: NcTypeExtDTO): void {
        this.ncType = type;
    }

    getNcType(): NcTypeExtDTO {
        return this.ncType;
    }

    setSfeOperationNotesData(data: any): void {
        this.sfeOperationNotesData = data;
    }

    getSfeOperationNotesData(): any {
        return this.sfeOperationNotesData;
    }

    clearRevisionChangeWarningData(): any {
        this.revisionChangeWarningData = {};
    }

    getRevisionChangeWarningData(): any {
        return this.revisionChangeWarningData;
    }

    initRevisionChangeWarningDataForWorkOrder(workOrder: string): void {
        if (!this.revisionChangeWarningData) {
            this.clearRevisionChangeWarningData();
        }
        this.revisionChangeWarningData[workOrder] = {
            "acknowledgedBySteps": [],
            "lastSelectedStep":    {}
        };
    }

    setLastStepRevisionChangeWarning(workOrder: string, stepOrder: number, stepOrderSub: number, operationCode: string): void {
        if (this.revisionChangeWarningData?.[workOrder]) {
            this.revisionChangeWarningData[workOrder].lastSelectedStep = { stepOrder, stepOrderSub, operationCode };
        }
    }

    didAcknowledgeRevisionChangeWarning(workOrder: string, stepOrder: number, stepOrderSub: number, operationCode: string): boolean {
        let acknowledged = false;
        if (this.revisionChangeWarningData?.[workOrder]) {
            acknowledged = Boolean(this.revisionChangeWarningData[workOrder]
                .acknowledgedBySteps
                .find(step => step.stepOrder == stepOrder && step.stepOrderSub == stepOrderSub && step.operationCode == operationCode));
        }
        return acknowledged;
    }

    acknowledgedRevisionChangeWarning(workOrder: string, stepOrder: number, stepOrderSub: number, operationCode: string): void {
        if (this.revisionChangeWarningData) {
            if (!this.revisionChangeWarningData[workOrder]) {
                this.initRevisionChangeWarningDataForWorkOrder(workOrder);
            }
            this.revisionChangeWarningData[workOrder]
                .acknowledgedBySteps
                .push({ stepOrder, stepOrderSub, operationCode });
        }
    }

    isRevisionChangeWarningInitializationInProgress(): boolean {
        return this.revisionChangeWarningInitializationInProgress == true;
    }

    setRevisionChangeWarningInitializationInProgress(inProgress: boolean): void {
        this.revisionChangeWarningInitializationInProgress = inProgress;
    }

    getPreventionMessageForLessSerialOnAWorkOrder(numberOfAssignedSerials: number = lodash.size(this.workOrderSerialNumbers),
            workOrderQty: number = lodash.get(this, "selectedWorkOrderData.orderQty")
                ?? lodash.get(this, "currentOperationInfo.woOperationStepRecord.stepQty")
                ?? this.orderQty
                ?? 0): string {
        let message = this.preventionMessageForLessSerialInWoThenRequired.replace("%1%", (numberOfAssignedSerials ?? 0).toString());
        message = message.replace("%2%", (workOrderQty ?? 0).toString());
        return message;
    }

    getOriginalOperationGridData(): ShopFloorWorkOrderStep[] {
        return this.originalOperationGridData();
    }

    getCurrentSelectedOp(): ShopFloorWorkOrderStep {
        return this.currentOperationInfo.woOperationStepRecord;
    }

    getCurrentOpIndex(): number {
        return this.opResIndex;
    }

    setCurrentSelectedOp(currentOp: ShopFloorWorkOrderStep): void {
        this.currentOperationInfo.woOperationStepRecord = currentOp;
    }

    setCurrentOpIndex(index: number): void {
        this.opResIndex = index;
    }

    clearInfoWo(): void {
        this.infoWO.set({
            "queryType":      'SFE_WO',
            "query":          'getSFEWorkOrderList',
            "gridConfig":     {},
            "gridData":       [],
            "gridContainer":  GRID_CONTAINERS_GENERIC_NAMES.SFE_LIST_GRID_CONTAINER_WO,
            "genericName":    GRID_CONTAINERS_GENERIC_NAMES.SFE_LIST_GENERIC_NAME_WO,
        });
    }

    initGridStateInfo() {
		this.resetGridStateInfo(this.getKeyName());
    }

    getKeyName(): string {
        return 'dynamicKey';
    }
}
