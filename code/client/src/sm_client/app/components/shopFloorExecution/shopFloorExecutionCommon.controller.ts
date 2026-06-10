import { Router } from '@angular/router';
import { signal } from '@angular/core';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { NavigationService } from '../../services/navigation.service';
import { ShopFloorExecutionDomain, ShopFloorInternalOpenTabId } from "./shopFloorExecution.domain";
import { ShopFloorExecutionService } from "./shopFloorExecution.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DataCaptureLevel, FailedValidation, GroupManagementCompletionStatus, OpCritRequiredToolsExtended, SfeCustomElementsInfo, SfeSnCustomElementDataDTO, TcLowerLevel, SfeTimeLapseOperationDataRowDTO, SfeTipQaUiElement, ShopFloorWorkOrderItem, ShopFloorWorkOrderStep, TimeLapseGridFetchInfo, TransactMaterialGridData, ValidateToolNumberPromiseType } from "./shopFloorExecution.types";
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, objectIsEmpty } from "../../utils/objectUtils";
import lodash from "lodash";
import { AttachmentResponseDTO } from "../../common/dataservice/dto/attachmentResponseDTO.model";
import { AttachmentRequestDTO } from "../../common/dataservice/dto/attachmentRequestDTO.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { WorkOrderOperationRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderOperationRequestDTO.model";
import { WorkOrderOperationsListResponseDTO } from "src/sm_client/app/common/dataservice/dto/workOrderOperationsListResponseDTO.model";
import { WorkOrderOperationStepModifiedResponseDTO } from "src/sm_client/app/common/dataservice/dto/workOrderOperationStepModifiedResponseDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, ITEM_MASTER_HOLD, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { ActionItem } from "src/sm_client/app/common/dataservice/domain/actionItem.model";
import { OperationStepBatchDTO } from "src/sm_client/app/common/dataservice/dto/operationStepBatchDTO.model";
import { SFEToolUsageDTO } from "src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { buildfailedOpCode, getToFixedOrIntegerValue } from "../../utils/tipUtils";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { uiLayoutUtils } from "../../utils/uiLayoutUtils";
import { SfeBatchLockRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeBatchLockRequestDTO.model";
import { RecordLockingResponseDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingResponseDTO.model";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { RecordLockInfo, createRecordLockSubscriptionTopic, generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import { ValueChangedEvent } from "devextreme/ui/html_editor";
import { hideModal, openTabFunction, showModal } from "../../utils/htmlComponentUtils";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import { dateToFrmtDate, frmtDateToDate } from "../../utils/dateUtils";
import { UpdateWorkOrderOperationStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateWorkOrderOperationStepsRequestDTO.model";
import { TipQaDropDownSelectOptions, TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { GetMaterialAllocationListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getMaterialAllocationListRequestDTO.model";
import { findDataGridByContainerName, GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { MaterialAllocationDTO } from "src/sm_client/app/common/dataservice/dto/materialAllocationDTO.model";
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { MinStepSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/minStepSnRequestDTO.model";
import { CustomElementGetSaveDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetSaveDataRequestDTO.model";
import { SnCustomData } from "src/sm_client/app/common/dataservice/domain/snCustomData.model";
import { SfeBatchRecords } from "src/sm_client/app/common/dataservice/domain/sfeBatchRecords.model";
import { GSerialAssign } from "src/sm_client/app/common/dataservice/domain/gSerialAssign.model";
import { GetGSerialAssignRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGSerialAssignRecordsRequestDTO.model";
import { GetCustomDataCalcRunTimeDataForSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/getCustomDataCalcRunTimeDataForSnRequestDTO.model";
import { SnCustDataCalcHistDTO } from "src/sm_client/app/common/dataservice/dto/snCustDataCalcHistDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { GetSfeBatchRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getSfeBatchRecordsRequestDTO.model";
import { TimeLapseOperationDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataResponseDTO.model";
import { TimeLapseBatchSelectListRecordDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseBatchSelectListRecordDTO.model";
import { RecordAssetNumberValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordAssetNumberValidationRequestDTO.model";
import { GROUP_MANAGEMENT_VALIDATION, MachineRetrievalMethods } from "./shopFloorExecution.enums";
import { SpcSetupListRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcSetupListRequestDTO.model";
import { SpcSetupDTO } from "src/sm_client/app/common/dataservice/dto/spcSetupDTO.model";
import { MaterialExpirSupOverrideDTO } from "src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideDTO.model";
import { SfeWorkOrderDTO } from "src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model";
import { TCMAllocationStatusDTO } from "src/sm_client/app/common/dataservice/dto/tcmAllocationStatusDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { SFELowerLevelTransactMaterialGridDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFELowerLevelTransactMaterialGridDataRequestDTO.model";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { SFEWitnessTransRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEWitnessTransRequestDTO.model";
import { SFETraceabilityMissingDTO } from "src/sm_client/app/common/dataservice/dto/sFETraceabilityMissingDTO.model";
import { SFEToolUsageRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEToolUsageRequestDTO.model";
import { SFEInstructionDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataResponseDTO.model";
import { GUiCustomRecords } from "src/sm_client/app/common/dataservice/domain/gUiCustomRecords.model";
import { SFEInstructionDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDTO.model";
import { TimeLapseOperationDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRequestDTO.model";
import { GetGUiAssetSpecDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGUiAssetSpecDataRequestDTO.model";
import { SnAssetCustomData } from "src/sm_client/app/common/dataservice/domain/snAssetCustomData.model";
import { ImMaterialAllocation } from "src/sm_client/app/common/dataservice/domain/imMaterialAllocation.model";
import { SpcSessionUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcSessionUpdateRequestDTO.model";
import { SpcNumResultsRegisterRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcNumResultsRegisterRequestDTO.model";
import { LoginIdQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model";
import { WoOperationStepCompletionQtyUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/woOperationStepCompletionQtyUpdateRequestDTO.model";
import { WorkOrderOperationsResponseDTO } from "src/sm_client/app/common/dataservice/dto/workOrderOperationsResponseDTO.model";
import { GSkillLevelOverride } from "src/sm_client/app/common/dataservice/domain/gSkillLevelOverride.model";
import { SkillLevelOverrideDTO } from "src/sm_client/app/common/dataservice/dto/skillLevelOverrideDTO.model";
import { ValidateUserSkillsResponseDTO } from "src/sm_client/app/common/dataservice/dto/validateUserSkillsResponseDTO.model";
import { UserSkillLevelAccessInfo } from "src/sm_client/app/common/dataservice/domain/userSkillLevelAccessInfo.model";
import { TestInspectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectListRequestDTO.model";
import { SFEInstructionDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataRequestDTO.model";
import { SFEClockRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeClockRequestDTO.model";
import { GetWorkOrderOperationStepsForMassUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/getWorkOrderOperationStepsForMassUpdateRequestDTO.model";
import { SFEClockOnValidationsRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeClockOnValidationsRequestDTO.model";
import { SFEClockOnValidationsResponseDTO } from "src/sm_client/app/common/dataservice/dto/sfeClockOnValidationsResponseDTO.model";
import { NcWorkflowHoldStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncWorkflowHoldStatusRequestDTO.model";
import { SfeBatchToSerialNums } from "src/sm_client/app/common/dataservice/domain/sfeBatchToSerialNums.model";
import { OpCodeSpecificSerializedGroupCreateInfoDTO } from "src/sm_client/app/common/dataservice/dto/opCodeSpecificSerializedGroupCreateInfoDTO.model";
import { OperationCodeFailedDTO } from "src/sm_client/app/common/dataservice/dto/operationCodeFailedDTO.model";
import { TimeLapseWarningDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseWarningDataRequestDTO.model";
import { TimeLapseWarningDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseWarningDataResponseDTO.model";
import { WorkOrderOperationStepBatchDTO } from "src/sm_client/app/common/dataservice/dto/workOrderOperationStepBatchDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { QueryConditionType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { UserSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/userSettingsRequestDTO.model";
import { TcmInventory } from "src/sm_client/app/common/dataservice/domain/tcmInventory.model";
import { TCMInventoryListFindFormRecordDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryListFindFormRecordDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { DataSegmentSupOverride } from "src/sm_client/app/common/dataservice/domain/dataSegmentSupOverride.model";
import { MaterialExpirSupOverride } from "src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model";
import DataSource from "devextreme/data/data_source";
import { WorkOrderCompleteRequest } from "src/sm_client/app/common/dataservice/dto/workOrderCompleteRequest.model";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { DataSegmentOverrideRequestDTO } from "src/sm_client/app/common/dataservice/dto/dataSegmentOverrideRequestDTO.model";
import { AssignedSerialNumberForWorkOrderDTO } from "src/sm_client/app/common/dataservice/dto/assignedSerialNumberForWorkOrderDTO.model";
import { Column, DataType, SelectionChangedEvent } from "devextreme/ui/data_grid";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { LoadLayoutResponseDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model";
import { BatchInformationForWorkOrdersRequestDTO } from "src/sm_client/app/common/dataservice/dto/batchInformationForWorkOrdersRequestDTO.model";
import { TCMAllocationStatusReasonCode } from "src/sm_client/app/common/dataservice/domain/tcmAllocationStatusReasonCode.model";
import { ManufacturingPlanRequestDTO } from "src/sm_client/app/common/dataservice/dto/manufacturingPlanRequestDTO.model";
import { priorStepOrdersIncomplete } from "../../utils/priorStepOrdersIncompleteUtils";
import { GetSplitterSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getSplitterSettingsRequestDTO.model";

export const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

export enum CommentsType {
    WO_CHANGE_COMMENTS = 'woChangeComments',
    MFG_CHANGE_COMMENTS = 'mfgChangeComments',
    MFG_PLAN_COMMENTS = 'mfgPlanComments'
}
export class ShopFloorExecutionCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;

    // ==================== ANGULAR SIGNALS ====================
    // All signal declarations grouped by type for better organization

    // Boolean Signals (UI State)
    allowSupervisorOverride = signal<boolean>(true);
    disableDeletePieceRow = signal<boolean>(true);
    drawRedBorder = signal<boolean>(false);
    enableCustomDataCapture = signal<boolean>(false);
    errorMessageShow = signal<boolean>(false);
    hasDestroyedSerial = signal<boolean>(false);
    isCustomElementEdited = signal<boolean>(false);
    isFromPartialBatchComplete = signal<boolean>(false);
    isOperationNotesEdited = signal<boolean>(false);
    isTcLowerUpdated = signal<boolean>(false);
    lowerLevelTransactMaterialRowsSelected = signal<boolean>(false);
    pieceLevelElementsGridCanEdit = signal<boolean>(false);
    recordIsViewOnly = signal<boolean>(false);
    showActiveCustomElementValue = signal<boolean>(false);
    showPieceDataHistory = signal<boolean>(false);
    suppressingMatAllocForInventory = signal<boolean>(false);
    supervisorAuthenticateSuccess = signal<boolean>(false);
    hideAvailableQuantity = signal<boolean>(false);

    // DevExtreme Refresh Signal (Required for OnPush + Signals)
    refreshDataSource = signal<number>(0);

    // Regular Properties (Not used in templates - internal state only)
    dataCaptureIndex: number = 0;
    doExtendChecks: boolean = false;
    ignoreActionItemValidationWhenCompleting: boolean = false;
    newBatchIndex: number = 0;
    pieceLevelGridDataChanged: boolean = false;
    customDataCalculationElements: SfeTipQaUiElement[] = [];

    // String Signals (User-editable fields and UI state)
    deviceId = signal<string>('');
    lowerLevelTransactionType = signal<string>('');
    overrideComments = signal<string>('');
    ovenAutoclaveModalInput = signal<string>('');
    selectedReasonCode = signal<string>('');
    selectedSerialNumber = signal<string>('');
    skillLevelWarning = signal<string>('');
    supervisorLoginId = signal<string>('');
    supervisorPassword = signal<string>('');
    testName = signal<string>('');
    viewSerialValue = signal<string>('');
    warningMessage = signal<string>('');

    // Number Signals (Numeric UI state)
    llQuantity = signal<number>(0);
    workingQty = signal<number>(0);
    machineVariableActual = signal<any>(null);

    // Array Signals (Template data binding)
    pieceLevelElementsGridData = signal<any[]>([]);
    customDataCaptureInstView = signal<SfeTipQaUiElement[]>([]);
    customDataCaptureView = signal<SfeTipQaUiElement[]>([]);
    instructionImage = signal<any[]>([]);
    lowerLevelTransactMaterialGridData = signal<TransactMaterialGridData[]>([]);
    pieceLevelDataCaptureView = signal<SfeTipQaUiElement[]>([]);
    promptInvItemNumberGridData = signal<MaterialAllocationDTO[]>([]);
    reasonCodeList = signal<TCMAllocationStatusReasonCode[]>([]);
    reqToolListingData = signal<OpCritRequiredToolsExtended[]>([]);
    serialNumbersGridData = signal<AssignedSerialNumberForWorkOrderDTO[]>([]);
    shopToolsGridData = signal<SFEToolUsageDTO[]>([]);
    timeLapseCommencementGridData = signal<SfeTimeLapseOperationDataRowDTO[]>([]);
    timeLapseCompletionGridData = signal<any[]>([]);

    completionQty = signal<number>(0);
    stepOperationQty = signal<number>(0);
    currentCmpltQty = signal<number>(0);
    openQty = signal<number>(0);
    updatePctCmplt = signal<number>(0);

    // Object Signals (Complex UI state)
    currentLowerRecord = signal<TcLowerLevel>({} as TcLowerLevel);
    customElementData = signal<{[key: string]: any;}>({});

    // ==================== END SIGNALS ====================

    // Regular Properties
    isStepAlreadyReversedFromComplete: boolean;
    allShopToolsGridData: SFEToolUsageDTO[];
    critReqToolListingData: OpCritRequiredToolsExtended[];
    multiSelectedStepsForOperations: ShopFloorWorkOrderStep[] = [];
    completedSteps: ShopFloorWorkOrderStep[] = [];
    editCustomDataRow: Map<number, boolean>;
    pieceLevelDataToDelete: any[];

    timeControlledElementForOvenAutoclave: SfeTipQaUiElement;
    currentElement: SfeTipQaUiElement;
    currentElementRecord: SfeTipQaUiElement;
    fromStartTimeStamp: boolean;
    invItemNumberMultipleSelectGridConfig: TipGridConfig<MaterialAllocationDTO>;
    currentInvItemNumberSelectedRecord: MaterialAllocationDTO;
    customElementMaterialAllocation: Map<TipQaUiElementId, MaterialAllocationDTO[]> = new Map();
    timeLapseInfoGridDataCollection: Map<TipQaUiElementId, any>;
    materialExpirSupOverrides: MaterialExpirSupOverrideDTO[] = [];
    customElementsDataFromDb: SnCustomData[];
    elementMap: Map<TipQaUiElementId, SfeTipQaUiElement>;
    elementIdtoCustomElement: Map<number, number>;
    currentSnCustomData: Map<TipQaUiElementId, SnCustDataCalcHistDTO>;
    groupToRequiredAssetValMap: Map<number, string[]>;
    tcWorkOrderMap: Map<string, SfeWorkOrderDTO>;
    customDataCalcGridData: Map<TipQaUiElementId, any[]>;
    currentCustomGrid: Map<TipQaUiElementId, any[]>;
    numOfCustomRows: Map<TipQaUiElementId, number>;
    recordAssetSavedData: SnAssetCustomData[];
    elementIdSn: number;
    deletedMaterialAllocation: Map<number, any[]>;
    customDataCalcIndex: number;
    notificationService: NotificationService;
    preventReload: boolean;
    currentBatchNumber: string;
    waitingBatchInfo: {"groupManagementInfo": OperationStepBatchDTO, "promise": Promise<void>}[];
    machineDataRetrievalMethod: MachineRetrievalMethods | "";
    currentMachineElement: SfeTipQaUiElement;
    expirationWarningFromMaterialAllocationLoad: boolean = false;
    spcSetup: SpcSetupDTO;
    tempInventoryGridData: TCMInventoryListFindFormRecordDTO | MaterialAllocationDTO = {};
    savedInventoryItemData: TcmInventory = {};
    overrideInv: boolean = false;
    materialExpirSupOverrideFlag: boolean;
    lowerLevelTransactMaterialGridConfig: TipGridConfig<any>;
    appliedThroughInventoryItemNumber: boolean;
    currentSelectedTransactionModalRecord: TransactMaterialGridData;
    totalQuantityIssued: number;
    sumOfIssuedQuantity: number;
    totalQtyRequired: number;
    isInactiveInventoryItemNumber: boolean;
    transactMaterialModalTransactionQuantity: number;
    tcMultipleWorkOrders: SfeWorkOrderDTO[];
    lowerLevelTransactionTypeList: TCMAllocationStatusDTO[];
    hasSelectedLotCode: boolean = false;
    currentLowerLevelTransactionType: TCMAllocationStatusDTO;
    pieceLevelGridFirstRender: boolean;
    sortableOptionsCustomDataCaptureView: TipUiSortableOptions;
    editedCustomDataCalcId: number;
    witnessCompleteQuantity: number = 0;
    sfeBatchPartialCompletionGridConfig: TipGridConfig<SfeBatchRecords>;
    operationComletionObject: { workOrderOperationStep: UpdateWorkOrderOperationStepsRequestDTO; groupManagementInfo: OperationStepBatchDTO; serialNumberList: string[]; completeAll: boolean; };
    shopToolsGridConfig: TipGridConfig<SFEToolUsageDTO>;
    sfeRequiredToolListingGridConfiguration: TipGridConfig<OpCritRequiredToolsExtended>;

    // DTOs - kept as properties
    memoText: string;
    instructionAttachSettings: TipAttachmentSettings;
    groupNoteAttachSettings: TipAttachmentSettings;
    memoHeight: number;
    customRecordDetail: GUiCustomRecords;
    customInstElementsDataFromDb: SnCustomData[];
    failedValidationList: FailedValidation[];
    elementToOverride: FailedValidation;
    failedMatAllocs: ImMaterialAllocation[];
    skillLevelOverrideListData: GSkillLevelOverride[];
    opValidateSkillFor: string = "";
    timeLapseCommencementGridConfig: TipGridConfig<SfeTimeLapseOperationDataRowDTO>;
    timeLapseCompletionGridConfig: TipGridConfig<any>;
    timeLapseWarningResponseData: TimeLapseWarningDataResponseDTO;
    currentTimeLapseWarneBatchIndex: number;
    isValidationNeededOnStepSelectionChanged: boolean = true;
    savedCustomDataCalcElementId: number;
    clockOnFromGroupManagement: boolean;
    clockOnActive: boolean;
    materialExpirViewOverrideGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    viewOverrideAttachSettings: TipAttachmentSettings;
    currentSelectedViewOverrideRecord: DataSegmentSupOverride | MaterialExpirSupOverride;
    materialExpirViewOverrideGridConfig: TipGridConfig<any>;
    customDataCalcGridHelper: Map<number, GridHelper>;
    invItemNumberGridHelper: Map<number, GridHelper>;
    sfeTimeLapseInfoGridHelper: Map<number, GridHelper>;
    sfeTimeLapseInfoGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseInfoGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    invItemNumberGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    invItemNumberGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    customDataCalcGridContainer: string;
    customDataCalcGridGenericName: string;
    pieceLevelElementsConfigGenericName: string;
    pieceLevelElementsGridConfig: TipGridConfig<any>;
    pieceLevelDataCaptureGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridcanedit: boolean;
    currentSelectedPieceRecord: any;
    oldData: any;
    incompleteSerialNumbers: string[];
    focusId: string;
    timeLapseInfoGridConfig: TipGridConfig<any>;
    customDataCalcGridConfig: TipGridConfig<any>;
    retrievalMethods: {Method: string}[];
    customCalcNeedToBeSaved: boolean;
    dataToSave: SfeSnCustomElementDataDTO[];
    suppressHostDeAllocation: string;
    printLabelFlag: string;
    labelHeader: string;
    isNcWorkFlowResolved: boolean;
    hasNonOutMaterial: boolean;

    constructor(public name: string, public domain: ShopFloorExecutionDomain, public tipSharedService: TipSharedService, public shopFloorExecutionService: ShopFloorExecutionService, public navigationService: NavigationService, router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, domain, tipSharedService, router);
            this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
            this.angularDataService = tipSharedService.angularDataService;
    }

    onInit() {
        super.onInit();
    }

    showWarningMessageOk(message: string): void {
        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK).then(() =>{
            this.warningClickOk(this.getVariMessage(message));
            this.focusElementById("barCodeInput");
        });
    }

    warningClickOk(message?: string): void {
        this.warningMessage.set(message ? message : this.warningMessage());
        if (this.warningMessage() == this.lang().SUPPERVISOR_COMMENT_WARNING) {
            showModal("#supervisorOverride")
        } else if (this.warningMessage() == this.lang().QTY_TO_COMPLETE_CANNOT_BE_BLANK_ZERO) {
            this.showPartialCompleteModal();
        } else if (this.warningMessage() && (this.warningMessage().indexOf("cannot be greater than the remaining Work Order") !== -1)) {
            this.showPartialCompleteModal();
        } else if (this.warningMessage() == this.lang().NO_ROUTING_EXISTS_FOR_WORK_ORDER && this.getQuickQueryEntry() && (this.domain.current.gridData.length == 1)) {
            this.doFocus('#qeInput');
            this.setQuickQueryEntry(false);
        }
    }

    getQuickQueryEntry(): boolean {
        return this.domain.quickQueryEntry;
    }

    setQuickQueryEntry(val: boolean): void {
        this.domain.quickQueryEntry = val;
    }

    disableSubMenu(keepShopDataEnabled = false): void {
        this.enableCompletion(false);
        this.enableShopData(keepShopDataEnabled && this.domain.canInitiateOp && this.domain.woIsActive);
        this.enableClockOn(false);
    }

    enableCompletion(isEnabled: boolean): void {
        this.domain.completionDisabled.set(!isEnabled);
    }

    enableShopData(isEnabled: boolean): void {
        this.domain.shopDataDisabled = !isEnabled;
    }

    enableClockOn(isEnabled: boolean): void {
        this.domain.clockOnDisable = !isEnabled;
    }

    subMenuDisableAll(): void {
        this.disableSubMenu();
        this.enableViewTime();
        this.enableSerialNumbers(false);

        this.domain.fullScreenDisable = true; // unused variable outside of this and the html, what was the purpose / intent?
    }

    enableViewTime(): void {
        this.domain.viewTimeDisabled = false;
    }

    enableSerialNumbers(isEnabled: boolean): void {
        this.domain.serialNumbersDisabled = !isEnabled;
    }

    viewTimeEnable(): void {
        this.enableViewTime();

        this.domain.headerWorkOrder = '';
        this.domain.headerOrderQuantity = 0;
        this.domain.headerPartNumber = '';
    }

    setSelectedWorkOrderData(rowData: ShopFloorWorkOrderItem, showItemHoldWarning: boolean, fromNotification?: boolean): Promise<void> {
        if (rowData == null || rowData == undefined || isNullOrEmpty(rowData.workOrder)) {
            return Promise.resolve();
        }
        this.domain.selectedWorkOrderData = rowData;
        this.domain.selectedWoHasLessSerialThanOrderQty = false;
        rowData.selectedWoHasLessSerialThanOrderQty = false;
        this.angularDataService.setSelectedWorkOrderData(rowData);
        this.domain.currentOperationInfo = {};
        this.domain.currentMinStepSn = null;
        this.setHeaderInfo(rowData);
        this.domain.stepsToColor = [];
        if (!this.domain.prevWo || (this.domain.prevWo && this.domain.prevWo != this.domain.selectedWorkOrderData.workOrder)) {
            this.domain.stepsToDisable = [];
            this.domain.stepsToColorGroups = [];
        }

        if(this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.openNcCount > 0) {
            this.addRedBorderToNonconformTab(true);
        } else {
            this.addRedBorderToNonconformTab(false);
        }

        this.domain.sfeViewOnly.set(this.hasViewOnlyAccess());
        this.domain.disableTraceabilityAndShopData = (rowData && rowData.planApprovalStatus != null && rowData.planApprovalStatus != 'APPROVED' && isNullOrEmpty(rowData.holdStepOrder) && isNullOrEmpty(rowData.holdStepOrderSub)) ||
                (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != null && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED' && isNullOrEmpty(this.domain.selectedWorkOrderData.holdStepOrder) && isNullOrEmpty(this.domain.selectedWorkOrderData.holdStepOrderSub)) ||
                (rowData && rowData.launchExternalType && rowData.launchExternalType == "P") ||
                (this.domain.selectedWorkOrderData && (this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData) || this.woIsViewOnly()));
        this.domain.disableWOButtons.set(this.hasViewOnlyAccess() || this.domain.disableTraceabilityAndShopData);
        if (rowData) {
            let promise1 = this.doCheckItemMasterControl(showItemHoldWarning);
            let promise2 = this.loadWoOperationsList(this.domain.selectedWorkOrderData, fromNotification);
            let timeLapseWarningPromise = this.checkForTimeLapseWarning();

            // rjw: we need the record changed broadcast to fire after Operations are loaded,
            // otherwise the SFE Nonconformance list cannot load and be configured correctly.
            return new Promise((resolve) => {
                promise1.then(() => {
                    promise2.then(() => {
                        timeLapseWarningPromise.then(() => {
                            let promise3 = this.verifyOrCorrectActivePage();
                            promise3.then(() => {
                                this.domain.dispatchEvent('SFE_RECORD_CHANGED');
                                resolve();
                            });
                        });
                    });

                });
                this.doesWorkOrderHaveBatch(rowData).then(res => {
                    if (res) {
                        this.messageDialogBoxService.show(this.getVariMessage("THE_SELECTED_WORK_ORDER_HAS_ONE_OR_MORE_GROUP_ASSOCIATED_THAT_HAVE_NOT_BEEN_COMPLETED"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.domain.selectedWoRows = [ rowData ];
                                this.domain.dispatchEvent('LAUNCH_GROUP_MANAGEMENT');
                            } else {
                                this.dontViewGroupRecords();
                            }
                        });
                    }
                });
            });
        } else {
            this.domain.disableWOButtons.set(true);
            this.domain.disableTraceabilityAndShopData = true;
            return Promise.resolve();
        }
    }

    verifyOrCorrectActivePage() {
        // rjw: If the user changes WO, and is on a page (NC or IP) that is no longer valid for the current
        //  Operation Method, navigate back to the SFE Operation tab. If it is valid but they're not on the
        //  appropriate List tab, send them there.  Otherwise it causes current NC/IP to be invalid for WO.
        let newPath = null;
        let currPath = this.tipSharedService.stateInfoService.getCurrentState();
        let opMethod = this.domain.currentOperationInfo.woOperationStepRecord ? this.domain.currentOperationInfo.woOperationStepRecord.launchExternalType : '';

        if (this.getQuickQueryEntry()) {
            if (!currPath.includes('sfelist')) {
                newPath = '/app/shopfloorexecution/sfelist';
            }
        } else if (currPath.includes('sfenonconformance')) {
            if (opMethod != 'N') {
                newPath = '/app/shopfloorexecution/sfeinstructions';
            } else if (!currPath.includes('sfenclist')) {
                newPath = '/app/shopfloorexecution/sfenonconformance/sfenclist';
            }
        } else if (currPath.includes('sfeipinspect')) {
            if (opMethod != 'I') {
                newPath = '/app/shopfloorexecution/sfeinstructions';
            } else if (!currPath.includes('sfeipinspectlist')) {
                newPath = '/app/shopfloorexecution/sfeipinspect/sfeipinspectlist';
            }
        } else if (currPath.includes('sfetestinspect')) {
            if (opMethod != 'S') {
                newPath = '/app/shopfloorexecution/sfeinstructions';
            } else if (!currPath.includes('sfetestinspectlist')) {
                newPath = '/app/shopfloorexecution/sfetestinspect/sfetestinspectlist';
            }
        }

        if (newPath) {
            this.navigate([newPath], {});
        }

        return Promise.resolve();
    }

    dontViewGroupRecords(): void {
        if (!this.domain.completeGroupListingData || this.domain.completeGroupListingData.length == 0) {
            this.populateStepsToColorForGroups();
        } else {
            this.populateStepsToColorForGroups();
        }
    }

    populateStepsToColorForGroups() {
        if (this.domain.completeGroupListingData && this.domain.completeGroupListingData.length > 0) {
            let listFilteredByWO = this.domain.completeGroupListingData.filter((wo) => {
                return ((!this.domain.selectedWorkOrderData.workOrder || wo.workOrder == this.domain.selectedWorkOrderData.workOrder) && wo.groupStatus == "O");
            });
            let mappedOpListGroupedNotCompleted = listFilteredByWO.map(row => ({ "stepOrder": row.stepOrder, "stepOrderSub": row.stepOrderSub }));
            this.domain.stepsToColorGroups.push(...mappedOpListGroupedNotCompleted);
            for (let i = 0; i < listFilteredByWO.length; i++) {
                this.domain.stepsToDisable.push(listFilteredByWO[i].stepSn);
            }
            this.refreshSfeOperationQuickGrid();
        }
    }

    doesWorkOrderHaveBatch(workOrderListRow: ShopFloorWorkOrderItem): Promise<boolean> {
        if (workOrderListRow) {
            if (!this.domain.workOrderHasBatch) {
                this.domain.workOrderHasBatch = new Map();
            }
            if (!lodash.has(this.domain.workOrderHasBatch, workOrderListRow.workOrder)) {
                let params: BatchInformationForWorkOrdersRequestDTO = {
                    "workOrders":   [ workOrderListRow ],
                    "showGroupOp":  this.domain.showGroupOperationList ? 'T' : 'F',
                    "businessUnit": this.userData.businessUnit
                };
                return firstValueFrom(this.shopFloorExecutionService.getBatchInformationForWorkOrders(params)).then(result => {
                    let data = result;
                    if (data.message) {
                        this.showWarningMessageOk(data.message);
                        return false;
                    }
                    if (data.workOrderBatchs) {
                        this.concatWoToBatchData(data.workOrderBatchs);
                    }
                    return this.domain.workOrderHasBatch.get(workOrderListRow.workOrder);
                });
            } else {
                return Promise.resolve(this.domain.workOrderHasBatch.get(workOrderListRow.workOrder));
            }
        }
        return Promise.resolve(false);
    }

    concatWoToBatchData(woBatches: WorkOrderOperationStepBatchDTO[]) {
        if (!this.domain.completeGroupListingData) {
            this.domain.completeGroupListingData = [];
        }
        if (!this.domain.workOrderHasBatch) {
            this.domain.workOrderHasBatch = new Map();
        }
        woBatches.forEach(workOrderBatch => {
            let showBatchPrompt = false;
            if (!isNullOrEmpty(workOrderBatch.batchesUnderWo) && workOrderBatch.batchesUnderWo.length > 0) {
                workOrderBatch.batchesUnderWo.forEach(record => {
                    if (record.groupStatus === 'O' && record.operationStatus != 'C') {
                        showBatchPrompt = true;
                    }
                });
                this.domain.completeGroupListingData = this.domain.completeGroupListingData.concat(workOrderBatch.batchesUnderWo);
            }
            this.domain.workOrderHasBatch.set(workOrderBatch.workOrder, showBatchPrompt); // use doesWorkOrderHaveBatch to check, do not use this map directly
        });
    }



    //Set the header information
    setHeaderInfo(rowData: ShopFloorWorkOrderItem): void {
        let scope = this.domain.parentScope;
        if (rowData) {
            scope.woNumber.set(rowData.workOrder);
            scope.woStatus.set(rowData.workOrderStatus);
            scope.partNumber.set(rowData.partNumber);
            scope.partNumberDesc.set(rowData.partDesc);
            scope.partRevision.set(rowData.partRevision);
            scope.orderQty.set(rowData.orderQty);
            this.domain.orderQty = scope.orderQty();
            scope.auditTrailRevision.set(rowData.auditTrailRevision);
            scope.dateInSystem.set(rowData.adddate);
            scope.dateReleased.set(rowData.jobdate);
            scope.dateCompletionScheduled.set(rowData.schCompleteDate);
            this.domain.headerWorkOrder = rowData.workOrder;
            this.domain.headerOrderQuantity = rowData.orderQty;
            this.domain.headerPartNumber = rowData.partNumber;
            scope.planNumber.set(rowData.planNumber);
            scope.planRevision.set(rowData.planRevision);
            scope.routeNumber = rowData.routeNumber;
            scope.routeCode.set(rowData.templateRouteCodeUsed);
            if (scope.sfePwadmin.allowViewWorkOrderNotes == "T") {
                scope.loadMemoText(rowData);
            }
            scope.workOrderAttachSettings.attachmentGrp = rowData.attachmentGrp;
            scope.woChangeCommentsAttachSettings.attachmentGrp = rowData.attachGrpChangeComments;
            scope.partIsOnHold.set(rowData.partIsOnHold == "T");
            this.domain.woIsActive = (rowData.rstatus == "A");
            // TFS-2434522 / TFS-2506384: Changed from mrpRouteRev to routingRevision to match SfeWorkOrderDTO
            scope.routingRevision.set(rowData.routingRevision);
            scope.alternate.set(rowData.alternate);
            scope.populateSfHeaderTextAndImage(rowData);
            scope.highestChangeEvent.set(rowData.changeEventNum);
            scope.workOrderStatus.set(rowData.workOrderStatus);
            this.setShopFloorComments(CommentsType.WO_CHANGE_COMMENTS, rowData.changeCommentsMtsn);
            this.getManufacturingPlan(rowData);
        } else {
            //no selected work order, need to clear header info
            scope.initializeSfeHeaderInfo();
        }
    }

    hasViewOnlyAccess(): boolean {
        this.domain.allowGroupManagementOperation.set(false);
        const menuAccessKey = lodash.get(this, 'sfeEntryStateParams.fromState', '') == '/app/testinspect/testinspectcreate' ? 'SNfrmSnTestInsp5' : 'SFEfrmSfeProcess822';
        if (this.userData.menuAccessMap.SFEfrmSfeProcess822 && this.userData.menuAccessMap.SFEfrmSfeProcess822.accessType === 'E') {
            this.domain.allowGroupManagementOperation.set(true);
            if (this.domain.selectedWorkOrderData && (this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData) || this.woIsViewOnly())) {
                return true;
            } else {
                return false;
            }
        } else if (this.userData.menuAccessMap.SFEfrmSfeProcess822 && this.userData.menuAccessMap.SFEfrmSfeProcess822.accessType === 'V') {
            return true;
        } else {
            return !this.validateUnAuthorizedAccess(menuAccessKey);
        }
    }

    woIsViewOnly(): boolean {
        return this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != null && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED'
            && isNullOrEmpty(this.domain.selectedWorkOrderData.holdStepOrder) && isNullOrEmpty(this.domain.selectedWorkOrderData.holdStepOrderSub)
            && this.domain.selectedWorkOrderData.manufacturingPlanRequired == "T";
    }

    populateSfHeaderTextAndImage(rowData: ShopFloorWorkOrderItem): void {
        let scope = this.domain.parentScope;
        if (rowData.shopFloorHeaderEnable === 'T') {
            scope.sfHeaderAttachImage.set(TRANSPARENT_IMAGE);
            if (rowData.shopFloorHeaderAttachGrp) {
                let params = this.prepareReqParamsForAttachmentFile(0, 0, rowData.shopFloorHeaderAttachGrp, "G", "A");
                this.getAttachmentFile(params).then(res => {
                    scope.sfHeaderAttachImage.set(res.attachment);
                });
            }
            if (rowData.shopFloorHeaderMtsn) {
                this.getMemoTextByMtsnAndModuleType(rowData.shopFloorHeaderMtsn, 'G').then(res => {
                    scope.sfHeaderText.set(res.memoHtml);
                });
            }
        } else {
            scope.sfHeaderAttachImage.set(TRANSPARENT_IMAGE);
            scope.sfHeaderText.set('');
        }
    }

    prepareReqParamsForAttachmentFile(atSn, atRev, attachGrp, moduleType, rStatus): AttachmentRequestDTO {
        let params: AttachmentRequestDTO = {
            "atSn":          atSn,
            "atRev":         atRev,
            "attachmentGrp": attachGrp,
            "moduleType":    moduleType,
            "rStatus":       rStatus,
            "businessUnit":  this.userData.businessUnit
        };
        return params;
    }

    getAttachmentFile(params: AttachmentRequestDTO): Promise<AttachmentResponseDTO> {
        return firstValueFrom(this.shopFloorExecutionService.getAttachment(params)).then(data => {
            if (data.message && data.message !== "Success: ") {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            }
            return data ? data : null;
        });
    }

    getMemoTextByMtsnAndModuleType(mtsn: number, moduleType: string): Promise<MemoResponseDTO> {
        mtsn = mtsn ? mtsn : 0;
        if (mtsn == 0) {
            return Promise.resolve({});
        } else {
            let params: MemoRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "moduleType":   moduleType,
                "rStatus":      'A',
                "mtsn":         mtsn
            };
            return firstValueFrom(this.shopFloorExecutionService.getMemoText(params)).then(data => {
                return data ? data : null;
            });
        }
    }

    // Perform check to see if user is allowed to continue processing
    //  The enum will need to change and be passed in from caller, there are 2 that apply
    //  to SFE - BEGINSFEOPERATION & COMPLETESFEOPERATION
    doCheckItemMasterControl(showItemHoldWarning: boolean): Promise<boolean> {
        let self = this.domain.parentScope;
        this.domain.canInitiateOp = true;
        self.canCompleteOp.set(true);
        let promise = this.domain.itemMasterControlFindFormComponent.loadComponent().then(element => {
            return element.getItemMasterHold(self.partNumber(), self.partHoldChecks, showItemHoldWarning);
        });

        return promise.then((result) => {
            let showedWarning = false;
            if (!result || result.length == 0) {
                self.partIsOnHold.set(false);
            } else {
                for (let i = 0; i < result.length; i++) {
                    if (result[i] == ITEM_MASTER_HOLD.BEGINSFEOPERATION) {
                        this.domain.canInitiateOp = false;
                        showedWarning = true;
                    }
                    if (result[i] == ITEM_MASTER_HOLD.COMPLETESFEOPERATION) {
                        self.canCompleteOp.set(false);
                        showedWarning = true;
                    }
                }
                self.partIsOnHold.set(true);
            }
            return showedWarning;
        });
    }

    loadWoOperationsList(selectedWorkOrderData: ShopFloorWorkOrderItem, fromNotification = false, reselect = true, afterCompletion = false): Promise<void> {
        return new Promise<void>((resolve) => {
            if (selectedWorkOrderData && selectedWorkOrderData.workOrder && selectedWorkOrderData.auditTrailRevision) {
                let params = this.getWoOpStepListParams(selectedWorkOrderData);
                this.domain.opListResPromise = firstValueFrom(this.shopFloorExecutionService.getOperationsList(params)).then(async data => {
                    await this.performOpStepListUpdate(data, selectedWorkOrderData, fromNotification, reselect, afterCompletion, resolve);
                });
            } else {
                this.setOriginalOperationGridData();
                this.domain.opGridResults = [];
                this.setSfeOperationQuickGridData();
                resolve();
            }
        });
    }

    getWoOpStepListParams(selectedWorkOrderData: ShopFloorWorkOrderItem): WorkOrderOperationRequestDTO {
        return {
            "workOrder":              selectedWorkOrderData.workOrder,
            "auditTrailRevision":     selectedWorkOrderData.auditTrailRevision,
            "businessUnit":           selectedWorkOrderData.businessUnit,
            "allowQueryLbu":          this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint == 'T' && this.userData.businessUnitObj.buIsMasterBu == 'T' ? 'T' : 'F',
            "partNumber":             selectedWorkOrderData.partNumber,
            "planNumber":             selectedWorkOrderData.planNumber,
            "planRevision":           selectedWorkOrderData.planRevision,
            "checkChangeEventNumber": selectedWorkOrderData.planApprovalStatus != null && selectedWorkOrderData.planApprovalStatus != "APPROVED",
            "changeEventNumber":      ((selectedWorkOrderData.changeEventNum && selectedWorkOrderData.changeEventNum > 0) ? (selectedWorkOrderData.changeEventNum - 1) : 0)
        };
    }

    async setLowestWoOpSelected(operationsList: ShopFloorWorkOrderStep[]): Promise<void> {
        if (operationsList && operationsList.length > 0) {
            let rowToBeSelected = {};
            for (let i = 0; i < operationsList.length; i++) {
                if (operationsList[i].operationStatus != "C" && operationsList[i].launchExternalType != "P" && operationsList[i].altOperation != "Y") {
                    rowToBeSelected = operationsList[i];
                    break;
                }
            }
            // WR-I-35480-0034.09 - if all rows are completed, select last row
            if (Object.keys(rowToBeSelected).length == 0) {
                rowToBeSelected = operationsList[operationsList.length - 1];
            }
            this.setSfeOperationQuickGridData(this.domain.originalOperationGridData());
            await this.setCurrentOperation(rowToBeSelected);
        } else if (this.tipSharedService.stateInfoService.getCurrentState().includes('/app/shopfloorexecution/sfetraceableconfiguration')) {
            this.navigate(['/app/shopfloorexecution/sfelist'], {});
        }
    }

    async performOpStepListUpdate(data: WorkOrderOperationsListResponseDTO, selectedWorkOrderData: ShopFloorWorkOrderItem,
            fromNotification: boolean,  reselect: boolean, afterCompletion: boolean = false, resolve?: ()=>void): Promise<void> {
        let selectedOperationStepsn = ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.stepSn ) ? this.domain.currentOperationInfo.woOperationStepRecord.stepSn : null;
        if (!selectedOperationStepsn && selectedWorkOrderData) {
            selectedOperationStepsn = selectedWorkOrderData.stepSn;
        }
        this.setOriginalOperationGridData();
        this.domain.opGridResults = [];
        this.setSfeOperationQuickGridData();
        if (data.message) {
            this.warningMessage.set(data.message);
            this.openWarningModel();
        } else {
            this.setOriginalOperationGridData(data.workOrderOperationsList);
            this.domain.opGridResults = data.workOrderOperationsList;
            this.domain.allShopToolsGridData = data.sfeToolUsage ? data.sfeToolUsage : [];
            this.domain.critReqToolListingData = data.requiredToolsList ? data.requiredToolsList : [];
            this.domain.opGridDataSource.refreshMapSource()
            this.setSfeOperationQuickGridData(this.domain.originalOperationGridData() ? this.domain.originalOperationGridData() : []);
            if (reselect) {
                let alreadySelectedOperation = this.domain.originalOperationGridData().find(x => (x.stepSn == selectedOperationStepsn && x.operationStatus != 'C'));
                if (alreadySelectedOperation) {
                    await this.setCurrentOperation(alreadySelectedOperation);
                } else {
                    await this.setLowestWoOpSelected(this.domain.originalOperationGridData());
                }
            }
            if (reselect) {
                this.domain.opResIndex = this.domain.opGridResults.indexOf(this.domain.currentOperationInfo.woOperationStepRecord);
            }
            if (!afterCompletion) {
                this.domain.dispatchEvent('LOAD_OPERATIONS');
            }

            let workOrderRefreshed = false;
            // if (this.domain.prevWo && this.domain.prevWo == selectedWorkOrderData.workOrder) {
            //     workOrderRefreshed = true;
            // } else {
            //     this.domain.prevWo = selectedWorkOrderData.workOrder;
            // }

            if (this.domain.prevWo && selectedWorkOrderData && this.domain.prevWo == selectedWorkOrderData.workOrder) {
                workOrderRefreshed = true;
            } else {
                this.domain.prevWo = selectedWorkOrderData ? selectedWorkOrderData.workOrder : null;
            }
            this.domain.opMapSource = new DataSource({
                "store":    this.domain.originalOperationGridData(),
                "paginate": false
            });

            if (this.domain.stepOrderChangeNotification) {
                this.refreshSfeOperationQuickGrid();
            }
            // operationListModifiedNotApproved is only populated when work order in change event and only usage was to show warning
            // But as per current requirement only change event warning needs to be shown when in change event mode
            // So the usage of operationListModifiedNotApproved is now obsolete and thats why commenting all the codes
            // edge case that user is refreshing screen waiting for wo to be approved if this is the case keep rows highlighted so they know what was changed
            this.processWorkOrderChangeEventInformationForWorkOrder(selectedWorkOrderData, data.stepsThatAreChangedInApprovedChangeEvent, fromNotification);
            this.domain.workOrderActionItemList = data.actionItemList;
            this.addRedBorderToShopDataButton();
        }
        if (resolve) {
            resolve();
        }
    }

    opListGetGridConfig(): TipGridConfig<ShopFloorWorkOrderStep> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.opGridController); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getOpListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };

        gridConfig.height = function() {
            return window.innerHeight / 1.35;
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.keyExpr = 'stepSn';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.domain.originalOperationGridData().length > 0) {
                this.domain.opGridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedOpRow.bind(this),
                })
                this.domain.opGridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedOpRow.bind(this),
                });
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.domain.isMultipleOperationStepSelected.set(e.selectedRowsData.length > 1);
            if (e.selectedRowKeys.length == 1 && e.selectedRowKeys[0] != lodash.get(this, "domain.currentOperationInfo.woOperationStepRecord.stepSn", null)) {
                this.setCurrentOperation(e.selectedRowsData[0]);
                this.disableOpStepHeaderButtons( this.domain.originalOperationGridData(), e.selectedRowsData);
            }
            let warningMessage;
            if (!this.isValidationNeededOnStepSelectionChanged) {
                this.isValidationNeededOnStepSelectionChanged = true;
            } else if (this.domain.isMultipleOperationStepSelected() && (warningMessage = this.getWarningMessageForInvalidStepSelection(e.selectedRowsData)) != "") {
                this.isValidationNeededOnStepSelectionChanged = false;
                let selectedOrDeselectedStep;
                if (e.currentDeselectedRowKeys.length) {
                    selectedOrDeselectedStep = this.domain.originalOperationGridData().find(step => step.stepSn == e.currentDeselectedRowKeys[0]);
                    e.component.selectRows(e.currentDeselectedRowKeys, true);
                } else if (e.currentSelectedRowKeys.length) {
                    selectedOrDeselectedStep = this.domain.originalOperationGridData().find(step => step.stepSn == e.currentSelectedRowKeys[0]);
                    e.component.deselectRows(e.currentSelectedRowKeys);
                }
                this.showWarningForInvalidStepSelection(selectedOrDeselectedStep, warningMessage);
            }
            // self.domain.clear();
        };
        gridConfig.onRowClick = (e) => {
            e.component.selectRows([e.key], e.component.getSelectedRowKeys().length > 1);
        };
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType == "data") {
                if (this.domain.stepsToColor) {
                    let index = this.domain.stepsToColor.findIndex(row => (row.stepOrder === e.data.stepOrder && row.stepOrderSub === e.data.stepOrderSub));
                    if (index > -1) {
                        e.rowElement.classList.add('tip-light-red-background');
                    }
                }
                if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != null && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED'
                && this.domain.selectedWorkOrderData.holdStepOrder == e.data.stepOrder && this.domain.selectedWorkOrderData.holdStepOrderSub == e.data.stepOrderSub) {
                    e.rowElement.classList.add('tip-yellow-background');
                }
                if (this.domain.stepsToColorGroups) {
                    let index = this.domain.stepsToColorGroups.findIndex(row => (row.stepOrder === e.data.stepOrder && row.stepOrderSub === e.data.stepOrderSub));
                    if (index > -1) {
                        e.rowElement.classList.add('tip-red-background');
                    }
                }
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "operationStatus") {
                if (e.data.ncFlagCount > 0) {
                    e.cellElement.classList.add('tip-red-background');
                } else if (e.data.ncClosedFlagCount > 0) {
                    e.cellElement.classList.add('tip-purple-background');
                } else if (e.data.operationStatus == "W") {
                    if (e.data.launchExternalType == "P") {
                        e.cellElement.classList.add('tip-light-gray-background');
                    } else {
                        e.cellElement.classList.add('tip-light-blue-background');
                    }
                } else if (e.data.operationStatus == "C") {
                    e.cellElement.classList.add('tip-green-background');
                } else if (e.data.operationStatus == "S" && (e.data.openFailchainNcCount > 0)) {
                    e.cellElement.classList.add('tip-orange-background');
                } else if (e.data.operationStatus == "S") {
                    e.cellElement.classList.add('tip-yellow-background');
                }
            }
        };
        gridConfig.stateStoring = this.domain.sfeOperationsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.sfeOperationsGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    showWarningForInvalidStepSelection(selectedOrDeselectedStep: ShopFloorWorkOrderStep, warningMessage: string): void {
        warningMessage = this.getVariMessage(warningMessage);
        warningMessage = warningMessage.replace("%1%", selectedOrDeselectedStep.stepOrder as unknown as string);
        warningMessage = warningMessage.replace("%2%", selectedOrDeselectedStep.stepOrderSub as unknown as string);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    compareStepOrders(step1: ShopFloorWorkOrderStep, step2: ShopFloorWorkOrderStep): number {
        if (step1.stepOrder > step2.stepOrder) {
            return 1;
        } else if (step1.stepOrder == step2.stepOrder) {
            return step1.stepOrderSub > step2.stepOrderSub ? 1 : -1;
        } else {
            return -1;
        }
    }

    getWarningMessageForInvalidStepSelection(selectedRows: ShopFloorWorkOrderStep[]): string {
        selectedRows.sort((step1, step2) => {
            return this.compareStepOrders(step1, step2);
        });
        let completedOrStartedAlternateGrpMap = [];
        for (let step of this.domain.originalOperationGridData()) {
            if (step.altOperation == 'Y' && (step.operationStatus == 'C' || step.operationStatus == 'S')) {
                completedOrStartedAlternateGrpMap[step.alternateGrp] = step.stepOrder;
            }
        }
        let selectedAlternateGrpMap =  [];
        for (let step of selectedRows) {
            if (step.altOperation == 'N') {
                continue;
            } else if ((selectedAlternateGrpMap[step.alternateGrp] && selectedAlternateGrpMap[step.alternateGrp] != step.stepOrder) ||
            (completedOrStartedAlternateGrpMap[step.alternateGrp] && completedOrStartedAlternateGrpMap[step.alternateGrp] != step.stepOrder)) {
                return "STEP_CANNOT_BE_SELECTED_OR_DESELECTED_FOR_COMPLETION";
            }
            selectedAlternateGrpMap[step.alternateGrp] = step.stepOrder;
        }
        let validSelectedStepCnt = 0;
        let filteredOriginalList = this.domain.originalOperationGridData().filter(row => {
            if (row.stepOrder > selectedRows[0].stepOrder) {
                return true;
            } else if (row.stepOrder == selectedRows[0].stepOrder) {
                return row.stepOrderSub >= selectedRows[0].stepOrderSub;
            }
        });
        for (let step of filteredOriginalList) {
            let isSelected = selectedRows.map(row => row.stepSn).includes(step.stepSn);
            let readonlyOpStep = this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != null && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED' &&
                (this.domain.selectedWorkOrderData.holdStepOrder < step.stepOrder ||
                (this.domain.selectedWorkOrderData.holdStepOrder == step.stepOrder && this.domain.selectedWorkOrderData.holdStepOrderSub <= step.stepOrderSub));
            if (isSelected && readonlyOpStep) {
                return "STEP_CANNOT_BE_SELECTED_OR_DESELECTED_FOR_COMPLETION";
            } else if (isSelected && (step.launchExternalType != 'N' || step.operationStatus == 'C')) {
                return "STEP_CANNOT_BE_SELECTED_OR_DESELECTED_FOR_COMPLETION";
            } else if (step.launchExternalType == 'P' || step.operationStatus == 'C') {
                continue;
            } else if (!isSelected && step.altOperation == 'N') {
                return "NONSEQUENTIAL_STEP_SELECTION_NOT_ALLOWED";
            } else if (!isSelected && step.altOperation == 'Y' &&
            ((!selectedAlternateGrpMap[step.alternateGrp] && !completedOrStartedAlternateGrpMap[step.alternateGrp]) ||
            (selectedAlternateGrpMap[step.alternateGrp] == step.stepOrder || completedOrStartedAlternateGrpMap[step.alternateGrp] == step.stepOrder))) {
                return "STEP_CANNOT_BE_SELECTED_OR_DESELECTED_FOR_COMPLETION";
            } else if (isSelected) {
                validSelectedStepCnt++;
            }
            if (validSelectedStepCnt == selectedRows.length) {
                return "";
            }
        }
        return (validSelectedStepCnt == selectedRows.length) ? "" : "STEP_CANNOT_BE_SELECTED_OR_DESELECTED_FOR_COMPLETION";
    }

    disableOpStepHeaderButtons(listOfOperationStep: ShopFloorWorkOrderStep[], selectedRowList: ShopFloorWorkOrderStep[]): void {
        this.domain.readonlyOpSteps.set(false);
        this.domain.readonlyGroupOpStep.set(false);
        if (!selectedRowList || !selectedRowList[0]) {
            return;
        }
        let selectedRow = selectedRowList[0];

        this.domain.readonlyOpSteps.set(this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != null && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED' && (this.domain.selectedWorkOrderData.holdStepOrder < selectedRow.stepOrder
            || (this.domain.selectedWorkOrderData.holdStepOrder == selectedRow.stepOrder && this.domain.selectedWorkOrderData.holdStepOrderSub <= selectedRow.stepOrderSub)));

        this.domain.readonlyGroupOpStep.set(this.domain.stepsToDisable && this.domain.stepsToDisable.includes(selectedRow.stepSn));

        if (lodash.isNull(selectedRow.alternateGrp) || selectedRow.operationStatus == 'C' || selectedRow.operationStatus == 'S' || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep()) {
            return;
        }
        listOfOperationStep.forEach( (opStep) => {
            if (opStep.alternateGrp == selectedRow.alternateGrp &&
                (opStep.operationStatus == 'C' || opStep.operationStatus == 'S')
                && opStep.stepOrder != selectedRow.stepOrder) {
                this.domain.readonlyOpSteps.set(true);
            }
        });
    }

    setSfeOperationQuickGridData(data: ShopFloorWorkOrderStep[] = []): void {
        this.domain.sfeOperationQuickGridData = data;
        this.angularDataService.setSfeOperationQuickGridData(this.domain.sfeOperationQuickGridData);
    }

    refreshSfeOperationQuickGrid(): void {
        let dataGrid = this.domain.sfeOperationQuickDataGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.refresh();
        }
        dataGrid = this.domain.sfeOperationQuickDataGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.refresh();
        }
    }

    processWorkOrderChangeEventInformationForWorkOrder(workOrderData: ShopFloorWorkOrderItem,
            stepsThatAreChangedInApprovedChangeEvent: WorkOrderOperationStepModifiedResponseDTO[], fromNotification: boolean = false) {
        this.populateStepsToColor(stepsThatAreChangedInApprovedChangeEvent);
        if (workOrderData.planApprovalStatus && workOrderData.planApprovalStatus != 'APPROVED') {
            if (fromNotification) {
                this.refreshSfeOperationQuickGrid();
            } else {
                let { message, workOrderHoldStepInfoNeedToDisplay } = this.generateChangeEventRelatedMessage(workOrderData.workOrder, workOrderData.holdStepOrder, workOrderData.holdStepOrderSub, false, "APPROVED");
                this.showSingleWarningMessage(message, MESSAGE_DIALOG_BOX.OK, null, {
                    "isHtmlMessage": workOrderHoldStepInfoNeedToDisplay,
                    "onModalReady": null
                }).then(() => {
                    if (!workOrderHoldStepInfoNeedToDisplay) {
                        this.domain.sfeViewOnly.set(true);
                        this.domain.disableWOButtons.set(true);
                    }
                }).finally(()=>{
                    this.focusElementById("barCodeInput");
                })
                ;
            }
        }
    }

    populateStepsToColor(stepsThatAreChangedInApprovedChangeEvent: WorkOrderOperationStepModifiedResponseDTO[]): void {
        this.domain.stepsToColor = [];

        if (stepsThatAreChangedInApprovedChangeEvent && stepsThatAreChangedInApprovedChangeEvent.length > 0) {
            let mappedOpListModifiedNotApproved = stepsThatAreChangedInApprovedChangeEvent.map(row => ({ "stepOrder": row.operationStep, "stepOrderSub": row.operationStepSub }));
            this.domain.stepsToColor.push(...mappedOpListModifiedNotApproved);
        }
    }

    generateChangeEventRelatedMessage(workOrder: string, holdStepOrder: number, holdStepOrderSub: number,
            forApprStatus: boolean, previousPlanApprovalStatus: string): {message: string, workOrderHoldStepInfoNeedToDisplay: boolean}  {
        let message = forApprStatus ? this.lang().WORK_INST_HAS_BEED_UPDATED
            : (previousPlanApprovalStatus == 'APPROVED' && !isNullOrEmpty(holdStepOrder) && !isNullOrEmpty(holdStepOrderSub))
                ? "<b>" + this.lang().WORK_ORDER_IS_TO_BE_HELD_AT_STEP_ORDER_SUB_STEP_ORDER + "</b>\n\n" + this.lang().WORK_INST_IS_BEING_CHANGED
                : previousPlanApprovalStatus == 'NEW' ?  "" : this.lang().WORK_INST_IS_BEING_CHANGED;

        let workOrderHoldStepInfoNeedToDisplay = message.includes(this.getVariMessage("WORK_ORDER_IS_TO_BE_HELD_AT_STEP_ORDER_SUB_STEP_ORDER"));

        message = message.replace('%wo%', workOrder);
        message = message.replace('%so%', holdStepOrder);
        message = message.replace('%sso%', holdStepOrderSub);

        return {
            message,
            workOrderHoldStepInfoNeedToDisplay
        };
    }

    showSingleWarningMessage(key: string, modalMode: MESSAGE_DIALOG_BOX, modalHeader?: string, additionalConfigs?:
            {isHtmlMessage: boolean, onModalReady: Function}): Promise<string> {
        if (this.domain.singleModalDialogInstance) {
            this.domain.singleModalDialogInstance.dismiss();
        }
        const additionalConfigsForSingleWarning = {
            "onModalReady": (instance) => {
                this.domain.singleModalDialogInstance = instance;
            }
        };
        return this.messageDialogBoxService.show(key, modalMode, modalHeader, lodash.merge(additionalConfigsForSingleWarning, additionalConfigs));
    }

    addRedBorderToShopDataButton(): void {
        let foundOpNote = this.isOperationNotesNotBlank();
        let found = this.getAnyOpenActionItem();
        if (found || foundOpNote) {
            $('#shopDataButton').addClass("red-border-for-button");
        } else {
            $('#shopDataButton').removeClass("red-border-for-button");
        }
    }

    addRedBorderToNonconformTab( addRedboarder?: boolean ): void {
        if (addRedboarder) {
            $('#sfe_nonconformance').addClass("red-border-for-tab");
        } else {
            $('#sfe_nonconformance').removeClass("red-border-for-tab");
        }
    }

    isOperationNotesNotBlank(): boolean {
        return  !isNullOrEmpty(this.domain.currentOperationInfo) && !isNullOrEmpty(this.domain.currentOperationInfo.woOperationStepRecord) && this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C' && !isNullOrEmpty(this.domain.operationNotes) && !isNullOrEmpty(this.domain.operationNotes.text);
    }

    getAnyOpenActionItem(): ActionItem {
        return lodash.find(this.domain.workOrderActionItemList, (record) => {
            return record.status !== 'CLS' &&
                record.stepOrder === this.domain.currentOperationInfo.woOperationStepRecord.stepOrder &&
                record.stepOrderSub === this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub &&
                record.operationCode === this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
        });
    }

    setOriginalOperationGridData(data?: any): void {
        this.domain.originalOperationGridData.set(data ? data : []);
        this.angularDataService.setOriginalOperationGridData( this.domain.originalOperationGridData());
    }

    checkForTimeLapseWarning(isCompletion: boolean = false, fromClockOn: boolean = false, completeAll: boolean = false, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let currentStepPk = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord ? this.domain.currentOperationInfo.woOperationStepRecord.gworkOrderOperStepsPk : 0 : groupManagementInfo.gworkOrderOperStepsPk;

        if (objectIsEmpty(groupManagementInfo) && (this.domain.timeLapsePrevCheck == null || this.domain.timeLapsePrevCheck == undefined || this.domain.timeLapsePrevCheck != this.domain.selectedWorkOrderData.workOrder)) {
            //clear out work order if data segments exist below -- attempting to improve performance by not calling timelapse warning
            //if call was already made and no time lapse data segments on work order
            this.domain.timeLapsePrevCheck = this.domain.selectedWorkOrderData.workOrder;
        } else if (objectIsEmpty(groupManagementInfo) && this.domain.timeLapsePrevCheck == this.domain.selectedWorkOrderData.workOrder) {
            return Promise.resolve();
        }
        var params: TimeLapseWarningDataRequestDTO = {
            "businessUnit":    this.userData.businessUnit,
            "workOrder":       objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "auditTrailRevision": objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.auditTrailRevision : groupManagementInfo.auditTrailRevision,
            "moduleName":      "SN",
            "operationStepPk": isCompletion ? currentStepPk : 0
        };
        return new Promise<void>((resolve, reject) => {
            this.shopFloorExecutionService.checkForTimeLapseWarning(params).subscribe(data => {
                if (data.message) {
                    this.domain.timeLapsePrevCheck = null;
                    this.showWarningMessageOk(data.message);
                    this.resolveSingleStepCompletionPromise(false);
                    reject();
                } else if (isCompletion && data.nonCompletableTimeLapseOpStepKeys) {
                    this.domain.timeLapsePrevCheck = null;
                    let index;
                    if (fromClockOn) {
                        index = data.nonCompletableTimeLapseOpStepKeys.findIndex(x => x.gworkOrderOperStepsPk === currentStepPk);
                    } else {
                        if (completeAll) {
                            index = data.nonCompletableTimeLapseOpStepKeys.findIndex(x =>
                                this.domain.batchList.findIndex(batch => batch.batchNumber === x.batchNumber) > -1 && x.gworkOrderOperStepsPk === currentStepPk);
                        } else {
                            index = data.nonCompletableTimeLapseOpStepKeys.findIndex(x =>
                                x.batchNumber === this.domain.currentSelectedBatch().batchNumber && x.gworkOrderOperStepsPk === currentStepPk);
                        }
                    }
                    if (index > -1) {
                        this.warningMessage.set(this.lang().NO_TIME_LAPSE_END_TIME);
                        if (!objectIsEmpty(groupManagementInfo)) {
                            this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), true);
                        } else {
                            this.showWarningMessageOk(this.warningMessage());
                        }
                        this.resolveSingleStepCompletionPromise(false);
                        reject();
                    } else {
                        resolve();
                    }
                } else if (!isCompletion && data.showTimeLapseWarning) {
                    this.domain.timeLapsePrevCheck = null;
                    this.timeLapseWarningResponseData = data;
                    this.currentTimeLapseWarneBatchIndex = 0;
                    this.domain.parentScope.isSerialized.set( this.domain.workOrderSerializable());
                    if (this.domain.parentScope.isSerialized()) {
                        this.domain.timeLapseSerializedBatchSelectGridConfig = this.getTimeLapseSerializedBatchSelectGridConfig();
                    } else {
                        this.domain.timeLapseNonSerializedBatchSelectGridConfig = this.getTimeLapseNonSerializedBatchSelectGridConfig();
                    }
                    this.initiateTimeLapseWarning().then(() => {
                        resolve();
                    });
                } else {
                    resolve();
                }
            });
        })
    }

    setStatusTimeLapseWarningBatchSelectList(timeLapseOperationDataList: TimeLapseOperationDataResponseDTO[], timeLapseBatchSelectList: TimeLapseBatchSelectListRecordDTO[]): void {
        timeLapseBatchSelectList.forEach(row => {
            row.startDateTime = frmtDateToDate(row.startDateTime);
            let timeLapse = timeLapseOperationDataList.find(x => x.batchNumber === row.batchNumber);
            row.status = "Open";
            row.startDateTime = timeLapse ? timeLapse.completionDate : null;
        });
    }

    initiateTimeLapseWarning(): Promise<void> {
        let promise = new Promise<void>((resolve) => this.domain.timeLapseWarningResolveFunc = resolve)
        this.timeLapseCommencementGridConfig = this.getTimeLapseCommencementGridConfig();
        this.timeLapseCompletionGridConfig = this.getTimeLapseCompletionGridConfig();
        let firstData = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList[this.currentTimeLapseWarneBatchIndex];
        let dateTimeRow: SfeTimeLapseOperationDataRowDTO = firstData.dateTimeRow;
        dateTimeRow.completionDate = frmtDateToDate(firstData.completionDate);
        this.timeLapseCommencementGridData.set([ dateTimeRow ]);
        this.domain.timeLapseWarningData = {};
        this.domain.timeLapseWarningData.currentTime = frmtDateToDate(this.timeLapseWarningResponseData.currentDate);
        this.domain.timeLapseBatchSelectGridData = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseBatchSelectList;
        this.setStatusTimeLapseWarningBatchSelectList(this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList, this.domain.timeLapseBatchSelectGridData);
        if (firstData.gridRows && firstData.gridRows.length > 0) {
            this.setTimeLapseAttributeValuesToGridRows(firstData.gridRows, this.timeLapseWarningResponseData.timeLapseEventsData[0].attribute);
            if (dateTimeRow.completionDate) {
                var elapsedTime = this.getTimeLapseDuration(this.domain.timeLapseWarningData.currentTime, dateTimeRow.completionDate);
                var maxDurationRow = firstData.gridRows.find(x => x.maxDuration);
                var warnMinuteRow = firstData.gridRows.find(x => x.warnMinutes);
                if (warnMinuteRow) {
                    this.domain.timeLapseWarningData.warningDate = getDateAfterDuration(warnMinuteRow.warnMinutes);
                }
                if (maxDurationRow) {
                    this.domain.timeLapseWarningData.mustCompletionDate = getDateAfterDuration(maxDurationRow.maxDuration);
                }
                firstData.gridRows.forEach(row => {
                    row.elapsedTime = elapsedTime;
                });
            }
            this.timeLapseCompletionGridData.set(firstData.gridRows);
        }
        showModal('#timeLapseWarningModal');

        function getDateAfterDuration(duration) {
            var warnDate = lodash.cloneDeep(dateTimeRow.completionDate);
            warnDate.setMinutes( warnDate.getMinutes() + duration );
            return warnDate;
        }

        return promise;
    }

    getTimeLapseCompletionGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.parentScope.sfeTimeLapseCompletionGridContainer);
        gridConfig.columns = this.shopFloorExecutionService.getTimeLapseCompletionGridColumns(this.lang());
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.height = 200;
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "elapsedTime") {
                const cssClass = this.shopFloorExecutionService.getTimeLapseCellBackgroundColor(e.data.elapsedTime,
                    e.data.minDuration, e.data.maxDuration, e.data.warnMinutes);
                if (cssClass) {
                    e.cellElement.classList.add(cssClass);
                }
            }
        };
        return gridConfig;
    }

    getTimeLapseCommencementGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.parentScope.sfeTimeLapseCommencementGridContainer);
        gridConfig.columns = this.shopFloorExecutionService.getTimeLapseCommencementGridColumns(this.lang());
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.height = 120;
        return gridConfig;
    }

    getTimeLapseNonSerializedBatchSelectGridConfig(): TipGridConfig<TimeLapseBatchSelectListRecordDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.timeLapseNonSerializedBatchSelectGenericName); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getTimeLapseNonSerializedBatchSelectGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 350;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData && e.selectedRowsData.length > 0) {
                if (e.selectedRowsData[0].status === 'Completed') {
                    e.component.selectRows([this.domain.currentSelectedTimeLapseBatchRecord], false);
                } else {
                    this.domain.currentSelectedTimeLapseBatchRecord = e.selectedRowsData[0];
                }
            }
        };

        gridConfig.onRowPrepared = (e) => {
            if (e.rowType == "data" && e.data.status === 'Completed') {
                e.rowElement.classList.add('tip-light-gray-background');
            }
        };
        this.domain.timeLapseNonSerializedBatchSelectGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.timeLapseNonSerializedBatchSelectGridContainer,
            this.domain.timeLapseNonSerializedBatchSelectGenericName, this.domain.timeLapseNonSerializedBatchSelectDataGrid.getGridInstance());
        gridConfig.stateStoring = this.domain.timeLapseNonSerializedBatchSelectGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.timeLapseNonSerializedBatchSelectGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getTimeLapseSerializedBatchSelectGridConfig(): TipGridConfig<TimeLapseBatchSelectListRecordDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.timeLapseSerializedBatchSelectGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getTimeLapseSerializedBatchSelectGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.height = 350;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            if (this.domain.timeLapseSerializedBatchPromptFirstLoad) {
                this.domain.timeLapseSerializedBatchPromptFirstLoad = false;
                //on first load, set the scrollbar to top to make the whole grid visible from top
                e.component.getScrollable().scrollTo(0);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.currentSelectedRowKeys.length > 0  && (e.currentSelectedRowKeys[0].isAssigned ||
                (this.domain.currentSelectedTimeLapseBatchRecords && this.domain.currentSelectedTimeLapseBatchRecords.length > 0
                && this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber != e.currentSelectedRowKeys[0].batchNumber))) {
                e.component.selectRows(this.domain.currentSelectedTimeLapseBatchRecords, false);
            } else {
                this.domain.currentSelectedTimeLapseBatchRecords = e.selectedRowsData;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'headerRow') {
                e.editorElement.remove();
            }
        };

        gridConfig.onRowPrepared = (e) => {
            if (e.rowType == "data" && e.data.isAssigned) {
                e.rowElement.classList.add('tip-light-gray-background');
            }
        };

        this.domain.timeLapseSerializedBatchSelectGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.timeLapseSerializedBatchSelectGridContainer,
            this.domain.timeLapseSerializedBatchSelectGenericName, this.domain.timeLapseSerializedBatchSelectDataGrid.getGridInstance());
        gridConfig.stateStoring = this.domain.timeLapseSerializedBatchSelectGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.timeLapseSerializedBatchSelectGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    resolveSingleStepCompletionPromise(success: boolean): void {
        if (this.domain.singleStepCompletionPromise) {
            this.domain.singleStepCompletionPromise(success);
        }
    }

    completions(completeAll: boolean, ignoreReqToolValidation: boolean = false, groupManagementInfo?: OperationStepBatchDTO): void {
        this.isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(groupManagementInfo);

        completeAll = completeAll  || this.isStepAlreadyReversedFromComplete;
        ignoreReqToolValidation = ignoreReqToolValidation || this.isStepAlreadyReversedFromComplete;
        this.ignoreActionItemValidationWhenCompleting = this.ignoreActionItemValidationWhenCompleting || this.isStepAlreadyReversedFromComplete;

        this.domain.completionMemoTextCache = new Map();
        this.domain.completionMemoTextFetchPromises = new Map();
        this.domain.clockOnValidationPerformedForThisOpStep = false;

        if (!this.validateOpenNcBeforeCompletingOperation(objectIsEmpty(groupManagementInfo)
            ? this.domain.currentOperationInfo.woOperationStepRecord : groupManagementInfo,
        this.isStepAlreadyReversedFromComplete)) {
            return;
        }

        if (!this.ignoreActionItemValidationWhenCompleting) {
            let actionItem = this.getAnyOpenActionItem();
            if (actionItem) {
                if (objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.operation.alwProcOpenActionItem == 'P' : groupManagementInfo.allowProWOpennc == 'P') {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_CLOSE_ACTION_ITEMS"), MESSAGE_DIALOG_BOX.OK);
                    this.resolveSingleStepCompletionPromise(false);
                    return;
                } else if (objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.operation.alwProcOpenActionItem == 'M' : groupManagementInfo.allowProWOpennc == 'M') {
                    this.messageDialogBoxService.show(this.getVariMessage("ONE_OR_MORE_ACTION_ITEMS_NOT_CLOSED"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            this.ignoreActionItemValidationWhenCompleting = true;
                            this.completions(completeAll, ignoreReqToolValidation, groupManagementInfo);
                        } else {
                            this.resolveSingleStepCompletionPromise(false);
                        }
                    });
                    return;
                }
            }
        } else {
            this.ignoreActionItemValidationWhenCompleting = false;
        }

        if (!ignoreReqToolValidation) {
            this.validateRequiredTools(completeAll);
            return;
        }
        let allPromise = [];
        if (objectIsEmpty(groupManagementInfo)) {
            allPromise.push(this.loadCustomElements());
        }

        allPromise.push(this.getWorkOrderSerialNumbersAndBatchRecordsForOpCompletion(groupManagementInfo));
        allPromise.push(this.loadInstCustomElementsForOpCompletion(groupManagementInfo));
        if (!objectIsEmpty(groupManagementInfo)) {
            allPromise.push(this.getAllOpForGroupCompletion(groupManagementInfo));
        }
        Promise.all(allPromise).then(() => {
            let allSubPromises = [];
            if (this.customDataCaptureInstView() && this.customDataCaptureInstView().length > 0) {
                allSubPromises.push(this.buildCustomDataElements(null, groupManagementInfo, true));
                this.updateInstView(this.domain.customElementsInstDataFromDb, null, this.domain.currentSelectedBatch());
            }
            allSubPromises.push(this.getSavedElementsDataAllForOpCompletion(null, groupManagementInfo));
            Promise.all(allSubPromises).then(() => {
                this.preCompletionValidation(this.domain.workOrderSerialNumbers, completeAll, groupManagementInfo, this.isStepAlreadyReversedFromComplete)
                    .then(() => {
                        if ( this.domain.workOrderSerializable()) {
                            if (completeAll) {
                                this.domain.notCompletedSerials = this.domain.notCompletedSerials.filter((x) => {
                                    return !this.domain.scrapStatusBySerial.get(x);
                                });
                                if (!this.isStepAlreadyReversedFromComplete
                                    && !this.completeAllOpenQtyValidation(this.domain.notCompletedSerials.length)) {
                                    this.resolveSingleStepCompletionPromise(false);
                                    return;
                                }
                                if (this.isStepAlreadyReversedFromComplete || this.domain.notCompletedSerials.length > 0) {
                                    this.completionQty.set(this.domain.notCompletedSerials.length);
                                    this.initiateCompletionSerialNumberValidation(this.domain.notCompletedSerials, completeAll, groupManagementInfo,
                                        this.isStepAlreadyReversedFromComplete);
                                } else {
                                    this.resolveSingleStepCompletionPromise(false);
                                }
                            } else {
                                if (!objectIsEmpty(groupManagementInfo)) {
                                    this.completePartialModalClickOK(completeAll, groupManagementInfo);
                                } else if ((this.enableCustomDataCapture() || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) && (this.customDataCaptureView().length > 0 || this.pieceLevelDataCaptureView().length > 0 || this.customDataCaptureInstView().length > 0)) {
                                    this.completePartialModalOpen();
                                } else {
                                    this.completionQty.set(null);
                                    this.showPartialCompleteModal();
                                }
                            }
                        } else {
                        // Nonserializes WO
                        //Proceed
                            if (this.isStepAlreadyReversedFromComplete || !this.priorStepOrdersIncomplete(groupManagementInfo, completeAll)) {
                                if (completeAll) {
                                    this.getCompletionQty(completeAll);
                                    if (!this.isStepAlreadyReversedFromComplete && !this.completeAllOpenQtyValidation(this.completionQty())) {
                                        this.resolveSingleStepCompletionPromise(false);
                                        return;
                                    }
                                    this.completePartialModalClickOK(completeAll);
                                } else {
                                    if (!objectIsEmpty(groupManagementInfo)) {
                                        this.completePartialModalClickOK(completeAll, groupManagementInfo);
                                    } else {
                                        this.completePartialModalOpen();
                                    }
                                }
                            } else {
                                this.resolveSingleStepCompletionPromise(false);
                            }
                        }
                    });
            });
        });
    }

    preCompletionValidation(serialNumberList: GSerialAssign[], completeAll: boolean,
                groupManagementInfo?: OperationStepBatchDTO, isStepAlreadyReversedFromComplete: boolean = false): Promise<void> {
        if (isStepAlreadyReversedFromComplete || this.isFromPartialBatchComplete()) {
            return Promise.resolve();
        } else {
            return this.prevalidate(serialNumberList, completeAll, groupManagementInfo);
        }
    }

    prevalidatePreReleaseMaterial(): void {
        this.domain.failedPreReleaseMaterialSerialNumbers = {};
    }

    prevalidate(serialNumberList: GSerialAssign[], completeAll: boolean,
                    groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        this.prevalidatePreReleaseMaterial();
        let currentOp = this.domain.currentOperationInfo;
        var params: SFEClockOnValidationsRequestDTO = {
            "workOrder":     objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "operation":     objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
            "stepOrder":     objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
            "subStepOrder":  objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
            "serialNumbers": serialNumberList ? serialNumberList.map(item => item.serialnum) : [],
        };
        let nextIdx;
        let nextOp;
        if (!objectIsEmpty(groupManagementInfo) && groupManagementInfo.allOpStepsForWo && groupManagementInfo.allOpStepsForWo.length > 0) {
            let currentOpIdx = groupManagementInfo.allOpStepsForWo.findIndex(record => record.operationCode == groupManagementInfo.operationCode && record.stepOrder == groupManagementInfo.stepOrder && record.stepOrderSub == groupManagementInfo.stepOrderSub);
            nextIdx = 1 + currentOpIdx;
            nextOp = groupManagementInfo.allOpStepsForWo;
            while (nextOp && nextOp.launchExternalType == 'P') {
                nextIdx++;
                nextOp = groupManagementInfo.allOpStepsForWo[nextIdx];
            }
        } else {
            nextIdx = 1 + this.domain.opGridResults.indexOf(currentOp.woOperationStepRecord);
            nextOp = this.domain.opGridResults[nextIdx];
            while (nextOp && nextOp.launchExternalType == 'P') {
                nextIdx++;
                nextOp = this.domain.opGridResults[nextIdx];
            }
        }
        if (nextOp) {
            params.nextOperation = nextOp.operationCode;
            params.nextStepOrder = nextOp.stepOrder;
            params.nextStepOrderSub = nextOp.stepOrderSub;
        }
        this.domain.failedOpSerialNumbers = {};
        this.domain.openNcSerialNumbers = {};
        var self = this;
        this.domain.clockOnValidationPerformedForThisOpStep = true;
        return firstValueFrom(this.shopFloorExecutionService.clockOnValidation(params)).then(data => {
            this.domain.clockOnValidationResponseForOpCompletion = data;
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else {
                let preventIfPriorIncomplete = (objectIsEmpty(groupManagementInfo)) ? self.domain.currentOperationInfo.operation.preventIfPriorIncomplete : groupManagementInfo.preventIfPriorIncomplete;
                if (preventIfPriorIncomplete == "T" && data.failedOpList.length > 0) {
                    this.setFailedOpSerialNumbers(data.failedOpList, groupManagementInfo);
                } else {
                    for (let serialNumber of data.openNcList) {
                        this.domain.openNcSerialNumbers[serialNumber] = true;
                    }
                }
            }
        });
    }

    setFailedOpSerialNumbers(failedOpList: OperationCodeFailedDTO[], groupManagementInfo?: OperationStepBatchDTO): void {
        let lastInCompleteOperation = null;
        let gridData = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.allOpStepsForWo : lodash.cloneDeep( this.domain.originalOperationGridData());
        let row = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo : this.domain.currentOperationInfo.woOperationStepRecord;

        if (!gridData) {
            return;
        }

        gridData.sort((a, b) => {
            if (a.stepOrder == b.stepOrder) {
                return a.stepOrderSub < b.stepOrderSub ? -1 : 1;
            } else {
                return a.stepOrder < b.stepOrder ? -1 : 1;
            }
        });

        let selectedRowIndex = gridData.findIndex(gWoOperationStep => gWoOperationStep.gworkOrderOperStepsPk === row.gworkOrderOperStepsPk);

        for (let i = selectedRowIndex - 1; i >= 0; i--) {
            if (gridData[i].operationStatus != 'C') {
                lastInCompleteOperation = gridData[i];
                break;
            }
        }

        if (lastInCompleteOperation != null) {
            let latestFailedOp = failedOpList.find(element => element.stepOrder == lastInCompleteOperation.stepOrder && element.stepOrderSub == lastInCompleteOperation.stepOrderSub);
            if (latestFailedOp != null) {
                latestFailedOp.serialList.forEach(serial => {
                    this.domain.failedOpSerialNumbers[serial.serialNumber] = true;
                });
            }
        }
    }

    getSavedElementsDataAllForOpCompletion(snTransHistSn: number, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        if (!objectIsEmpty(groupManagementInfo) && lodash.size(this.domain.saveElementDataForGroupManagment) > 0) {
            let savedCustomDataElementsForStep = this.domain.saveElementDataForGroupManagment.find(savedCustomDataDto =>
                savedCustomDataDto.stepSn == groupManagementInfo.minStepSn);
            if (!objectIsEmpty(savedCustomDataElementsForStep)) {
                this.populateAndUpdateViewsWithSavedData(savedCustomDataElementsForStep.customElementData,
                    savedCustomDataElementsForStep.assetCustomData, groupManagementInfo, snTransHistSn);
            }
            return Promise.resolve();
        } else {
            return this.getSavedElementsDataAll(snTransHistSn, groupManagementInfo, true)
        }
    }

    getSavedElementsDataAll(snTransHistSn: number, groupManagementInfo?: OperationStepBatchDTO, fromCompletion: boolean = false) {
        return this.getMinStepSn(groupManagementInfo).then(minStepSn => {
            if (minStepSn) {
                return this.getSavedElementsDataAllByMinStepSn(minStepSn, snTransHistSn, groupManagementInfo, fromCompletion); // ModuleSn
            }
        });
    }

    getSavedElementsDataAllByMinStepSn(minStepSn: number, snTransHistSn: number, groupManagementInfo?: OperationStepBatchDTO, fromCompletion: boolean = false): Promise<void> {
        if (minStepSn) {
            let params: CustomElementGetSaveDataRequestDTO = {
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    objectIsEmpty(groupManagementInfo) ? "shopData" : "specificInstructions",
                "rStatus":       "A"
            };
            return firstValueFrom(this.shopFloorExecutionService.getSavedCustomElementDataForSnAll(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessageOk(message);
                } else {
                    this.populateAndUpdateViewsWithSavedData(data.customElementsData, data.assetCustomData, groupManagementInfo, snTransHistSn, fromCompletion);
                }
            });
        }
    }

    populateAndUpdateViewsWithSavedData(customElementsData: SnCustomData[], assetCustomData: SnAssetCustomData[],
                groupManagementInfo?: OperationStepBatchDTO, snTransHistSn?: number, fromCompletion: boolean = false): void {
        if (customElementsData) {
            this.customElementsDataFromDb = customElementsData;
            if (assetCustomData && assetCustomData.length > 0) {
                this.recordAssetSavedData = assetCustomData;
            }
            let batchRecord = objectIsEmpty(groupManagementInfo) ? this.domain.currentSelectedBatch() : groupManagementInfo;
            if (this.customDataCaptureView() && this.customDataCaptureView().length > 0) {
                this.updateView(customElementsData, snTransHistSn, batchRecord, false, groupManagementInfo);
            }
            if (objectIsEmpty(groupManagementInfo)) {
                this.getSerialsToDisplayPieceLevelData(customElementsData, null, fromCompletion);
            }
        }
    }

    getAllOpForGroupCompletion(groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let stepCandidateDetailsForSpecificWo = this.findWorkOrderSpecificGroupStepCandidate(groupManagementInfo.workOrder);
        let allStepsForWo = [];
        if (lodash.size(stepCandidateDetailsForSpecificWo) > 0) {
            allStepsForWo = stepCandidateDetailsForSpecificWo[0].allStepsInWo;
        }
        groupManagementInfo.allOpStepsForWo = allStepsForWo;
        return Promise.resolve();
    }

    loadInstCustomElementsForOpCompletion(groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        if (!objectIsEmpty(groupManagementInfo) && lodash.size(this.domain.instructionDataList) > 0) {
            // TODO Migration, not sure how to solve this
            let stepSpecificInstructionDetail;//  = this.domain.instructionDataList.find(instDetail => instDetail.stepSn == groupManagementInfo.stepSn);
            if (!objectIsEmpty(stepSpecificInstructionDetail)) {
                this.retrieveCustomDataElementsFromInstructionData(stepSpecificInstructionDetail);
                return Promise.resolve();
            }
        }
        return this.loadInstCustomElements(groupManagementInfo);
    }

    retrieveCustomDataElementsFromInstructionData(instructionDetail: SFEInstructionDataResponseDTO): void {
        if (instructionDetail.instructionData && instructionDetail.instructionData.length > 0) {
            for (var a = 0; a < instructionDetail.instructionData.length; a++) {
                let operationLevelElements = this.getElementsByLevel(instructionDetail.instructionData[a].customElementsData, "O");
                this.populateInstPkToCustomElement(operationLevelElements, instructionDetail.instructionData[a]);
                this.customDataCaptureInstView.set(this.customDataCaptureInstView().concat(operationLevelElements));
                this.customRecordDetail = instructionDetail.instructionData[a] ? instructionDetail.instructionData[a].customRecordDetail : null;
            }
            for (let i = 0; i < this.customDataCaptureInstView().length; i++) {
                this.customDataCaptureInstView()[i].id = this.customDataCaptureInstView()[i].elementId;
                this.customDataCaptureInstView()[i].isRequired = this.customDataCaptureInstView()[i].isRequired === "T" ? true : false;
            }
        }
        // Bug 2659676: sync enable flag with loaded view so it isn't stale-false when the view has elements
        this.domain.sfeInstEnableCustomDataCapture = this.customDataCaptureInstView().length > 0;
    }

    loadInstCustomElements(groupManagementInfo): Promise<void> {
        this.customDataCaptureInstView.set([]);
        let operationStepObj;
        let workOrderObj;
        if (objectIsEmpty(groupManagementInfo)) {
            operationStepObj = this.domain.currentOperationInfo ? this.domain.currentOperationInfo.woOperationStepRecord : null;
            workOrderObj = this.domain.selectedWorkOrderData;
        } else {
            operationStepObj = groupManagementInfo;
            workOrderObj = groupManagementInfo;
        }
        if ( operationStepObj && workOrderObj &&
            (workOrderObj.manufacturingPlanRequired != "T" || (workOrderObj.planNumber && workOrderObj.planRevision))) {
            /* This request object should always be consistent with instruction fetching api call for sfe instruction screen
            located on sfeInstruction.controller file inside the method getSpecificInstructions */
            let request = {
                "operationCode":          operationStepObj.operationCode,
                "partNumber":             workOrderObj.partNumber,
                "partRevision":           workOrderObj.partRevision,
                "workOrder":              operationStepObj.workOrder,
                "stepOrder":              operationStepObj.stepOrder,
                "subStepOrder":           operationStepObj.stepOrderSub,
                "routeCode":              workOrderObj.templateRouteCodeUsed,
                "routeNumber":            workOrderObj.templateRouteNumberUsed,
                "businessUnit":           this.userData.businessUnit,
                'planNumber':             operationStepObj.planNumber,
                'planRevision':           operationStepObj.planRevision,
                'isFromSFEInstruction':   true,
                'opcodeRevision':         operationStepObj.opcodeRevision,
                'goperationHistPk':       operationStepObj.goperationHistPk,
                'checkChangeEventNumber': this.isCurrentSelectedWorkOrderInProcessOfChangeEvent(workOrderObj),
                'changeEventNumber':      this.getChangeEventNumberForFetchingSpecInst(workOrderObj)
            };

            return firstValueFrom(this.shopFloorExecutionService.getSFEInstructionData(request))
                .then(data => {
                    if ( data.message && data.messageType == 'ERROR' ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.retrieveCustomDataElementsFromInstructionData(data);
                    }
                } );
        }
    }

    isCurrentSelectedWorkOrderInProcessOfChangeEvent(workOrderData?: ShopFloorWorkOrderItem): boolean {
        if (objectIsEmpty(workOrderData)) {
            workOrderData = lodash.get(this, "domain.selectedWorkOrderData", null);
        }
        return workOrderData && workOrderData.planApprovalStatus != null && workOrderData.planApprovalStatus != "APPROVED";
    }

    getChangeEventNumberForFetchingSpecInst(workOrderData?: ShopFloorWorkOrderItem): number {
        if (objectIsEmpty(workOrderData)) {
            workOrderData = lodash.get(this, "domain.selectedWorkOrderData", null);
        }
        let changeEventNum = lodash.get(workOrderData, "changeEventNum", 0);
        return this.isCurrentSelectedWorkOrderInProcessOfChangeEvent(workOrderData) ? changeEventNum - 1 : changeEventNum;
    }

    getWorkOrderSerialNumbersAndBatchRecordsForOpCompletion(groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        this.domain.serialNumbersInfoFetchedForCompletion = true;
        if (objectIsEmpty(groupManagementInfo)) {
            return this.getWorkOrderSerialNumbers(groupManagementInfo, false);
        } else {
            let stepCandidateDetailsForSpecificWo = this.findWorkOrderSpecificGroupStepCandidate(groupManagementInfo.workOrder);
            if (lodash.size(stepCandidateDetailsForSpecificWo) > 0) {
                let serialAssignList = stepCandidateDetailsForSpecificWo[0].gSerialAssignList;
                let serialsUnassignList = stepCandidateDetailsForSpecificWo[0].gSerialUnassigned;
                let serializedWorkOrder = stepCandidateDetailsForSpecificWo[0].serializedWorkOrder;
                this.setWorkOrderSerialRelatedFields(serializedWorkOrder, serialAssignList, serialsUnassignList, groupManagementInfo);
                return this.getBatchInfo(groupManagementInfo);
            } else {
                return Promise.resolve();
            }
        }
    }

    findWorkOrderSpecificGroupStepCandidate(workOrder: string): OpCodeSpecificSerializedGroupCreateInfoDTO[] {
        if (lodash.size(this.domain.groupCreationStepsCandidateDetailInfo) > 0) {
            return this.domain.groupCreationStepsCandidateDetailInfo.filter(detailInfo =>
                detailInfo.workOrder.workOrder == workOrder);
        } else {
            return [];
        }
    }

    completeAllOpenQtyValidation(completableQty: number): boolean {
        if ((this.enableCustomDataCapture() || this.customDataCaptureInstView().length > 0 || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) && (this.customDataCaptureView().length > 0 || this.customDataCaptureInstView().length > 0)) {
            let openQty = 0;
            if (this.domain.batchList.length > 0) {
                this.domain.batchList.forEach(batchRecord => {
                    if (batchRecord.status == 'O') {
                        openQty += batchRecord.quantity;
                    }
                });
            }
            if (openQty < completableQty) {
                let preventionMsg = this.getVariMessage("NO_OPEN_BATCH_RECORDS_ARE_AVAILABLE_TO_ASSOCIATE_TO_THIS_COMPLETION_ACTION");
                this.messageDialogBoxService.show(preventionMsg, MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    getIsStepAlreadyReversedFromComplete(groupManagementInfo: OperationStepBatchDTO): boolean {
        let currentOperationInfo = lodash.get(this, "domain.currentOperationInfo.woOperationStepRecord", null);
        let operationStepObj = objectIsEmpty(groupManagementInfo) ? currentOperationInfo : groupManagementInfo;
        if (!objectIsEmpty(operationStepObj)) {
            return operationStepObj.isStepReversedFromComplete === "T";
        }
        return false;
    }

    validateOpenNcBeforeCompletingOperation(operationStepObj: ShopFloorWorkOrderStep|OperationStepBatchDTO,
            isStepAlreadyReversedFromComplete: boolean): boolean {
        if (!this.domain.workOrderSerializable() && !isStepAlreadyReversedFromComplete) {
            if (operationStepObj.openNcCount > 0) {
                this.messageDialogBoxService.show(this.getVariMessage("OPERATION_CANNOT_BE_COMPLETED_WITH_OPEN_NONCONFORMANCE"), MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    //Validate required tools usage
    validateRequiredTools(completeAll: boolean): void {
        const promise = this.getLatestRequiredTools();
        if (promise) {
            promise.then(() => {
                let opToolUsageData = this.domain.allShopToolsGridData;
                let critRequiredTools = lodash.cloneDeep(this.domain.critReqToolListingData);
                let currentOperation = this.domain.originalOperationGridData().find(item => {
                    return this.domain.currentOperationInfo.operation.operationCode == item.operationCode
                        && this.domain.currentOperationInfo.operation.businessUnit == item.businessUnit
                        && this.domain.currentOperationInfo.operation.revision == item.opcodeRevision;
                });

                if (currentOperation != null && opToolUsageData.length > 0 && critRequiredTools.length > 0) {
                    let filteredToolUsageData = opToolUsageData.filter(item => {
                        return ( currentOperation.operationCode === item.operation )
                        // && ( currentOperation.partNumber === item.partNumber )
                        && ( currentOperation.stepOrder === item.stepOrder )
                        && ( currentOperation.stepOrderSub === item.stepOrderSub );
                    });
                    critRequiredTools = critRequiredTools.filter(item => {
                        return (currentOperation.operationCode === item.operationCode)
                        && (currentOperation.opcodeRevision === item.revision)
                        && (currentOperation.businessUnit === item.businessUnit);
                    });
                    this.normalizeAllReqAssetValid(critRequiredTools);
                    this.compareToolNumAndAssetNumValid(filteredToolUsageData, critRequiredTools);
                }
                let unSatisfiedRequiredTools = critRequiredTools.filter(item => item.req_satisfied == false);
                if (unSatisfiedRequiredTools.length > 0) {
                    let operationCode = currentOperation.operationCode;
                    if (this.domain.snSetup.toolNumbersEntered == 'P') {
                        let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_SOFT_WARN_FOR_OPERATION");
                        warningMessage = warningMessage.replace("%1%", operationCode);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else if (this.domain.snSetup.toolNumbersEntered == 'M') {
                        let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_PREVENT_WARN_FOR_OPERATION");
                        warningMessage = warningMessage.replace("%1%", operationCode);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == MESSAGE_DIALOG_BOX.YES) {
                                    this.completions(completeAll, true);
                                }
                            });
                    }
                    this.domain.singleStepCompletionPromise(false);
                } else {
                    this.completions(completeAll, true);
                }
            });
        }
    }

    getLatestRequiredTools(): Promise<void> {
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder && this.domain.selectedWorkOrderData.auditTrailRevision
            && this.domain.currentOperationInfo.woOperationStepRecord) {
            let params = {
                "workOrder":      this.domain.selectedWorkOrderData.workOrder,
                "businessUnit":   this.userData.businessUnit,
                "partNumber":     this.domain.selectedWorkOrderData.partNumber,
                "operationCode":  this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":      this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":   this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "opcodeRevision": this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision
            };
            return firstValueFrom(this.shopFloorExecutionService.getShopRecordToolsData(params)).then(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    this.domain.allShopToolsGridData = data.sfeToolUsage ? data.sfeToolUsage : [];
                    this.domain.critReqToolListingData = data.requiredToolsList ? data.requiredToolsList : [];
                }
            });
        }
    }

    normalizeAllReqAssetValid(critRequiredToolsData: OpCritRequiredToolsExtended[]): void {
        critRequiredToolsData.forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNumValid(toolUsageData: SFEToolUsageDTO[], critRequiredToolsData: OpCritRequiredToolsExtended[]): void {
        for (let item of toolUsageData) {
            let flag = false;
            for (let item2 of critRequiredToolsData) {
                if (item.toolNum == item2.assetName
                    && item2.assetType === 'N'
                    && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamilyValid(item, critRequiredToolsData);
            }
        }
    }

    compareToolFamilyAndAssetFamilyValid(element: SFEToolUsageDTO, critRequiredToolsData: OpCritRequiredToolsExtended[]): void {
        for (let item of critRequiredToolsData) {
            if (element.toolFamily != null
                && element.toolFamily == item.assetName
                && item.assetType === 'F'
                && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    loadCustomElementsAndUiLayout(groupManagementInfo?: OperationStepBatchDTO, fromShopDataModal: boolean = false): Promise<void> {
        return this.loadSfeUILayout(groupManagementInfo, fromShopDataModal).then(uiLayoutResult => {
            return this.loadCustomElements(groupManagementInfo, this.domain.customElementsAssociatedToTheGroupOp).then(() => {
                if( this.enableCustomDataCapture()) {
                    $("#customElementsTab").trigger("click");
                }
                this.setDataSegmentsBasedOnUiLayout(uiLayoutResult);
            })
        });
    }

    loadCustomElements(groupManagementInfo?: OperationStepBatchDTO, customElementList?: SfeCustomElementsInfo): Promise<void> {
        this.customDataCalculationElements = [];
        this.elementIdtoCustomElement = new Map();
        this.editedCustomDataCalcId = null;
        this.isCustomElementEdited.set(false);
        this.sortableOptionsCustomDataCaptureView = {
            'disabled':    true
        };
        this.customDataCaptureView.set([]);
        this.pieceLevelGridFirstRender = true;
        this.pieceLevelDataCaptureView.set([]);
        this.pieceLevelElementsGridData.set([]);
        this.customElementData.set({});
        this.customElementMaterialAllocation = new Map();
        this.deletedMaterialAllocation = new Map();
        this.loadPromptInventoryGridData(false, groupManagementInfo);
        this.enableCustomDataCapture.set(false);
        this.expirationWarningFromMaterialAllocationLoad = false;
        if (!objectIsEmpty(groupManagementInfo)) {
            if (!isNullOrEmpty(customElementList)) {
                return this.assignCustomElements(customElementList, groupManagementInfo);
            }
        } else {
            let params: CustomElementGetRequestDTO = {
                "moduleFk":   this.domain.currentOperationInfo.operation.goperationPk,
                "moduleRev":  this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                "moduleName": "SN",
                "screenName": "shopData"
            };
            this.setHasCustomElementData(params.moduleFk, params.moduleRev, params.moduleName);
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                return firstValueFrom(this.shopFloorExecutionService.getAllCustomElements(params)).then(data => {
                    return this.assignCustomElements(data as SfeCustomElementsInfo);
                });
            }
        }
        return Promise.resolve();
    }

    setHasCustomElementData(moduleFk: number, moduleRev: number, moduleName: string): void {
        this.domain.hasCustomElement = {
            "moduleFk":   moduleFk,
            "moduleRev":  moduleRev,
            "moduleName": moduleName
        };
    }

    assignCustomElements(data: SfeCustomElementsInfo, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let message = data.message;
        if (message) {
            this.showWarningMessageOk(message);
        } else {
            if (data.customRecordDetail) {
                this.enableCustomDataCapture.set(data.customRecordDetail.enableCustomDataCapture === 'T');
                this.printLabelFlag = data.customRecordDetail.printLabel;
                this.labelHeader = data.customRecordDetail.labelHeader;
                if (groupManagementInfo) {
                    this.domain.hasCustomDataCapure = this.enableCustomDataCapture();
                }
            }
            // this.customElementAttachmentBarSettings = [];
            if (data.elements && data.elements.length > 0) {
                let asyncPromises: Promise<any>[] = [];
                this.customDataCaptureView.set(this.getElementsByLevel(data.elements, "O")); //Operation level elements
                // changing elementType from datetime to datetimewithstamp to enable stamp functionality
                this.customDataCaptureView().forEach(element => {
                    if (element.elementType == 'datetime') {
                        element.elementType = 'datetimewithstamp';
                    }
                });

                let timeLapseElement = this.customDataCaptureView().find(element => element.elementType === 'timeLapseEvent');
                this.setTimeLapseRowsInfo(timeLapseElement, "shopData", this.customDataCaptureView().indexOf(timeLapseElement));

                this.pieceLevelDataCaptureView.set(this.getElementsByLevel(data.elements, "P"));    //Piece level elements
                //For piece level
                for (let i = 0; i < this.pieceLevelDataCaptureView().length; i++) {
                    this.pieceLevelDataCaptureView()[i].isRequired = this.pieceLevelDataCaptureView()[i].isRequired === "T" ? true : false;
                    if (this.pieceLevelDataCaptureView()[i].attributes) {
                        let lData = JSON.parse(this.pieceLevelDataCaptureView()[i].attributes);
                        lData.tempNumMaxValue = lodash.clone(lData.numMaxValue);
                        lData.tempNumMinValue = lodash.clone(lData.numMinValue);
                        lData.numMaxValue = null;
                        lData.numMinValue = null;
                        for (var key in lData) {
                            this.pieceLevelDataCaptureView()[i][key] = lData[key];
                        }
                    }
                }
                let orderQty = objectIsEmpty(groupManagementInfo) ? this.getStepQty() : groupManagementInfo.workOrderQty;
                //For operation level
                for (let i = 0; i < this.customDataCaptureView().length; i++) {
                    //
                    this.customDataCaptureView()[i].addedToCustomDTO = false; //To support duplicate element saving
                    this.customDataCaptureView()[i].id = this.customDataCaptureView()[i].elementId;
                    this.customDataCaptureView()[i].isRequired = (!isNullOrEmpty(this.customDataCaptureView()[i].isRequired) && (this.customDataCaptureView()[i].isRequired === "T"
                    || this.customDataCaptureView()[i].isRequired == true)) ? true : false;
                    this.customDataCaptureView()[i].isPrintIconVisible = this.customDataCaptureView()[i].canPrint;
                    this.customDataCaptureView()[i].mruCapable = this.customDataCaptureView()[i].mruCapable === "T" ? true : false;
                    this.customDataCaptureView()[i].isVisible = true;
                    this.customDataCaptureView()[i].canDelete = false;
                    if (orderQty == 1) {
                        this.customDataCaptureView()[i].ngClickEvent = this.preventPriorCheckOnCustomElement.bind(this);
                    }
                    this.customDataCaptureView()[i].startStampClickEvent = this.startStampClickEvent.bind(this);
                    this.customDataCaptureView()[i].stopStampClickEvent = this.stopStampClickEvent.bind(this);
                    this.customDataCaptureView()[i].ngChangeEvent = this.customeElementDataUpdated.bind(this);
                    this.customDataCaptureView()[i].dataSource = this.customElementData();
                    this.customDataCaptureView()[i].dataSourceName = "customElementData";
                    if (this.customDataCaptureView()[i].elementType === 'timeControlled') {
                        this.customDataCaptureView()[i].width = "col-xs-12 col-sm-8 col-md-8";
                        this.customDataCaptureView()[i].startDateFieldChangeEvent = (e: Event, el: SfeTipQaUiElement) => this.startStampClickEvent(e, el, undefined, true);
                        this.customDataCaptureView()[i].stopDateFieldChangeEvent = (e: Event, el: SfeTipQaUiElement) => this.stopStampClickEvent(e, el, true);
                    }
                    if (this.customDataCaptureView()[i].elementType === 'timeLapseEvent') {
                        this.customDataCaptureView()[i].width = "col-xs-12 col-sm-12 col-md-12";
                    }
                    if (this.customDataCaptureView()[i].elementType === 'datetime') {
                        this.customDataCaptureView()[i].showStampUnStampButton = true;
                    }
                    this.customDataCaptureView()[i].bindValue = this.customDataCaptureView()[i].elementId;
                    this.customDataCaptureView()[i].bindValue2 = this.customDataCaptureView()[i].elementId + 'ev2';
                    this.customDataCaptureView()[i].bindValue3 = this.customDataCaptureView()[i].elementId + 'ev3';
                    //Convert String to JSON object
                    if (this.customDataCaptureView()[i].attributes &&
                        this.customDataCaptureView()[i].elementType != 'timeLapseEvent') {
                        let lData = JSON.parse(this.customDataCaptureView()[i].attributes);
                        lData.tempNumMaxValue = lodash.clone(lData.numMaxValue);
                        lData.tempNumMinValue = lodash.clone(lData.numMinValue);
                        lData.numMaxValue = null;
                        lData.numMinValue = null;
                        for (let key in lData) {
                            this.customDataCaptureView()[i][key] = lData[key];
                        }
                    }
                    if (this.customDataCaptureView()[i].defaultSelectedOption) {
                        this.customElementData()[this.customDataCaptureView()[i].bindValue] = this.customDataCaptureView()[i].defaultSelectedOption;
                    } else {
                        this.customElementData()[this.customDataCaptureView()[i].bindValue] = null;
                    }
                    if (this.customDataCaptureView()[i].maxLimitTc) {
                        this.customDataCaptureView()[i].minLimitTc = this.customDataCaptureView()[i].minLimitTc ? this.customDataCaptureView()[i].minLimitTc : 0;
                        //this.customElementData()[this.customDataCaptureView()[i].bindValue4] = this.customDataCaptureView()[i].maxLimitTc;
                    }
                    if (this.customDataCaptureView()[i].elementType === 'attachmentbarWithTextarea') {
                        this.customDataCaptureView()[i].attachmentSettings = this.getAttachmentSettings(false, groupManagementInfo);
                        this.customDataCaptureView()[i].attachmentSaveEvent = (event?: Event, element?: TipQaUiElement) => {
                            element.attachmentSettings.attachmentGrp = event as unknown as number;
                            this.customeElementDataUpdated();
                            if (!this.customElementData()[this.customDataCaptureView()[i].id]) {
                                this.customElementData()[this.customDataCaptureView()[i].id] = "";
                            }
                        };
                    }
                    if (this.customDataCaptureView()[i].elementType === 'spcDataEntry') {
                        this.customElementData()[this.customDataCaptureView()[i].bindValue] = true;
                        this.customDataCaptureView()[i].startSessionEvent = this.startSessionEvent.bind(this);
                        this.customDataCaptureView()[i].viewPastResultsEvent = this.viewPastResultsEvent.bind(this);
                        if (this.customDataCaptureView()[i].method == '%') {
                            this.customDataCaptureView()[i].methodDesc = this.lang().PERCENTAGE;
                        } else {
                            this.customDataCaptureView()[i].methodDesc = this.lang().FIXED_SIZE;
                        }
                        let sampleSize = this.customDataCaptureView()[i].sampleSize > 1 ? this.customDataCaptureView()[i].sampleSize : 1;
                        if (this.customDataCaptureView()[i].method === '%') {
                            this.setSpcDataEntrySampleQtyForPercentage(this.customDataCaptureView()[i]);
                        } else {
                            this.customDataCaptureView()[i].sampleQty = sampleSize;
                        }
                        this.customDataCaptureView()[i].showSpcDataEntryGrid = this.customDataCaptureView()[i].showSpcDataEntryGrid || false;
                        this.customDataCaptureView()[i].spcDataEntryListContainer = GRID_CONTAINERS_GENERIC_NAMES.SPC_DATA_ENTRY_LIST_CONTAINER + this.customDataCaptureView()[i].label;
                        this.customDataCaptureView()[i].spcDataEntryGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPC_DATA_ENTRY_GENERIC_NAME + this.customDataCaptureView()[i].label;
                        this.customDataCaptureView()[i].spcDataEntryList = this.customDataCaptureView()[i].spcDataEntryList || [];
                        this.customDataCaptureView()[i].spcDataEntryListConfig = this.getSpcDataEntryGridConfig(this.customDataCaptureView()[i]);
                        this.customDataCaptureView()[i].spcDataEntryCanEdit = this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
                    }
                    if (this.customDataCaptureView()[i].elementType === 'input' ||
                        this.customDataCaptureView()[i].elementType === 'number' ||
                        this.customDataCaptureView()[i].elementType === 'spcDataEntry') {
                        this.customDataCaptureView()[i].isMachineCapable = this.customDataCaptureView()[i].machineCapable == 'T';
                        this.customDataCaptureView()[i].disableMachineEvent = this.isMachineDisabled.bind(this);
                        this.customDataCaptureView()[i].machineEvent = this.machine.bind(this);
                        this.customDataCaptureView()[i].acceptPolingValueEvent = this.acceptPolingValueForMachineFunction.bind(this);
                    }

                    if (this.customDataCaptureView()[i].elementType === 'number') {
                        this.customDataCaptureView()[i].maxlength = 10;
                        this.customDataCaptureView()[i].ngBlurEvent = this.numberToleranceValidation.bind(this);
                    }

                    if (this.customDataCaptureView()[i].elementType === 'recordAsset' && this.customDataCaptureView()[i].assetInputType === "undefined") {
                        this.buildRecordAssetElementForUndefinedInputType(this.customDataCaptureView()[i]);
                    } else if (this.customDataCaptureView()[i].elementType === 'recordAsset') {
                        // TFS 2618823: Capture element reference before async call to avoid closure issues
                        const currentElement = this.customDataCaptureView()[i];
                        const currentIndex = i;

                        let getAssetSpecParam = {
                            "GUiCustomRecordsPk": data.customRecordDetail.guiCustomRecordsPk,
                            "GUiElementsId":      currentElement.elementId,
                            "screenName":         "shopData",
                            "businessUnit":       this.userData.businessUnit
                        };
                        let assetSpecPromise = firstValueFrom(this.shopFloorExecutionService.getGUiAssetSpecData(getAssetSpecParam)).then(data => {
                            if (data.message) {
                                let message = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.groupToRequiredAssetValMap = new Map();
                                if (data.assetSpecData && data.assetSpecData.length > 0) {
                                    this.domain.recordAssetGroupsGridData = data.assetSpecData;
                                } else {
                                    
                                    this.domain.recordAssetGroupsGridData = currentElement.recordAssetGroupsGrid ? currentElement.recordAssetGroupsGrid : [];
                                }
                                // TFS 2618823: Calculate isRequired but don't set on parent until after subElements
                                let calculatedIsRequired = false;
                                let subElements = [];
                                if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                                    let groupNames = [];
                                    let groupsToShow = [];
                                    this.domain.recordAssetGroupsGridData.forEach(record => {
                                        if (!groupNames.includes(record.groupName)) {
                                            this.groupToRequiredAssetValMap.set(record.groupNo, [record.assetValue]);
                                            groupNames.push(record.groupName);
                                            groupsToShow.push(record);
                                        } else {
                                            if (!this.groupToRequiredAssetValMap.has(record.groupNo)) {
                                                this.groupToRequiredAssetValMap.set(record.groupNo, []);
                                            }
                                            this.groupToRequiredAssetValMap.get(record.groupNo).push(record.assetValue);
                                        }
                                    });
                                    //TWJ-3721: For record asset segment, only group level required checkbox will be applicable
                                    //therefore element isRequired needs to be derived from group level checkboxes
                                    
                                    
                                    for (let j = 0; j < groupsToShow.length; j++) {
                                        
                                        let elem = lodash.clone(currentElement);
                                        elem.isRequired = groupsToShow[j].isRequired == 'T' ? true : false;
                                       
                                        calculatedIsRequired = calculatedIsRequired || elem.isRequired;
                                        elem.drawRedBorder = elem.isRequired;
                                        // TFS 2618823: tip-qa-ui template checks 'required' property, not 'isRequired'
                                        elem.required = elem.isRequired;
                                        let label;
                                        
                                        if (currentElement.assetInputType == 'assetNumber') {
                                            label = this.lang().RECORD_ASSET_NUMBER_WHEN_USED;
                                            elem.label = label.replace('%1%', groupsToShow[j].groupName ?  groupsToShow[j].groupName : '');
                                        } else if (currentElement.assetInputType == 'assetFamily') {
                                            label = this.lang().RECORD_ASSET_FAMILY_WHEN_USED;
                                            elem.label = label.replace('%1%', groupsToShow[j].groupName ?  groupsToShow[j].groupName : '');
                                        } else {
                                            // TFS 2618823: When assetInputType is undefined, use existing label
                                        }
                                        
                                        elem.id = currentElement.id + "-" + j;
                                        elem.ngBlurEvent = this.assetNumberLostFocus.bind(this);
                                        elem.ngFocusEvent = this.assetNumberGotFocus.bind(this);
                                        elem.maxlength = 32;
                                        elem.hasValidInput = true;
                                        elem.labelOrig = elem.label;
                                        elem.groupNo = groupsToShow[j].groupNo;
                                        elem.bindValue = this.formKeyForRecordAssetDataSegment(currentElement.elementId, groupsToShow[j].groupNo);
                                        const capturedElem = elem;
                                        capturedElem.ngChangeEvent = (event: Event, parentElem: SfeTipQaUiElement) => {
                                            const value = event as unknown as string;
                                            capturedElem.lastTypedValue = value;
                                            this.customElementData()[capturedElem.bindValue] = value;
                                            if (parentElem && parentElem.dataSource) {
                                                parentElem.dataSource[capturedElem.bindValue] = value;
                                            }
                                            this.customeElementDataUpdated();
                                        };
                                        subElements.push(capturedElem);
                                    }
                                } else {
                                    let elem = lodash.cloneDeep(currentElement);
                                    elem.isRequired = currentElement.isRequired == 'T';
                                    calculatedIsRequired = elem.isRequired;
                                    elem.drawRedBorder = elem.isRequired;
                                    // TFS 2618823: tip-qa-ui template checks 'required' property, not 'isRequired'
                                    elem.required = elem.isRequired;
                                    elem.label = '""';
                                    subElements.push(elem); // TFS 2618823: Push elem, not currentElement
                                }
                                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(subElements);
                                currentElement.subElements = subElements;
                                // Sync subelement dataSource to parent and seed currentValue from saved data.
                                // Also populate element.dataSource[subElement.bindValue] so the non-embeddedHtml
                                // [(ngModel)]="element.dataSource[subElement.bindValue]" binding shows the saved value.
                                subElements.forEach(subElement => {
                                    subElement.dataSource = currentElement.dataSource;
                                    const savedVal = this.customElementData()[subElement.bindValue];
                                    if (savedVal !== undefined && savedVal !== null) {
                                        currentElement.dataSource[subElement.bindValue] = savedVal;
                                    }
                                });
                            }
                        });
                        asyncPromises.push(assetSpecPromise);
                    }
                    if (this.customDataCaptureView()[i].elementType === 'timeLapseEvent') {
                        let timeLapsePromise = this.getMinStepSn(groupManagementInfo).then(minStepSn => {
                            let dataFetchParams: TimeLapseGridFetchInfo = {
                                "businessUnit":   this.userData.businessUnit,
                                "gOperationPk":   !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.gOperationPk : this.domain.currentOperationInfo.operation.goperationPk,
                                "gUiElementPk":   this.customDataCaptureView()[i].guiElementsPk,
                                "opCodeRevision": !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opcodeRevision : this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                                "workOrder":      !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
                                "snsn":           minStepSn,
                                "screenName":     "shopData"
                            };
                            return this.fetchTimeLapseGridInfoAndUpdateView(dataFetchParams, i, groupManagementInfo, this.customDataCaptureView()[i]);
                        });
                        asyncPromises.push(timeLapsePromise);
                    }
                    if (this.customDataCaptureView()[i].elementType === 'customDataCalculation') {
                        this.customDataCaptureView()[i].dataFetched = false;
                        this.customDataCaptureView()[i].gridGenerated = false;
                        let customDataCalcGridMaintData = this.customDataCaptureView()[i].customGrid ? this.customDataCaptureView()[i].customGrid : [];
                        this.customDataCalcGridData.set(this.customDataCaptureView()[i].id, customDataCalcGridMaintData);
                        var gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData.get(this.customDataCaptureView()[i].id));
                        let customJson = {
                            "customGrid": gridData
                        };
                        let gridString = JSON.stringify(customJson);
                        let snCustomDataCalc = {
                            "customDataCalc": gridString,
                            "businessUnit":   this.userData.businessUnit,
                            "opCodePk":       !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.gOperationPk : this.domain.currentOperationInfo.operation.goperationPk,
                            "gUiElementsFk":  this.customDataCaptureView()[i].guiElementsPk,
                            "elementId":      this.customDataCaptureView()[i].elementId,
                            "moduleName":     "SN"
                        };
                        this.currentSnCustomData.set(this.customDataCaptureView()[i].id, snCustomDataCalc);
                        this.customDataCalcGridData.set(this.customDataCaptureView()[i].id, lodash.cloneDeep(gridData));
                        this.currentCustomGrid.set(this.customDataCaptureView()[i].id, lodash.cloneDeep(this.customDataCalcGridData.get(this.customDataCaptureView()[i].id)));
                        this.editCustomDataRow.set(this.customDataCaptureView()[i].id as number, false);
                        this.numOfCustomRows.set(this.customDataCaptureView()[i].id, this.currentCustomGrid.get(this.customDataCaptureView()[i].id).length);
                        this.customDataCaptureView()[i].dataGrid = findDataGridByContainerName(this.domain.customDatCalcDataGridsOnShopData,
                            this.customDataCalcGridContainer + this.customDataCaptureView()[i].elementId.toString)
                        this.customDataCalculationElements.push(this.customDataCaptureView()[i]);
                        this.elementIdtoCustomElement.set(this.customDataCaptureView()[i].id as number, this.customDataCalculationElements.length - 1);
                    }
                }
                // this.getSavedElementsData();
                // this.loadUILayout();
                
                // Wait for all async operations to complete.
                return Promise.all(asyncPromises).then(() => {
                    this.customDataCaptureView.update(arr => arr.map(el => ({...el})));
                });
            }
        }
        return Promise.resolve();
    }

    getElementsByLevel(allElements: CustomElementDTO[], level: DataCaptureLevel): SfeTipQaUiElement[] {
        let elementsByLevel: SfeTipQaUiElement[] = [];
        for (let i = 0; i < allElements.length; i++) {
            if (level == allElements[i].dataCaptureLevel) {
                elementsByLevel.push(allElements[i] as SfeTipQaUiElement);
            }
        }
        return elementsByLevel;
    }

    setTimeLapseRowsInfo(timeLapseElement: SfeTipQaUiElement, screenName: string, timeLapseElemIdx: number, modulePk?: number): void{
        if (timeLapseElement) {
            this.domain.timeLapseGridFetchInfo = {
                "businessUnit":     this.userData.businessUnit,
                "gOperationPk":     this.domain.currentOperationInfo.woOperationStepRecord.goperationPk,
                "gUiElementPk":     timeLapseElement.guiElementsPk,
                "opCodeRevision":   this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                "workOrder":        this.domain.selectedWorkOrderData.workOrder,
                "screenName":       screenName,
                "timeLapseElemIdx": timeLapseElemIdx,
                "modulePk":         modulePk
            };
            this.domain.timeLapseElementIndex = timeLapseElemIdx;
        } else {
            this.domain.timeLapseGridFetchInfo = null;
            this.domain.timeLapseElementIndex = null;
        }
    }

    isSfeViewOnlyConsideringGroupManagement(groupManagementInfo: OperationStepBatchDTO): boolean {
        return objectIsEmpty(groupManagementInfo) ? this.domain.sfeViewOnly() : !this.domain.allowGroupManagementOperation();
    }

    priorStepIncomplete() {
        let failedOpList = this.getIncompleteOperationsList(null, true);
        return failedOpList && failedOpList.length > 0;
    }

    getIncompleteOperationsList(groupManagementInfo: OperationStepBatchDTO, completeAll: boolean = false): any[]  {
        let row = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord : groupManagementInfo;
        let gridData = objectIsEmpty(groupManagementInfo) ? this.domain.originalOperationGridData() : groupManagementInfo.allOpStepsForWo;
        let failedOpCodeList = [];
        if (row && gridData && gridData.length > 1 && row.preventIfPriorIncomplete == "T" && row.operationStatus != "C") {
            let selectedRowIndex = gridData.findIndex(gWoOperationStep => gWoOperationStep.gworkOrderOperStepsPk === row.gworkOrderOperStepsPk);
            for (let i = 0; i < selectedRowIndex; i++) {
                if (this.isIncompletePriorStepOrder(gridData[i], gridData, completeAll)
                    && !(row.alternateGrp && row.alternateGrp === gridData[i].alternateGrp && row.stepOrder != gridData[i].stepOrder)) {
                    failedOpCodeList.push(buildfailedOpCode(gridData[i]));
                }
            }
        }
        return failedOpCodeList;
    }

    isIncompletePriorStepOrder(operationStep: ShopFloorWorkOrderStep, operationStepList: ShopFloorWorkOrderStep[], completeAll: boolean): boolean {
        let stepNotComplete = false;
        if (completeAll) {
            stepNotComplete = (operationStep.operationStatus != "C") &&
                !this.completedSteps.some(step => step.stepOrder == operationStep.stepOrder && step.stepOrderSub == operationStep.stepOrderSub);
        } else {
            stepNotComplete = (operationStep.operationStatus != "C");
        }
        return (!this.isAlternateGroupComplete(operationStep, operationStepList, completeAll) && stepNotComplete
                    && operationStep.launchExternalType != "P" && !(operationStep.altOperation == 'Y' && isNullOrEmpty(operationStep.alternateGrp)));
    }

    isAlternateGroupComplete(operationStep: ShopFloorWorkOrderStep, operationStepList: ShopFloorWorkOrderStep[], completeAll: boolean): boolean {
        let alternateGrp = operationStep.alternateGrp;
        if (alternateGrp === null || alternateGrp === undefined) {
            return false;
        }
        let completedAlternateOperation = operationStepList.find(operation => operation.alternateGrp === alternateGrp && operation.stepOrder != operationStep.stepOrder
            && (operation.operationStatus === "C" || (!completeAll && operation.operationStatus === "S")));
        return !!completedAlternateOperation;
    }

    getAttachmentSettings(forInstructions: boolean = false, groupManagementInfo?: OperationStepBatchDTO): TipAttachmentSettings {
        let attachmentSetting: TipAttachmentSettings = {
            // "isViewOnly":          false,
            "isViewOnly":              this.isReadOnlyOrNoEditAccess(groupManagementInfo) || this.priorStepIncompleteForSingleQtyWO(),
            "moduleType":              "SN",
            "canInsertAttachment":     true,
            "maxAttachmentSize":       0,
            "allowProprietary":        false,
            "canShowProprietary":      false,
            "businessUnit":            "",
            "attachmentGrp":           0,
            "viewingDoc":              false,
            "requirePagesForPdfFiles": forInstructions
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    isReadOnlyOrNoEditAccess(groupManagementInfo: OperationStepBatchDTO) {
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return sfeViewOnly || objectIsEmpty( this.domain.currentSelectedBatch()) || this.domain.currentSelectedBatch().status == 'C' || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep();
    }

    preventPriorCheckOnCustomElement() {
        if (this.priorStepOrdersIncomplete(null, true) && this.isCustomElementEdited()) {
            this.cancelCustomElementsData();
        }
    }

    priorStepOrdersIncomplete(groupManagementInfo?: OperationStepBatchDTO, completeAll?: boolean, doNotShowMessageWithGrid?: boolean): boolean {
        let failedOpCodeList = this.getIncompleteOperationsList(groupManagementInfo, completeAll);
        if (failedOpCodeList && failedOpCodeList.length > 0) {
            this.domain.warningMessage.set(this.lang().WARN_COMPLETE_PRIOR_OPERATION_SIMPLE);
            this.domain.sfeIncompleteOpGridData = failedOpCodeList;
            if (!objectIsEmpty(groupManagementInfo)) {
                this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), true);
            } else if(!doNotShowMessageWithGrid) {
                showModal("#sfeWarningMessWithGrid");
            }
        }
        return failedOpCodeList && failedOpCodeList.length > 0;
    }

    cancelCustomElementsData(groupManagementInfo?: OperationStepBatchDTO, customDTO?: any): void {
        let sfeBatchRecordsPk = lodash.clone(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
        const customElementList = objectIsEmpty(groupManagementInfo) ? this.customDataCaptureView() : this.customDataCaptureInstView();
        TipAttachmentBarComponent.cancelAttachmentBars(this.getCustomElementAttachmentComponents(customElementList)).then(() => {
            this.unlockBatchRecord(sfeBatchRecordsPk).then(data => {
                this.isCustomElementEdited.set(false);
                this.domain.isBatchRecordEdited.set(false);
                this.editCustomDataRow = new Map();
                this.pieceLevelDataToDelete = [];
                this.domain.customElementsUpdated.set(false);
                let promise1 = this.loadCustomElements(groupManagementInfo, customDTO);
                let promise2 = this.getBatchInfo(groupManagementInfo);
                Promise.all([ promise1, promise2 ]).then(data => {
                    this.getSavedElementsData(null, groupManagementInfo);
                    this.loadSfeUILayout(groupManagementInfo);
                    this.materialExpirSupOverrides = [];
                });
                if ( this.customDataCaptureInstView()) {
                    this.domain.dispatchEvent('BATCH_RECORD_CANCELED');
                }
            });
        });
    }

    updateBatchLockStatus(lockSn: number, lockByOther: boolean): void {
        this.domain.lockedBatchPk.set(lockSn);
        this.domain.batchLockedByOther.set(lockByOther);
    }

    unlockBatchRecord(batchPk: number, cleanup: boolean = false, hideLoadPanel: boolean = false): Promise<RecordLockingResponseDTO> {
        if (!isNullOrEmpty(batchPk)) {
            let params: SfeBatchLockRequestDTO = {
                "businessUnit":      this.userData.businessUnit,
                "loginId":           this.userData.loginId,
                "sfeBatchRecordsPk": batchPk,
                "moduleCode":        "SNB"
            };

            let unlockBatchPromise = firstValueFrom(this.shopFloorExecutionService.unlockBatchRecord(params, cleanup, hideLoadPanel));
            if (unlockBatchPromise) {
                return unlockBatchPromise.then(data => {
                    if (data && data.message && data.message != "Lock has been removed") {
                        //To display any exception
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateBatchLockStatus(0, false);
                    }
                    return data;
                });
            } else {
                this.updateBatchLockStatus(0, false);
                return Promise.resolve({});
            }
        } else {
            this.updateBatchLockStatus(0, false);
            return Promise.resolve({});
        }
    }

    startStampClickEvent(event:Event, element: SfeTipQaUiElement, groupManagementInfo?: OperationStepBatchDTO, fromCalendarTool: boolean = false): void {
        groupManagementInfo = this.domain.selectedGroupManagementWoTabListingRow;
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.preventPriorCheckOnCustomElement();
            return;
        } else if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.angularDataService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                    this.refreshDataSource.update(v => v + 1); 
                });
            } else if (!fromCalendarTool) {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
            }
        } else if (element.elementType == 'timeLapseEvent') {
            if (!this.customElementData()[element.id]) {
                //Stamp
                this.angularDataService.getCurrentDBTime().subscribe(result => {
                    this.customElementData()[element.id] = frmtDateToDate(result.currentDate, true);
                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection.get(element.elementId), this.customElementData()[element.id], element.dateTimeRow.completionDate);
                    this.refreshDataSource.update(v => v + 1); 
                });
            } else if (!fromCalendarTool) {
                //Un-Stamp
                this.customElementData()[element.id] = null;
                this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection.get(element.elementId), this.customElementData()[element.id], element.dateTimeRow.completionDate);
            }
        } else if ((!element.dataSource[element.bindValue2] && element.elementType == "timeControlled") || (!element.dataSource[element.bindValue] && element.elementType == "datetime")) {
            //Stemp
            this.angularDataService.getCurrentDBTime().subscribe(result => {
                if (element.elementType == "timeControlled") {
                    element.dataSource[element.bindValue2] = frmtDateToDate(result.currentDate, true);
                } else if ( element.elementType == "datetime") {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                }
                this.refreshDataSource.update(v => v + 1); 
                this.startOperationIfNotStarted(groupManagementInfo);
                if (this.checkForOvenAutoclave(element)) {
                    this.initiateInventoryGrid(element, true);
                }
            });
        } else {
            //Un-Stemp
            if (element.elementType == "timeControlled") {
                if (!fromCalendarTool) {
                    element.dataSource[element.bindValue2] = "";
                }
                this.updateTimeDurationFields(element);
            } else if (element.elementType == "datetime") {
                if (!fromCalendarTool) {
                    element.dataSource[element.bindValue] = "";
                }
            }
            if (fromCalendarTool) {
                this.startOperationIfNotStarted(groupManagementInfo);
                if (this.checkForOvenAutoclave(element)) {
                    this.initiateInventoryGrid(element, true);
                }
            }
        }
        this.customeElementDataUpdated();
    }

    stopStampClickEvent(e: Event, element: SfeTipQaUiElement, fromCalendarTool: boolean = false): void {
        //stamp click on stop
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.preventPriorCheckOnCustomElement();
            return;
        } else if (!element.dataSource[element.bindValue3]) {
            //Stemp
            this.angularDataService.getCurrentDBTime().subscribe(result => {
                element.dataSource[element.bindValue3] = frmtDateToDate(result.currentDate, true);
                this.updateTimeDurationFields(element);
                this.refreshDataSource.update(v => v + 1); 
                // this.cureMaterialAllocationRecords(element);
            });
        } else {
            //Un-Stemp
            if (!fromCalendarTool) {
                element.dataSource[element.bindValue3] = "";
            }
            this.updateTimeDurationFields(element);
        }
        this.customeElementDataUpdated();
    }

    setCustomElementOvenData(key: string, value: any): void {
        this.customElementData.update(data => ({ ...data, [key + 'oven']: value }));
        this.customeElementDataUpdated();
    }

    setCustomElementDataValue(key: string, value: any): void {
        this.customElementData.update(data => ({ ...data, [key]: value }));
    }

    customeElementDataUpdated(): void {
        const isNewBatchRecord = isNullOrEmpty(lodash.get(this.domain.currentSelectedBatch(), "sfeBatchRecordsPk", 0));
        if (!isNewBatchRecord && (this.domain.lockedBatchPk() != this.domain.currentSelectedBatch().sfeBatchRecordsPk || this.domain.batchLockedByOther())) {
            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                    this.isCustomElementEdited.set(true);
                }
            });
        } else {
            this.isCustomElementEdited.set(true);
        }
    }

    lockBatchRecord(batchPk: number): Promise<RecordLockStatusDTO> {
        if (!isNullOrEmpty(batchPk)) {
            let params: SfeBatchLockRequestDTO = {
                "businessUnit":      this.userData.businessUnit,
                "loginId":           this.userData.loginId,
                "sfeBatchRecordsPk": batchPk,
                "moduleCode":        "SNB"
            };

            return firstValueFrom(this.shopFloorExecutionService.lockBatchRecord(params)).then(data => {
                if (data && data && data.lockStatus) {
                    let recordLockInfo: RecordLockInfo = data.lockStatus as RecordLockInfo;
                    recordLockInfo.recordLockMessage = "BATCH_RECORD_LOCK_INFO_MESSAGE";
                    this.domain.batchRecordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), recordLockInfo);
                    if (data.lockStatus.lockedBy == this.userData.loginId) {
                        if (data.lockStatus.lockedInOtherSession === 'T') {
                            this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == MESSAGE_DIALOG_BOX.YES) {
                                    this.updateRecordLockWithNewSession("SNB", batchPk, {
                                        "messageDialogBoxService": this.messageDialogBoxService,
                                        "updateMethod":            (data) => {
                                            this.updateBatchLockStatus(data.recordLock.lockSn, false);
                                        }
                                    });
                                } else {
                                    this.updateBatchLockStatus(0, true);
                                }
                            });
                        } else {
                            this.updateBatchLockStatus(batchPk, false);
                        }
                    } else {
                        this.updateBatchLockStatus(0, true);
                    }
                    return data.lockStatus;
                } else {
                    return {};
                }
            });
        } else {
            this.updateBatchLockStatus(0, false);
            return Promise.resolve({});
        }
    }

    updateTimeDurationFields(element: SfeTipQaUiElement): void {
        if (element.dataSource[element.bindValue2] && element.dataSource[element.bindValue3]) {
            let diff = Math.abs(element.dataSource[element.bindValue2] - element.dataSource[element.bindValue3]);
            element.dataSource[element.bindValue] = Math.floor((diff / 1000) / 60); // In minutes
        } else {
            if (!element.dataSource[element.bindValue2]) {
                element.dataSource[element.bindValue3] = "";
            }
            element.dataSource[element.bindValue] = "";
        }
        element.drawRedBackGround = !this.validateToleranceLevel(element.dataSource[element.bindValue], element.minDuration, element.maxDuration);
    }

    openTab(event: ValueChangedEvent, id: ShopFloorInternalOpenTabId, specificTab: string, specificTabLinks: string): void {
        openTabFunction(event, id, specificTab, specificTabLinks);
    }

    validateToleranceLevel(inputValue: number, minTolerance: number, maxTolerance: number): boolean {
        let validated = true;
        if (inputValue === 0 || inputValue ) {
            if ((minTolerance === 0 || minTolerance) &&  inputValue <  minTolerance) {
                validated = false;
            }
            if ((maxTolerance === 0 || maxTolerance) &&  inputValue >  maxTolerance) {
                validated = false;
            }
        }
        return validated;
    }

    priorStepIncompleteForSingleQtyWO(): boolean {
        let groupManagementInfo = this.domain.selectedGroupManagementWoTabListingRow;
        let failedOpList = this.getIncompleteOperationsList(groupManagementInfo);
        return (objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.orderQty == 1 : groupManagementInfo.workOrderQty == 1) && failedOpList && failedOpList.length > 0;
    }

    startOperationIfNotStarted(groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let operationStatus = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.operationStatus : groupManagementInfo.operationStatus;
        let launchExternalType = objectIsEmpty(groupManagementInfo) ? lodash.get(this.domain, 'currentOperationInfo.woOperationStepRecord.launchExternalType') : groupManagementInfo.launchExternalType;
        if ((operationStatus === 'W' || operationStatus === 'A') && launchExternalType !== 'P') {
            if (typeof this.shopFloorExecutionService.startWorkOrderOperation == "function") {
                return firstValueFrom(this.shopFloorExecutionService.startWorkOrderOperation(this.getWorkOrderStep(groupManagementInfo))).then(data => {
                    if (objectIsEmpty(groupManagementInfo)) {
                        this.loadWoOperationsList(this.domain.selectedWorkOrderData);
                    } else {
                        groupManagementInfo.operationStatus = "S";
                    }
                });
            } else {
                return Promise.resolve();
            }
        } else {
            return Promise.resolve();
        }
    }

    getWorkOrderStep(groupManagementInfo?: OperationStepBatchDTO): UpdateWorkOrderOperationStepsRequestDTO {
        let gWorkOrderStep: UpdateWorkOrderOperationStepsRequestDTO = {
            "workOrder":       !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder :  this.domain.selectedWorkOrderData.workOrder,
            "operationCode":   !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode :  this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "operationStatus": !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationStatus :  this.domain.currentOperationInfo.woOperationStepRecord.operationStatus,
            "whoModifiedStep": this.userData.loginId,
            "stepOrder":       !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder :  this.domain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
            "stepOrderSub":    !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrderSub :  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub : 0,
            "businessUnit":    this.userData.businessUnit,
            "auditTrailRevision": !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.auditTrailRevision :  this.domain.currentOperationInfo.woOperationStepRecord.auditTrailRevision ? this.domain.currentOperationInfo.woOperationStepRecord.auditTrailRevision : 0,
            "mfgQty":          null,
            "partNumber":      !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.partNumber :  this.domain.selectedWorkOrderData.partNumber,
            "altOperation":    !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.altOperation :  this.domain.currentOperationInfo.woOperationStepRecord.altOperation
        };
        return gWorkOrderStep;
    }

    checkForOvenAutoclave(element: SfeTipQaUiElement): boolean {
        if (element.ovenAutoclaveNeeded == 'T') {
            this.ovenAutoclaveModalInput.set('');
            this.timeControlledElementForOvenAutoclave = element;
            showModal('#ovenAutoclaveModal');
            return false;
        }
        return true;
    }

    setOvenAutoclave(): void {
        this.customElementData()[this.timeControlledElementForOvenAutoclave.elementId + 'oven'] = this.ovenAutoclaveModalInput();
        this.initiateInventoryGrid(this.timeControlledElementForOvenAutoclave, true);
    }

    // Inventory allocation record integration on start stamp

    initiateInventoryGrid(element: SfeTipQaUiElement, fromStartTimeStamp: boolean = false): void {
        this.currentElement = element;
        if (element.requireInventoryItems == 'T') {
            let params: GetMaterialAllocationListRequestDTO = {
                "workOrder":           this.domain.selectedWorkOrderData.workOrder,
                "inventoryItemNumber": (this.domain.submitData.invItemNumber != null && this.domain.submitData.invItemNumber != '') ? this.domain.submitData.invItemNumber : null,
                "businessUnit":        this.userData.businessUnit
            };
            this.fromStartTimeStamp = fromStartTimeStamp;
            this.currentElementRecord = element;
            this.shopFloorExecutionService.getMaterialAllocationListWithBlankDataSegment(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessageOk(data.message);
                    } else {
                        let materialAllocationList = data.materialAllocationList;
                        if (this.domain.partNumberRecordWithExtention && this.domain.partNumberRecordWithExtention.cureType == 'Multiple Cure') {
                            element.promptInvItemNumberGridData = materialAllocationList;
                            this.invItemNumberMultipleSelectGridConfig = this.getInvItemNumberMultipleSelectGridConfig();
                            showModal('#inventoryItemAllocationModal');
                        } else {
                            // element.invItemNumberGridData = materialAllocationList;
                            let lData = JSON.parse(element.attributes);
                            if (!(fromStartTimeStamp && this.customElementMaterialAllocation.get(element.id) && this.customElementMaterialAllocation.get(element.id).length > 0)) {
                                let failedMaterialList = [];
                                materialAllocationList.forEach(row => {
                                    if (lData.requireInventoryItems === 'T' && row.preReleaseState === 'T') {
                                        failedMaterialList.push(row);
                                    }
                                });
                                if (failedMaterialList.length > 0) {
                                    let warningMessage = this.lang().THE_MATERIAL_ALLOCATED_IS_IN_PRERELEASE_STATE_DO_YOU_WISH_TO_CONTINUE;
                                    let replaceMessage = "";
                                    failedMaterialList.forEach(row => {
                                        replaceMessage += '\n\nInventory Item Number: ' + row.inventoryItemNumber + '\n' +
                                                        'Part Number: ' + row.partNumber + '\n' +
                                                        'Inventory Status: ' + row.inventoryStatus;
                                    });
                                    warningMessage = warningMessage.replace('%1%', replaceMessage);
                                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                                        .then(response => {
                                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                                this.customElementMaterialAllocation.set(element.id, materialAllocationList);
                                                this.customeElementDataUpdated();
                                            }
                                        });
                                } else {
                                    this.customElementMaterialAllocation.set(element.id, materialAllocationList);
                                    this.customeElementDataUpdated();
                                }
                            }
                        }
                    }
                });
        }
    }

    getInvItemNumberMultipleSelectGridConfig(): TipGridConfig<MaterialAllocationDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.parentScope.promptInvItemNumberGridContainer);
        gridConfig.columns = this.shopFloorExecutionService.getInvItemNumberGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 400;
        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.onContentReady = (e) => {
            let invItemNumberGridData = e.component.getVisibleRows().map(row => row.data);
            if (invItemNumberGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                } else {
                    e.component.selectRows([this.currentInvItemNumberSelectedRecord], false);
                }
            }
        };
        return gridConfig;
    }

    setTimeLapseGridDuration(gridData: any, endTime: any, completionDate: any): void {
        var duration = this.getTimeLapseDuration(endTime, completionDate);
        if (duration !== null && duration < 1) {
            duration = 1;
        }
        gridData.forEach(row => {
            row.duration = duration;
        });
    }

    getTimeLapseDuration (endTime: any, completionDate: any): number {
        if (endTime != null && completionDate != null) {
            return Math.round((endTime - completionDate) / (1000 * 60));
        }
        return null;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadSfeUILayout(groupManagementInfo?: OperationStepBatchDTO, fromShopDataModal: boolean = false): Promise<LoadLayoutResponseDTO> {
        let operationCode = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo?.operation?.operationCode;
        //layout is saved at operation BU level
        /** Use the current operation BU only when its available and not group managed.
         * if none is available, then use current user businessunit */
        let buFromCurrentSelectedRecord = lodash.get(this, "domain.currentOperationInfo.operation.businessUnit", this.userData.businessUnit );
        let buFromGroupManagementInfo = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opCodeBusinessUnit : null;
        let layoutBusinessUnit = lodash.isEmpty(buFromGroupManagementInfo) ? buFromCurrentSelectedRecord : buFromGroupManagementInfo;

        let typeRev = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opcodeRevision : this.domain.currentOperationInfo?.woOperationStepRecord?.opcodeRevision;
        //let operationCode = 'OPCODE1'
        let params: LoadLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   'operationCustomDataCapture',
            "typeCode":     operationCode,
            "typeRev":      typeRev,
            "businessUnit": layoutBusinessUnit
        };
        return super.loadUILayout(params).then(result => {
            if(!fromShopDataModal) {
                this.setDataSegmentsBasedOnUiLayout(result);
            }
            return result;
        });
    }

    setDataSegmentsBasedOnUiLayout(uiLayoutResult: LoadLayoutResponseDTO): void {
        if (uiLayoutResult && lodash.isString(uiLayoutResult.layoutObject)) {
            let uiLayoutObj = JSON.parse(uiLayoutResult.layoutObject);
            if (uiLayoutObj) {
                let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.customDataCaptureView ]);
                let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.customDataCaptureView() ]);
                if (uiLayoutObj.customDataCaptureView) {
                    this.customDataCaptureView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.customDataCaptureView, this.customDataCaptureView(), allSavedElements, allDefaultElements) as unknown as SfeTipQaUiElement[]);
                    const timeLapseElement = this.customDataCaptureView().find(element => element.elementType === 'timeLapseEvent');
                    this.setTimeLapseRowsInfo(timeLapseElement, "shopData", this.customDataCaptureView().indexOf(timeLapseElement));
                }
            }
        }
        if (this.domain.currentOperationInfo.isOperationReadOnly || !this.doesUserHaveSkill()) {
            uiLayoutUtils.setScreenViewOnly([ this.customDataCaptureView() ]);
        }
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.customDataCaptureView());
        uiLayoutUtils.bindDataSourceToAllUiElements([this.customDataCaptureView()], this);
        uiLayoutUtils.disableValidationIcons( this.customDataCaptureView());
        uiLayoutUtils.activateTypeCodeSetup([this.customDataCaptureView()]);

        //Syncing subelements datasource to element dataSource for recordAsset
        let recordAssetElements = this.customDataCaptureView().filter(element => element.elementType == "recordAsset");
        if (recordAssetElements && recordAssetElements.length > 0) {
            recordAssetElements.forEach(element => {
                if (element.subElements && element.subElements.length > 0) {
                    element.subElements.forEach(subElement => {
                        subElement.dataSource = element.dataSource;
                    });
                }
            });
        }
    }

    doesUserHaveSkill(): boolean {
        return this.domain.userHasSkill();
    }

    getSavedElementsData(snTransHistSn?: number, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let elementIdList = [];
        if ( this.customDataCaptureView()) {
            for (let key in this.customDataCaptureView()) {
                if (this.customDataCaptureView()[key] && this.customDataCaptureView()[key].elementId) {
                    elementIdList.push(this.customDataCaptureView()[key].elementId);
                }
            }
        }
        if ( this.pieceLevelDataCaptureView()) {
            for (let key in this.pieceLevelDataCaptureView()) {
                if (this.pieceLevelDataCaptureView()[key] && this.pieceLevelDataCaptureView()[key].elementId) {
                    elementIdList.push(this.pieceLevelDataCaptureView()[key].elementId);
                }
            }
        }

        return new Promise((resolve, reject) => {
            const stepSn = (groupManagementInfo && groupManagementInfo.stepSn) || this.domain.currentOperationInfo?.woOperationStepRecord?.stepSn;
            if (stepSn) {
                this.getMinStepSn(groupManagementInfo).then(minStepSn => {
                    if (minStepSn) {
                        this.getSavedElementsDataByMinStepSn(minStepSn, elementIdList, snTransHistSn, groupManagementInfo).then(() => {
                            resolve();
                        }); // ModuleSn
                    } else {
                        resolve();
                    }
                });
            } else {
                resolve();
            }
        })
    }

    getMinStepSn(groupManagementInfo?: OperationStepBatchDTO): Promise<number> {
        let operationStepObj = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord : groupManagementInfo;
        if (lodash.isEmpty(operationStepObj)) {
            return Promise.resolve(null);
        }
        let stepSn = operationStepObj.stepSn;
        let businessUnit = operationStepObj.businessUnit;

        let keyForOpStep = this.formUniqueKeyForSpecificOpStep(operationStepObj);
        if (!lodash.isEmpty(this.domain.minStepSnMap[keyForOpStep])) {
            return Promise.resolve(this.domain.minStepSnMap[keyForOpStep]);
        } else if (this.domain.completionsStepSnFetchPromises != null
            && this.domain.completionsStepSnFetchPromises.has(keyForOpStep)) {
            return this.domain.completionsStepSnFetchPromises.get(keyForOpStep);
        } else if (stepSn) {
            let minStepFetchDeferred = this.getMinStepSnFetchPromise(stepSn, businessUnit, keyForOpStep);
            if (this.domain.completionsStepSnFetchPromises != null) {
                this.domain.completionsStepSnFetchPromises.set(keyForOpStep, minStepFetchDeferred);
            }
            return minStepFetchDeferred;
        } else {
            Promise.resolve(null);
        }
    }

    formUniqueKeyForSpecificOpStep(opStep: ShopFloorWorkOrderStep): string {
        //forming unique key to map data segment listing associated to the selected operation step
        return opStep.workOrder + '#' + opStep.stepOrder + '#' +  opStep.stepOrderSub + '#' + opStep.businessUnit;
    }

    // Bug 2641233: record the just-saved batch's List dynamicKey (STEP_SN|BU|BATCH) from the step being edited, for the List tab to highlight on return.
    markBatchForListHighlight(savedBatchNumber?: string): void {
        if (this.domain.getQueryType() !== 'SFE_WO_ROUTE' || !savedBatchNumber) { return; }
        const step = this.domain.currentOperationInfo?.woOperationStepRecord;
        const stepSn = step?.stepSn;
        if (stepSn) {
            const businessUnit = step.businessUnit ?? this.userData.businessUnit;
            this.domain.pendingHighlightRowKey = `${stepSn}|${businessUnit}|${savedBatchNumber}`;
        }
    }

    getMinStepSnFetchPromise(stepSn: number, businessUnit: string, keyForOpStep: string): Promise<number> {
        let params: MinStepSnRequestDTO = {
            "businessUnit": businessUnit,
            "stepSn":       stepSn
        };
        return firstValueFrom(this.shopFloorExecutionService.getMinStepSn(params)).then(data => {
            let message = data.message;
            if (message) {
                this.showWarningMessageOk(message);
                return null;
            } else {
                this.domain.minStepSnMap[keyForOpStep] = data.stepSn;
                return data.stepSn;
            }
        });
    }

    getSavedElementsDataByMinStepSn(minStepSn: number, elementIdList: number[], snTransHistSn: number, groupManagementInfo: OperationStepBatchDTO) {
        if (minStepSn) {
            let params: CustomElementGetSaveDataRequestDTO = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "rStatus":       this.showActiveCustomElementValue() ? "A" : "I"
            };

            return firstValueFrom(this.shopFloorExecutionService.getSavedCustomElementDataForSn(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessageOk(message);
                } else {
                    if (data.customElementsData) {
                        this.customElementsDataFromDb = data.customElementsData;
                        this.preventReload = false;
                        if (data.assetCustomData && data.assetCustomData.length > 0) {
                            this.recordAssetSavedData = data.assetCustomData;
                        }
                        if (!this.domain.currentSelectedBatch()) {
                            this.domain.currentSelectedBatch.set(lodash.cloneDeep(this.domain.batchList[this.domain.currentSelectedBatchIndex]));
                            this.checkBatchRecordLockStatus(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then( data => {
                                if (!objectIsEmpty(data)) {
                                    if (data.message) {
                                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                                    } else if ( data.isLocked && this.domain.batchLockedByOther()) {
                                        const previousViewOnlyState = this.recordIsViewOnly();
                                        this.recordIsViewOnly.set(previousViewOnlyState || this.domain.batchLockedByOther());
                                        this.messageDialogBoxService.show(this.domain.batchRecordLockStatusMessage, MESSAGE_DIALOG_BOX.OK);
                                    } else if (this.notificationService) {
                                        this.notificationService.subscribe(createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch().sfeBatchRecordsPk, this.userData.businessUnit), this);
                                    }
                                }
                            });
                            this.setCurrentBatchSerialNumbers();
                        }
                        this.updateView(data.customElementsData, snTransHistSn, this.domain.currentSelectedBatch(), false, groupManagementInfo);
                        this.getSerialsToDisplayPieceLevelData(data.customElementsData, groupManagementInfo);
                    }
                }
                return;
            });
        } else {
            return Promise.resolve();
        }
    }

    getSerialsToDisplayPieceLevelData(dataFromDb: SnCustomData[], groupManagementInfo: OperationStepBatchDTO, fromCompletion: boolean = false): Promise<void> {
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let currentOp = this.domain.currentOperationInfo;
            let params: GetGSerialAssignRecordsRequestDTO = {
                "workOrder":    objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
                "businessUnit": this.userData.businessUnit,
                "operation":    objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
                "stepOrder":    objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
                "subStepOrder": objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
                "controlMfg":   objectIsEmpty(groupManagementInfo) ? currentOp.operation.opControlManufacturing : groupManagementInfo.opControlManufacturing
            };
            if (fromCompletion) {
               this.updatePieceLevelElementsData(dataFromDb, this.domain.currentSelectedBatch(), groupManagementInfo);
               return Promise.resolve();
            } else {
                if (!this.domain.serialNumbersInfoFetchedForCompletion) {
                    return firstValueFrom(this.shopFloorExecutionService.getGSerialAssignRecords(params)).then(data => {
                        if (data.message) {
                            this.showWarningMessageOk(data.message);
                        } else {
                            this.populateSerialNumbersGridDataInfo(data.serializedWorkOrder, data.gSerialAssignList, data.gSerialUnassigned);
                            this.updatePieceLevelElementsData(dataFromDb, this.domain.currentSelectedBatch(), groupManagementInfo);
                        }
                    });
                } else {
                    this.populateSerialNumbersGridDataInfo( this.domain.workOrderSerializable(), this.domain.workOrderSerialNumbers, this.domain.notCompletedSerials);
                    this.updatePieceLevelElementsData(dataFromDb, this.domain.currentSelectedBatch(), groupManagementInfo);
                    return Promise.resolve();
                }
            }
        } else {
            return Promise.resolve();
        }
    }

    populateSerialNumbersGridDataInfo(serializedWorkOrder: boolean, gSerialAssignList: GSerialAssign[], gSerialUnassigned: string[]): void {
        this.domain.parentScope.serialNumbersGridData.set([]);
        this.domain.parentScope.incompleteSerialNumbers = [];
        if (serializedWorkOrder == true) {
            this.domain.parentScope.serialNumbersGridData.set(gSerialAssignList as AssignedSerialNumberForWorkOrderDTO[]);
            this.domain.parentScope.incompleteSerialNumbers = gSerialUnassigned;
        }
    }

    updatePieceLevelElementsData(dataFromDb: SnCustomData[], batchRecord: SfeBatchRecords, groupManagementInfo?: OperationStepBatchDTO): void {
        let batchNumber = null;
        if (!objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
            this.domain.currentSelectedBatch.set(batchRecord);
            this.setCurrentBatchSerialNumbers(groupManagementInfo);
        }
        this.pieceLevelElementsGridData.set([]);

        if ( this.showActiveCustomElementValue()) {
            this.updateActivePieceLevelDataRows(dataFromDb, batchNumber, groupManagementInfo);
        } else {
            let pieceDataForCurrentBatch = dataFromDb.filter(item => item.batchNumber == batchNumber);
            this.updatePieceLevelDataRowsBySavedData(pieceDataForCurrentBatch);
        }

        for (let i = 0; i < this.pieceLevelDataCaptureView().length; i++) {
            for (let j = 0; j < this.pieceLevelElementsGridData().length; j++) {
                if (this.pieceLevelDataCaptureView()[i].dataCaptureLevel == 'P') {
                    this.pieceLevelElementsGridData()[j][this.pieceLevelDataCaptureView()[i].elementId] = null;
                }
            }
        }
        //Create map to get element by Id
        this.elementMap = new Map();
        this.pieceLevelDataCaptureView().forEach((element) => {
            this.elementMap.set(element.elementId, element);
        });
        //Assign value to dataField in grid list
        for (let j = 0; j < this.pieceLevelElementsGridData().length; j++) {
            for (let i = 0; i < dataFromDb.length; i++) {
                if (this.pieceLevelElementsGridData()[j].hasOwnProperty(dataFromDb[i].elementId) && this.pieceLevelElementsGridData()[j].serialNum == dataFromDb[i].serialNum && dataFromDb[i].batchNumber == batchNumber && this.pieceLevelElementsGridData()[j].pieceSequence == dataFromDb[i].pieceSequence) {
                    this.pieceLevelElementsGridData()[j].whoModified = dataFromDb[i].whoModified;
                    this.pieceLevelElementsGridData()[j].dateModified = dataFromDb[i].dateModified;
                    this.pieceLevelElementsGridData()[j].revision = dataFromDb[i].revision;
                    switch (this.elementMap.get(dataFromDb[i].elementId).elementType) {
                        case 'input':
                        case 'dropdown': {
                            this.pieceLevelElementsGridData()[j][dataFromDb[i].elementId] = dataFromDb[i].textValue;
                            break;
                        }
                        case 'checkbox': {
                            if (dataFromDb[i].textValue == 'T') {
                                this.pieceLevelElementsGridData()[j][dataFromDb[i].elementId] = true;
                            } else {
                                this.pieceLevelElementsGridData()[j][dataFromDb[i].elementId] = false;
                            }
                            break;
                        }
                        case 'number': {
                            this.pieceLevelElementsGridData()[j][dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                            break;
                        }
                        case 'date':
                        case 'datetime': {
                            this.pieceLevelElementsGridData()[j][dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                }
            }
        }

        //Assign piece level elements to each serial number row
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.pieceLevelElementsGridData().length; j++) {
                    if (this.pieceLevelElementsGridData()[j].serialNum == dataFromDb[i].serialNum
                        && dataFromDb[i].batchNumber == batchNumber) { //Do this only for operation level elements
                        this.pieceLevelElementsGridData()[j].dataField = dataFromDb[i].elementId;
                    }
                }
            }
        }
    }

    updateActivePieceLevelDataRows(dataFromDb: SnCustomData[], batchNumber: string, groupManagementInfo: OperationStepBatchDTO): void {
        let qty = objectIsEmpty(groupManagementInfo) ?
            (this.domain.currentSelectedBatch() ?
                this.domain.currentSelectedBatch().quantity : this.domain.currentOperationInfo.woOperationStepRecord.stepQty)
            : groupManagementInfo.quantity;
        if (qty > 0) {
            //Generate row for each serialnumber
            for (let index = 0; index < qty; index++) {
                let rowData = {
                    "serialNum":
                        (this.domain.currentBatchSerialNumbers
                            && this.domain.currentBatchSerialNumbers[index]
                            && this.domain.currentBatchSerialNumbers[index].serialnum)
                            ? this.domain.currentBatchSerialNumbers[index].serialnum : "Piece " + (index + 1),
                    "whoModified":   null,
                    "dateModified":  null,
                    "pieceSequence": null
                };
                this.pieceLevelElementsGridData.update(arr => [...arr, rowData]);
                // populate manually added rows with same serialNum
                let peiceSequenceList = new Set();
                for (let dataIndex = 0; dataIndex < dataFromDb.length; dataIndex++) {
                    let serialNumber = (this.domain.currentBatchSerialNumbers && this.domain.currentBatchSerialNumbers[index] && this.domain.currentBatchSerialNumbers[index].serialnum) ? this.domain.currentBatchSerialNumbers[index].serialnum : "Piece " + (index + 1);
                    if (serialNumber == dataFromDb[dataIndex].serialNum && batchNumber == dataFromDb[dataIndex].batchNumber && dataFromDb[dataIndex].pieceSequence != null && !peiceSequenceList.has(dataFromDb[dataIndex].pieceSequence)) {
                        let rowData = {
                            "serialNum":
                                (this.domain.currentBatchSerialNumbers
                                    && this.domain.currentBatchSerialNumbers[index]
                                    && this.domain.currentBatchSerialNumbers[index].serialnum) ? this.domain.currentBatchSerialNumbers[index].serialnum : "Piece " + (index + 1),
                            "whoModified":   null,
                            "dateModified":  null,
                            "pieceSequence": dataFromDb[dataIndex].pieceSequence
                        };
                        this.pieceLevelElementsGridData.update(arr => [...arr, rowData]);
                        peiceSequenceList.add(dataFromDb[dataIndex].pieceSequence);
                    }
                }
            }
        }
    }

    updatePieceLevelDataRowsBySavedData(savedData: SnCustomData[], revision?: number): void {
        let uniqueMap = {};
        let uniquePieceDataRows = savedData.filter(row => {
            let key =  row.serialNum + '|' + row.pieceSequence + '|' + row.revision;
            if (uniqueMap[key]) {
                return false;
            }
            uniqueMap[key] = true;
            return true;
        });

        uniquePieceDataRows.forEach(row => {
            let rowData = {
                "serialNum":     row.serialNum,
                "whoModified":   null,
                "dateModified":  null,
                "pieceSequence": row.pieceSequence,
                "revision":      revision
            };
            this.pieceLevelElementsGridData.update(arr => [...arr, rowData]);
        });
    }

    updateView(dataFromDb: SnCustomData[], snTransHistSn: number, batchRecord: SfeBatchRecords, frmValidation: boolean, groupManagementInfo?: OperationStepBatchDTO): void {
        let batchNumber = null;
        if (!objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
        }
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureView().length; j++) {
                    this.updateElementAssign(dataFromDb[i], this.customDataCaptureView()[j], batchNumber, groupManagementInfo, frmValidation);
                }
            }
            if ( this.customDataCaptureInstView()) {
                for (let i = 0; i < dataFromDb.length; i++) {
                    for (let j = 0; j < this.customDataCaptureInstView().length; j++) {
                        this.updateElementAssign(dataFromDb[i], this.customDataCaptureInstView()[j], batchNumber, groupManagementInfo, frmValidation);
                    }
                }
            }
        }

        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.customDataCaptureView());
        uiLayoutUtils.bindDataSourceToAllUiElements([this.customDataCaptureView()], this);
        // Sync recordAsset subelement dataSource, currentValue, and element.dataSource after data loads.
        // Non-embeddedHtml template binds [(ngModel)]="element.dataSource[subElement.bindValue]",
        // so we must populate element.dataSource[subElement.bindValue] to display saved values.
        const recordAssetElems = this.customDataCaptureView().filter(e => e.elementType === 'recordAsset');
        recordAssetElems
            .filter(e => e.subElements && e.subElements.length > 0)
            .forEach(element => {
                element.subElements.forEach(subElement => {
                    subElement.dataSource = element.dataSource;
                    const savedVal = this.customElementData()[subElement.bindValue];
                    if (savedVal !== undefined && savedVal !== null) {
                        element.dataSource[subElement.bindValue] = savedVal;
                        subElement.currentValue = savedVal;
                    }
                });
            });
        if (!frmValidation) {
            this.customDataCalcIndex = 0;
            this.customDataCalc(snTransHistSn);
            this.refreshDataSource.update(v => v + 1);
        }
    }

    updateElementAssign(dataFromDb: SnCustomData, customElement: SfeTipQaUiElement, batchNumber: string, groupManagementInfo: OperationStepBatchDTO, frmValidation: boolean): void {
        if (dataFromDb.elementId == customElement.elementId && customElement.dataCaptureLevel == 'O' && dataFromDb.batchNumber == batchNumber) { //Do this only for operation level elements
            if (customElement.defaultSelectedOption) {
                this.customElementData()[customElement.bindValue] = customElement.defaultSelectedOption;
            }
            switch (customElement.elementType) {
                case 'input':
                case 'checkbox':
                case 'dropdown':
                case 'radiogroup': {
                    this.customElementData()[dataFromDb.elementId] = dataFromDb.textValue;
                    break;
                }
                case 'textarea':
                case 'attachmentbarWithTextarea': {
                    if (dataFromDb.textMtsn) {
                        this.customElementData()[dataFromDb.elementId] = dataFromDb.textMtsn;
                        this.getMemoTextByMtsn(dataFromDb.textMtsn).then(data => {
                            if (data) {
                                this.customElementData()[dataFromDb.elementId] = data.text;
                                customElement.memoTextOriginal = lodash.clone(this.customElementData()[dataFromDb.elementId]);
                                // Bug 2661733: updateView() already bumped refreshDataSource and copied
                                // customElementData → element.dataSource before this promise resolved.
                                // The resolved memo text lands as a plain property mutation on an existing
                                // object, so OnPush in tip-qa-ui-signal never re-evaluates [value] and the
                                // field reads as empty until the user clicks/focuses it. Bump the signal
                                // again here so the deferred value reaches the template on its own.
                                this.refreshDataSource.update(v => v + 1);
                            }
                        });
                    } else {
                        this.customElementData()[dataFromDb.elementId] = "";
                    }
                    if (dataFromDb.attachmentGrp) {
                        // Bug 2661733: replace the object reference (don't just mutate the property)
                        // so tip-attachment-bar's settings input signal sees a new value and re-runs its
                        // effect → refreshCount → getFile(). Property-only mutation leaves the signal
                        // reference unchanged and the attachment never renders until interaction.
                        customElement.attachmentSettings = {
                            ...customElement.attachmentSettings,
                            attachmentGrp: dataFromDb.attachmentGrp
                        };
                    }
                    break;
                }
                case 'spcDataEntry': {
                    this.customElementData()[customElement.bindValue] = true;
                    if (dataFromDb.textMtsn) {
                        this.customElementData()[dataFromDb.elementId] = dataFromDb.textMtsn;
                        this.getMemoTextByMtsn(dataFromDb.textMtsn).then(data => {
                            if (data) {
                                this.customElementData()[dataFromDb.elementId] = data.text;
                                customElement.memoTextOriginal = lodash.clone(this.customElementData()[dataFromDb.elementId]);
                                let fields = JSON.parse(data.text);
                                customElement.showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
                                customElement.spcDataEntryList = fields.spcDataEntryList || [];
                                // Bug 2661733: see textarea/attachmentbarWithTextarea above.
                                this.refreshDataSource.update(v => v + 1);
                            }
                        });
                    }
                    break;
                }
                case 'number': {
                    this.customElementData()[dataFromDb.elementId] = dataFromDb.numberValue;
                    customElement.drawRedBackGround = !this.numberFieldToleranceValidate(customElement, this.customElementData());
                    break;
                }
                case 'date':
                case 'datetime':
                case 'datetimewithstamp': {
                    this.customElementData()[dataFromDb.elementId] = frmtDateToDate(dataFromDb.dateValue);
                    break;
                }
                case 'timeControlled': {
                    this.customElementData()[dataFromDb.elementId] = dataFromDb.elapsedTime;
                    this.customElementData()[dataFromDb.elementId + 'ev2'] = frmtDateToDate(dataFromDb.startTime, true);
                    this.customElementData()[dataFromDb.elementId + 'ev3'] = frmtDateToDate(dataFromDb.endTime, true);
                    this.customElementData()[dataFromDb.elementId + 'oven'] = dataFromDb.textValue;
                    if (dataFromDb.startTime) {
                        this.loadAssociatedMaterialAllocationRecords(dataFromDb.elementId, groupManagementInfo);
                    }
                    customElement.drawRedBackGround = !this.timeControlledToleranceValidate(customElement, this.customElementData());
                    break;
                }
                case 'timeLapseEvent': {
                    var endDate = frmtDateToDate(dataFromDb.dateValue);
                    this.customElementData()[dataFromDb.elementId] = endDate;
                    if (!frmValidation) {
                        if (customElement.dateTimeRow && customElement.dateTimeRow.completionDate) {
                            this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection.get(dataFromDb.elementId), endDate, customElement.dateTimeRow.completionDate);
                        }
                    }
                    break;
                }
                case 'customDataCalculation': {
                    this.customElementData()[dataFromDb.elementId] = dataFromDb.numberValue;
                    this.customDataCalculationElements[this.elementIdtoCustomElement.get(dataFromDb.elementId)].gridGenerated = true;
                    break;
                }
                case 'recordAsset': {
                    if (customElement.assetInputType === 'undefined') {
                        this.customElementData()[customElement.elementId] = dataFromDb.textValue;
                    }
                    if (this.recordAssetSavedData && this.recordAssetSavedData.length > 0) {
                        let recordAssetSavedData = this.recordAssetSavedData.filter(record => record.snCustomDataPk == dataFromDb.snCustomDataPk);
                        if (recordAssetSavedData) {
                            recordAssetSavedData.forEach(row => {
                                let key = this.formKeyForRecordAssetDataSegment(dataFromDb.elementId, row.groupNo);
                                this.customElementData()[key] = row.assetValue;
                            });
                        }
                    }
                    break;
                }
                default: {
                    break;
                }
            }
        }
    }

    formKeyForRecordAssetDataSegment(elementId: number, groupNo: number, assetInputType?: string): string {
        if (assetInputType === 'undefined') {
            return elementId as unknown as string;
        }
        let key = {
            "elementId": elementId,
            "groupNo":   groupNo
        };
        return JSON.stringify(key);
    }

    timeControlledToleranceValidate(customElement: SfeTipQaUiElement, customElementData:  {[key: string]: any;}): boolean {
        let timeDuration = customElementData[customElement.bindValue];
        return this.validateToleranceLevel(timeDuration, customElement.minDuration, customElement.maxDuration);
    }

    loadAssociatedMaterialAllocationRecords(elementId: number, groupManagementInfo: OperationStepBatchDTO): void {
        let params: GetMaterialAllocationListRequestDTO = {
            "workOrder":    objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "businessUnit": this.userData.businessUnit,
            "elementId":    this.elementIdSn
        };
        this.fromStartTimeStamp = true;
        this.shopFloorExecutionService.getMaterialAllocationListWithBlankDataSegment(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    let materialAllocationList = data.materialAllocationList;
                    this.customElementMaterialAllocation.set(elementId, materialAllocationList ? materialAllocationList : []);
                    if (this.deletedMaterialAllocation && this.deletedMaterialAllocation.size > elementId) {
                        this.deletedMaterialAllocation.set(elementId, []);
                    }
                }
            });
    }

    numberFieldToleranceValidate(customElement: SfeTipQaUiElement, customElementData:  {[key: string]: any;}): boolean {
        let inputValue = customElementData[customElement.bindValue];
        return this.validateToleranceLevel(inputValue, Number(customElement.tempNumMinValue), Number(customElement.tempNumMaxValue));
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn: number): Promise<MemoResponseDTO> {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'SN',
            "rStatus":      'A',
            "mtsn":         mtsn
        };

        let cacheKey = params.businessUnit + '_' + params.moduleType + '_' + params.rStatus + '_' + params.mtsn;
        if (this.domain.completionMemoTextCache.has(cacheKey)) {
            return Promise.resolve(lodash.cloneDeep(this.domain.completionMemoTextCache.get(cacheKey)));
        } else if (this.domain.completionMemoTextFetchPromises.has(cacheKey)) {
            return this.domain.completionMemoTextFetchPromises.get(cacheKey);
        } else {
            let memoTextFetchDeferred = this.getPromiseForMemoTextFetch(params, cacheKey);
            if (this.domain.completionMemoTextFetchPromises != null) {
                this.domain.completionMemoTextFetchPromises.set(cacheKey, memoTextFetchDeferred);
            }
            return memoTextFetchDeferred;
        }
    }

    getPromiseForMemoTextFetch(memoTextFetchParams: MemoRequestDTO, memoTextCacheKey: string): Promise<MemoResponseDTO> {
        return firstValueFrom(this.shopFloorExecutionService.getMemoText(memoTextFetchParams)).then(data => {
            if (data) {
                if (this.domain.completionMemoTextCache != null) {
                    this.domain.completionMemoTextCache.set(memoTextCacheKey, lodash.cloneDeep(data));
                }
                return data;
            } else {
                return null;
            }
        });
    }

    customDataCalc(snTransHistSnsn?: number): void {
        if (this.customDataCalcIndex < this.customDataCalculationElements.length) {
            if (this.customDataCalculationElements[this.customDataCalcIndex].gridGenerated) {
                this.getCustomDataCalcRunTimeData(this.customDataCalculationElements[this.customDataCalcIndex], this.elementIdSn, snTransHistSnsn);
            } else {
                let customCalcElement = this.customDataCalculationElements[this.customDataCalcIndex];
                var gridData = lodash.cloneDeep(this.customDataCalcGridData.get(customCalcElement.id));
                var i = 0;
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = customCalcElement ? this.customElementData()[customCalcElement.elementId] ? this.customElementData()[customCalcElement.elementId] : "" : "";
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData.set(customCalcElement.id, lodash.cloneDeep(gridData));
                this.numOfCustomRows.set(customCalcElement.id, this.customDataCalcGridData.get(customCalcElement.id).length);
                this.currentCustomGrid.set(customCalcElement.id, lodash.cloneDeep(this.customDataCalcGridData.get(customCalcElement.id)));
                this.currentSnCustomData.get(customCalcElement.id).snsn =  this.elementIdSn;
                this.currentSnCustomData.get(customCalcElement.id).batchNumber = this.domain.currentSelectedBatch().batchNumber;
                this.customDataCalcIndex += 1;
                this.customDataCalc();
            }
        }
    }

    getCustomDataCalcRunTimeData(customCalcElement: SfeTipQaUiElement, stepSn: number, snTransHistSnsn: number): void {
        var gridData = [];
        let params: GetCustomDataCalcRunTimeDataForSnRequestDTO = {
            "snsn":            stepSn,
            "businessUnit":    this.userData.businessUnit,
            "elementId":       customCalcElement.id as number,
            "snTransHistSnsn": snTransHistSnsn,
            "batchNumber":     this.domain.currentSelectedBatch() ? this.domain.currentSelectedBatch().batchNumber : null
        };
        this.shopFloorExecutionService.getCustomDataCalcRunTimeDataForSn(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.customData) {
                    this.currentSnCustomData.set(customCalcElement.id, data.customData);
                    let customData = data.customData.customDataCalc;
                    gridData = this.sortCustomDataByDisplayOrder(JSON.parse(customData).customGrid);
                } else {
                    gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData.get(customCalcElement.id));
                    let customJson = {
                        "customGrid": gridData
                    };
                    this.currentSnCustomData.set(customCalcElement.id, {});
                    let gridString = JSON.stringify(customJson);
                    let snCustomDataCalc = {
                        "customDataCalc": gridString,
                        "businessUnit":   this.userData.businessUnit,
                        "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementsFk":  customCalcElement.guiElementsPk,
                        "elementId":      customCalcElement.elementId,
                        "snsn":           this.elementIdSn,
                        "moduleName":     "SN",
                        "batchNumber":    this.domain.currentSelectedBatch().batchNumber
                    };
                    this.currentSnCustomData.set(customCalcElement.id, snCustomDataCalc);
                }
                var i = 0;
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = customCalcElement ? this.customElementData()[customCalcElement.elementId] ? this.customElementData()[customCalcElement.elementId] : "" : "";
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData.set(customCalcElement.id, lodash.cloneDeep(gridData));
                this.numOfCustomRows.set(customCalcElement.id, this.customDataCalcGridData.get(customCalcElement.id).length);
                this.currentCustomGrid.set(customCalcElement.id, lodash.cloneDeep(this.customDataCalcGridData[customCalcElement.id]));
                this.customDataCalcIndex += 1;
                this.customDataCalc();
            }
        });
    }

    sortCustomDataByDisplayOrder(gridData): any[] {
        let i = 0;
        if (gridData && gridData.length > 0) {
            gridData.sort((a, b)=>{
                if (a.displayOrder < b.displayOrder) {
                    return -1;
                }
                if (a.displayOrder > b.displayOrder) {
                    return 1;
                }
                return 0;
            });
        }
        return gridData;
    }

    setCurrentBatchSerialNumbers(groupManagementInfo?: OperationStepBatchDTO): void {
        let currentBatch = objectIsEmpty(groupManagementInfo) ? this.domain.currentSelectedBatch() : groupManagementInfo;
        if (!objectIsEmpty(currentBatch)
            && this.domain.batchToSerialNumsMap.has(currentBatch.batchNumber)
            && this.domain.batchToSerialNumsMap.get(currentBatch.batchNumber).length > 0) {
            let serialAssignPks = this.domain.batchToSerialNumsMap.get(currentBatch.batchNumber)
                .map(x => x.gSerialAssignPk);
            this.domain.currentBatchSerialNumbers = this.domain.workOrderSerialNumbers.filter(x => {
                return serialAssignPks.includes(x.gserialAssignPk);
            });
        } else {
            this.domain.currentBatchSerialNumbers = [];
        }
    }

    checkBatchRecordLockStatus(batchPk: number): Promise<RecordLockStatusDTO> {
        this.domain.batchLockedByOther.set(false);
        this.domain.batchRecordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       batchPk,
            "moduleCode":   "SNB"
        };
        return firstValueFrom(this.shopFloorExecutionService.recordLockStatus(params)).then( data => {
            if (data) {
                this.domain.batchRecordLockNotificationReceived = false;
                let recordLockInfo: RecordLockInfo = data as RecordLockInfo;
                recordLockInfo.recordLockMessage = "BATCH_RECORD_LOCK_INFO_MESSAGE";
                if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.batchRecordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), recordLockInfo);
                    this.updateBatchLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.batchRecordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), recordLockInfo);
                    if (data.lockedInOtherSession === 'T') {
                        this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.updateRecordLockWithNewSession("SNB", batchPk, {
                                    "messageDialogBoxService": this.messageDialogBoxService,
                                    "updateMethod":            (data) => {
                                        this.updateBatchLockStatus(data.recordLock.lockSn, false);
                                    }
                                });
                            } else {
                                this.updateBatchLockStatus(0, true);
                            }
                        });
                    } else {
                        this.updateBatchLockStatus(batchPk, false);
                    }
                } else {
                    this.updateBatchLockStatus(0, false);
                }
                return data;
            }

            return null;
        });
    }

    getBatchInfo(groupManagementInfo: OperationStepBatchDTO): Promise<void> {
        this.domain.isBatchRecordEdited.set(false);
        this.domain.batchList = [];
        this.domain.batchNumbers = [];
        this.domain.batchToSerialNumsMap = new Map();
        this.domain.totalBatchQty = 0;
        this.currentBatchNumber = "";
        this.domain.currentSelectedBatch.set({});
        this.updateBatchLockStatus(0, false);
        this.setCurrentBatchSerialNumbers();
        this.domain.isNewBatch = false;
        if (!this.waitingBatchInfo) {
            this.waitingBatchInfo = [];
        }
        for (let item of this.waitingBatchInfo) {
            if (item.groupManagementInfo == groupManagementInfo) {
                return item.promise;
            }
        }
        let promise = this.getMinStepSn(groupManagementInfo).then(minStepSn => {
            if (minStepSn) {
                if (this.domain.timeLapseGridFetchInfo) {
                    this.domain.timeLapseGridFetchInfo.snsn = minStepSn;
                }

                let batchParams: GetSfeBatchRecordsRequestDTO = {
                    "snsn":         minStepSn,
                    "businessUnit": !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.businessUnit : this.domain.currentOperationInfo
                        .woOperationStepRecord.businessUnit,
                    "workOrderSerializable": this.domain.workOrderSerializable(),
                    "groupNumber":           !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.groupNumber : null,
                    "serialNumForGroup":     !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.serialNum : null,
                    "timeLapseElemInfo":     this.domain.timeLapseGridFetchInfo
                };
                if (this.domain.hasCustomElement && this.domain.hasCustomElement.moduleFk && this.domain.hasCustomElement.moduleFk != 0) {
                    batchParams = {
                        ...batchParams,
                        ...this.domain.hasCustomElement
                    };
                }
                return firstValueFrom(this.shopFloorExecutionService.getSfeBatchRecords(batchParams)).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.batchRecods && data.batchRecods.length > 0) {
                            let batchRecords = data.batchRecods;
                            batchRecords.forEach(batchRecord => {
                                this.domain.batchList.push(batchRecord.batchReocord);
                                this.domain.totalBatchQty += batchRecord.batchReocord.quantity;
                                let batch = batchRecord.batchReocord.batchNumber;
                                this.domain.batchNumbers.push(batch);
                                if (batchRecord.serialNumbersAssociatedToBatch
                                    && batchRecord.serialNumbersAssociatedToBatch.length > 0) {
                                    this.domain.batchToSerialNumsMap.set(batch, batchRecord.serialNumbersAssociatedToBatch);
                                }
                            });
                            if (data.updatedGroup) {
                                groupManagementInfo.revision = data.updatedGroup.revision;
                                groupManagementInfo.batchNumber = data.updatedGroup.batchNumber;
                                groupManagementInfo.groupQuantity = data.updatedGroup.groupQuantity;
                                //A batch has been created for the operation, therefore start it
                                this.startOperationIfNotStarted(groupManagementInfo);
                            }
                            this.domain.batchNumbers = this.domain.batchNumbers.sort();
                            if (!objectIsEmpty(groupManagementInfo)) {
                                if (groupManagementInfo.batchNumber) {
                                    this.domain.currentSelectedBatchIndex = this.domain.batchList.findIndex(batch => batch.batchNumber == groupManagementInfo.batchNumber);
                                    this.domain.currentSelectedBatch.set(this.domain.currentSelectedBatchIndex != -1 ? lodash.cloneDeep(this.domain.batchList[this.domain.currentSelectedBatchIndex]) : {});
                                    if (!objectIsEmpty( this.domain.currentSelectedBatch())) {
                                        groupManagementInfo.sfeBatchRecordsPk = this.domain.currentSelectedBatch().sfeBatchRecordsPk;
                                        groupManagementInfo.batchRevision = this.domain.currentSelectedBatch().revision;
                                        groupManagementInfo.quantity = this.domain.currentSelectedBatch().quantity;
                                        groupManagementInfo.status = this.domain.currentSelectedBatch().status;
                                    }
                                } else {
                                    this.domain.currentSelectedBatchIndex = -1;
                                    this.domain.currentSelectedBatch.set({});
                                }
                            } else {
                                this.domain.currentSelectedBatchIndex = this.domain.currentSelectedBatchIndex ? this.domain.currentSelectedBatchIndex : 0;
                                this.domain.currentSelectedBatch.set(lodash.cloneDeep(this.domain.batchList[this.domain.currentSelectedBatchIndex]));
                            }
                            this.setCurrentBatchSerialNumbers();
                            this.updateDataSegmentsAccordingToBatchQuantity();
                            const previousViewOnlyState = this.recordIsViewOnly();
                            this.recordIsViewOnly.set(previousViewOnlyState || this.domain.currentSelectedBatch().status == 'C' || this.domain.batchLockedByOther());
                            if (!objectIsEmpty( this.domain.currentSelectedBatch())) {
                                this.checkBatchRecordLockStatus(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then( data => {
                                    if (!objectIsEmpty(data)) {
                                        if (data.message) {
                                            this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                                        } else if ( data.isLocked && this.domain.batchLockedByOther()) {
                                            const previousViewOnlyStateForBatch = this.recordIsViewOnly();
                                            this.recordIsViewOnly.set(previousViewOnlyStateForBatch || this.domain.batchLockedByOther());
                                            this.messageDialogBoxService.show(this.domain.batchRecordLockStatusMessage, MESSAGE_DIALOG_BOX.OK);
                                        } else if (this.notificationService) {
                                            this.notificationService.subscribe(createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch().sfeBatchRecordsPk, this.userData.businessUnit), this);
                                        }
                                    }
                                });
                            }

                            //Refresh time lapse data element to have datetime row fields populated correctly for shop data modal
                            //when batch are automatically created for singlw qty work order
                            if (this.getStepQty() <= 1 && this.domain.timeLapseGridFetchInfo?.screenName === "shopData") {
                                this.domain.timeLapseGridFetchInfo.snsn = minStepSn;
                                this.fetchTimeLapseGridInfoAndUpdateView(this.domain.timeLapseGridFetchInfo, this.domain.timeLapseGridFetchInfo.timeLapseElemIdx, groupManagementInfo);
                            }
                        }
                        if (this.domain.customInstViewNBatchInfoDeferredForSingleQtyWo) {
                            this.domain.customInstViewNBatchInfoDeferredForSingleQtyWo( this.customDataCaptureInstView());
                        }
                    }
                    let index = this.waitingBatchInfo.findIndex(({"groupManagementInfo": item, "promise": promise2}) => item == groupManagementInfo);
                    this.waitingBatchInfo.splice(index, 1);
                });
            }
        });
        this.waitingBatchInfo.push({"groupManagementInfo": groupManagementInfo, "promise": promise});
        return promise;
    }

    updateDataSegmentsAccordingToBatchQuantity(): void {
        if ( this.customDataCaptureView()) {
            this.customDataCaptureView().forEach(element => {
                if (element.elementType === 'spcDataEntry' && element.method === '%') {
                    this.setSpcDataEntrySampleQtyForPercentage(element);
                }
            });
        }
    }

    fetchTimeLapseGridInfoAndUpdateView(dataFetchParams: TimeLapseGridFetchInfo, timeLapseElemIdx: number, groupManagementInfo: OperationStepBatchDTO, element?: SfeTipQaUiElement): Promise<void> {
        return firstValueFrom(this.shopFloorExecutionService.getTimeLapseInfoGridData(dataFetchParams)).then(data => {
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else {
                if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                    this.domain.timeLapseOperationBatchData = data;
                    this.domain.isTimeLapseElementInStep = true;
                    this.domain.timeLapseElementIndex = timeLapseElemIdx;
                    if(!lodash.isEmpty(element)) {
                        element.dataGrid = findDataGridByContainerName(this.domain.sfeTimeLapseDataGridsOnShopData,
                            this.sfeTimeLapseInfoGridContainer + element.elementId.toString());
                        if (element.dataGrid) {
                            this.sfeTimeLapseInfoGridHelper.set(element.elementId, new GridHelper(this.tipSharedService.angularDataService,
                                this.sfeTimeLapseInfoGridContainer + element.elementId.toString(), this.sfeTimeLapseInfoGridGenericName,
                                element.dataGrid.getGridInstance()));
                        }
                    }
                    this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                    this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                    this.updateTimeLapseView( this.customDataCaptureView(), this.customElementsDataFromDb, this.customElementData(), groupManagementInfo);
                }
            }
        });
    }

    setStatusTimeLapseBatchSelectList(timeLapseOperationDataList: TimeLapseOperationDataResponseDTO[], timeLapseBatchSelectList: TimeLapseBatchSelectListRecordDTO[]): void {
        if (timeLapseBatchSelectList) {
            timeLapseBatchSelectList.forEach(row => {
                row.startDateTime = frmtDateToDate(row.startDateTime);
                let index = timeLapseOperationDataList.findIndex(x => x.opCollectionBatchNumber === row.batchNumber);
                if (row.status === "C" && index > -1) {
                    row.status = "Complete";
                } else {
                    row.status = "Open";
                }
            });
        }
    }

    updateTimeLapseView(customElements: SfeTipQaUiElement[], saveDataFromDb: SnCustomData[], elementToSaveDataObject: {[key: string]: any;},
            groupManagemetnInfo: OperationStepBatchDTO): void {
        let tempTimeLapseBatchData = null;
        if (this.domain.currentSelectedBatch() && this.domain.currentSelectedBatch().batchNumber) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList.find(x => x.batchNumber === this.domain.currentSelectedBatch().batchNumber);
        }
        if (!tempTimeLapseBatchData) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList[0];
        }
        customElements[this.domain.timeLapseElementIndex].dateTimeRow = tempTimeLapseBatchData.dateTimeRow;
        if (tempTimeLapseBatchData.completionDate) {
            customElements[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = frmtDateToDate(tempTimeLapseBatchData.completionDate);
        }
        if (this.domain.currentSelectedTimeLapseBatchRecord) {
            customElements[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecord.batchNumber;
            customElements[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = frmtDateToDate(this.domain.currentSelectedTimeLapseBatchRecord.startDateTime);
            this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: this.domain.currentSelectedTimeLapseBatchRecord.quantity }));
            this.domain.currentSelectedTimeLapseBatchRecord = null;
        }
        this.setTimeLapseAttributeValuesToGridRows(tempTimeLapseBatchData.gridRows, this.domain.timeLapseOperationBatchData.attribute);
        this.timeLapseInfoGridDataCollection.set(customElements[this.domain.timeLapseElementIndex].elementId, []);

        //if same operation code and same time lapse segment combination being used in multiple instructions, then there will be multiple
        //opTimeLapseData record which needs to be filtered out
        if (tempTimeLapseBatchData.gridRows) {
            let currentOpStepRec = objectIsEmpty(groupManagemetnInfo) ? this.domain.currentOperationInfo.woOperationStepRecord : groupManagemetnInfo;
            let timeLapseGridRow = tempTimeLapseBatchData.gridRows.find(record => record.stepOrder == currentOpStepRec.stepOrder
                && record.subStepOrder == currentOpStepRec.stepOrderSub
                && (isNullOrEmpty(record.batchNumber) || record.batchNumber == this.domain.currentSelectedBatch().batchNumber));
            if (!objectIsEmpty(timeLapseGridRow)) {
                this.timeLapseInfoGridDataCollection.get(customElements[this.domain.timeLapseElementIndex].elementId).push(timeLapseGridRow);
            }
        }

        //After rendering time lapse element, need to populate fields with already saved data value
        if (saveDataFromDb && this.domain.currentSelectedBatch()
            && this.domain.currentSelectedBatch().batchNumber && elementToSaveDataObject) {
            let timeLapseDataSavedValue = saveDataFromDb.find(item => item.elementId == customElements[this.domain.timeLapseElementIndex].elementId && item.batchNumber == this.domain.currentSelectedBatch().batchNumber);
            if (timeLapseDataSavedValue) {
                this.populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, customElements[this.domain.timeLapseElementIndex], elementToSaveDataObject);
            }
        }
    }

    setTimeLapseAttributeValuesToGridRows(list: any, eventAttribute: string): void {
        list = list.sort((a, b) => a.operationTimeLapseDataPk > b.operationTimeLapseDataPk ? -1 : 1);
        var eventGridRows = JSON.parse(eventAttribute);
        if (eventGridRows.length > 1 && list != null) {
            for (var i = 0; i < list.length; i++) {
                var item = list[i];
                if (i < eventGridRows.length - 1) {
                    item.minDuration = eventGridRows[i + 1].minDuration || null;
                    item.maxDuration = eventGridRows[i + 1].maxDuration || null;
                    item.warnMinutes = eventGridRows[i + 1].warnMinutes || null;
                }
            }
        }
    }

    populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue: SnCustomData, timeLapseElement: SfeTipQaUiElement, savedDataObject: {[key: string]: any;}): void {
        var endDate = frmtDateToDate(timeLapseDataSavedValue.dateValue);
        savedDataObject[timeLapseDataSavedValue.elementId] = endDate;
        if (timeLapseElement.dateTimeRow && timeLapseElement.dateTimeRow.completionDate) {
            this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection.get(timeLapseDataSavedValue.elementId), endDate, timeLapseElement.dateTimeRow.completionDate);
        }
    }

    setSpcDataEntrySampleQtyForPercentage(element: SfeTipQaUiElement): void {
        let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
        let quantity = this.getStepQty();
        if (this.domain.currentSelectedBatch() && this.domain.currentSelectedBatch().quantity && this.domain.currentSelectedBatch().quantity < quantity) {
            quantity = this.domain.currentSelectedBatch().quantity;
        }
        element.sampleQty = Math.ceil(quantity * sampleSize / 100);
    }

    assetNumberLostFocus(e: Event, subElement: SfeTipQaUiElement): void {
        let currentValue = subElement.dataSource ? subElement.dataSource[subElement.bindValue] : null;
        if (currentValue && subElement.previousValue != currentValue) {
            this.validateAssetNumber(subElement);
        }
    }

    validateAssetNumber(subElement: SfeTipQaUiElement): void {
        let params: RecordAssetNumberValidationRequestDTO = this.getParamsForAssetNumberValidation(subElement);
        this.shopFloorExecutionService.validateRecordAssetNumber(params).subscribe(data => {
            if (data.message) {
                let translatedError = this.getVariMessage(data.message);
                let elementLabel = subElement.labelOrig || subElement.label;
                let detail = elementLabel + (params.assetNumber ? ' : ' + params.assetNumber : '') + ' - ' + translatedError;
                let errorMessage = this.lang().FOLLOWING_RECORD_ASSET_ELEMENT_HAVE_ERRORS
                    ? this.lang().FOLLOWING_RECORD_ASSET_ELEMENT_HAVE_ERRORS.replace('%1%', detail)
                    : detail;
                this.messageDialogBoxService.show(errorMessage, MESSAGE_DIALOG_BOX.OK);
                subElement.hasValidInput = false;
            } else {
                subElement.hasValidInput = true;
            }
        });
    }

    getParamsForAssetNumberValidation(element: SfeTipQaUiElement): RecordAssetNumberValidationRequestDTO {
        let allowedAssetNumberOrFamily = this.groupToRequiredAssetValMap && element.assetInputType !== 'undefined' ? this.getAllowedAssetNumberOrFamilyForRecordAsset(element) : null;
        let params: RecordAssetNumberValidationRequestDTO = {
            'elementId':                  element.elementId,
            'subElementId':               element.id as string,
            'assetInputType':             element.assetInputType,
            'assetNumber':                element.dataSource ? element.dataSource[element.bindValue] : null,
            'businessUnit':               this.userData.businessUnit,
            'allowedAssetNumberOrFamily': allowedAssetNumberOrFamily
        };
        return params;
    }

    assetNumberGotFocus(e: Event, subElement: SfeTipQaUiElement): void {
        let focusValue = subElement.dataSource ? subElement.dataSource[subElement.bindValue] : null;
        if (!focusValue) {
            subElement.hasValidInput = true;
        }
        if (subElement.hasValidInput) {
            subElement.previousValue = focusValue;
        }
    }

    getAllowedAssetNumberOrFamilyForRecordAsset(element: SfeTipQaUiElement): string[] {
        let allowedAssetNumberOrFamily = [];
        let curElementInAssetGroupGrid = element.recordAssetGroupsGrid.find(item => item.groupNo == element.groupNo);
        let groupName = isNullOrUndefined(curElementInAssetGroupGrid) ? null : curElementInAssetGroupGrid.groupName;
        let subElementsWithSameGroupName = element.recordAssetGroupsGrid.filter(item => item.groupName == groupName);
        subElementsWithSameGroupName.forEach(item => {
            allowedAssetNumberOrFamily.push(item.assetValue);
        });
        return allowedAssetNumberOrFamily;
    }

    getSpcDataEntryGridConfig(element: SfeTipQaUiElement): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(element.spcDataEntryListContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getSpcDataEntryGridColumns(this.lang(), element);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.isGridEditable.bind(this)
        };
        gridConfig.height = 300;
        gridConfig.width = "100%";
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, false);
            }
        };
        gridConfig.onRowUpdating = (e) => {
            e.newData.whoModified = this.userData.loginId;
            e.newData.dateModified = this.getCurrentDate();
        };
        gridConfig.onRowUpdated = (e) => {
            this.customeElementDataUpdated();
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "variable") {
                e.cellElement.classList.add(this.shopFloorExecutionService.getSpcDataEntryCellClass(e.data.variable, element.minimum, element.maximum));
            }
        };
        return gridConfig;
    }
    
    isGridEditable(): boolean {
        return !this.recordIsViewOnly();
    }

    getCurrentDate(): string {
        let currentDate = new Date();
        return dateToFrmtDate(currentDate);
    }

    buildRecordAssetElementForUndefinedInputType(element: SfeTipQaUiElement): void {
        element.ngBlurEvent = this.assetNumberLostFocus.bind(this);
        element.ngFocusEvent = this.assetNumberGotFocus.bind(this);
        element.maxlength = 32;
        element.hasValidInput = true;
        let subElements = [];
        let elem = lodash.clone(element);
        elem.isRequired = element.isRequired == 'T';
        elem.labelOrig = elem.label;
        elem.ngChangeEvent = (event: Event, parentElem: SfeTipQaUiElement) => {
            const value = event as unknown as string;
            elem.lastTypedValue = value;
            this.customElementData()[elem.bindValue] = value;
            if (parentElem && parentElem.dataSource) {
                parentElem.dataSource[elem.bindValue] = value;
            }
        };
        subElements.push(elem);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(subElements);
        element.subElements = subElements;
        subElements.forEach(subElement => {
            subElement.dataSource = element.dataSource;
        });
    }

    numberToleranceValidation(e: Event, element: SfeTipQaUiElement): void {
        let minTolerance = Number(element.tempNumMinValue);
        let maxTolerance = Number(element.tempNumMaxValue);
        let inputValue = element.dataSource[element.bindValue];
        let validated = true;
        if (inputValue === 0 || inputValue ) {
            if ((minTolerance === 0 || minTolerance) &&  inputValue <  minTolerance) {
                validated = false;
            }
            if ((maxTolerance === 0 || maxTolerance) &&  inputValue >  maxTolerance) {
                validated = false;
            }
        }
        element.drawRedBackGround = !validated;
    }

    machine(e: Event, element: SfeTipQaUiElement): void {
        this.setMachineData(element);
        this.deviceId.set(element.machineDataDeviceId || "");
        this.testName.set(element.machineDataTestName || "");
        showModal("#sfeMachineModal");
        this.doFocus('#deviceId');
        setTimeout(function() {
            $("#deviceId").select();
        }, 0);
    }

    hideMachineModal() {
        this.currentMachineElement.isInPollingMode = false;
        hideModal("#sfeMachineModal");
    }

    isMachineDisabled(element: SfeTipQaUiElement): boolean {
        if (element.elementType === 'input' || element.elementType === 'number') {
            return element.isReadOnly;
        } else if (element.elementType === 'spcDataEntry') {
            let dataGrid = element.dataGrid.getGridInstance();
            if (dataGrid) {
                let selectedRows = dataGrid.getSelectedRowsData();
                return element.isReadOnly || !(selectedRows && selectedRows.length > 0);
            } else {
                return true;
            }
        } else {
            let dataGrid =  this.domain.customElementGridComponents.has(element.id) ?
                 this.domain.customElementGridComponents.get(element.id).getGridInstance() : null;
            if (dataGrid) {
                let selectedRow = dataGrid.getSelectedRowsData();
                if (selectedRow && selectedRow.length > 0) {
                    return selectedRow[0].retrievalMethod == 'Formula'
                        || selectedRow[0].retrievalMethod == 'Entry'
                        || element.isReadOnly;
                } else {
                    return true;
                }
            } else {
                return true;
            }
        }
    }

    setMachineData(element: SfeTipQaUiElement): void {
        this.currentMachineElement = element;

        if (element.elementType === 'input' || element.elementType === 'number' || element.elementType === 'spcDataEntry') {
            this.machineDataRetrievalMethod = element.machineDataRetrievalMethod || "";
            this.deviceId.set(element.machineDataDeviceId || "");
            this.testName.set(element.machineDataTestName || "");
            if (element.elementType === 'spcDataEntry') {
                let dataGrid = element.dataGrid.getGridInstance();
                let selectedRow = dataGrid.getSelectedRowsData()[0];
                let rows = dataGrid.getVisibleRows();
                element.selectedRowIndex = rows.findIndex(row => row.data.piece == selectedRow.piece);
            }
        } else {
            let dataGrid = this.domain.customElementGridComponents.get(element.id).getGridInstance();
            let selectedRow = dataGrid.getSelectedRowsData()[0];
            let rows = dataGrid.getVisibleRows();
            element.selectedRowIndex = rows.findIndex(row => row.data.identifier == selectedRow.identifier);
            this.machineDataRetrievalMethod = '';
            this.deviceId.set(selectedRow.deviceId ? selectedRow.deviceId : (element.machineDataDeviceId ? element.machineDataDeviceId : ""));
            this.testName.set(selectedRow.testName ? selectedRow.testName : (element.machineDataTestName ? element.machineDataTestName : ""));


            this.machineDataRetrievalMethod = MachineRetrievalMethods[selectedRow.retrievalMethod] ?? "";
            this.machineVariableActual.set(null);
        }
    }

    acceptPolingValueForMachineFunction(e: Event, element: SfeTipQaUiElement): void {
        element.isInPollingMode = false;
        if (element.elementType === 'input' || element.elementType === 'number' || element.elementType === 'spcDataEntry') {
            this.customeElementDataUpdated();
            if (element.elementType === 'spcDataEntry' || element.elementType === 'number') {
                this.setEditInfoInSpcDataGrid(element, element.selectedRowIndex);
                element.dataGrid.getGridInstance().saveEditData();
            }
        } else {
            this.editCustomDataRow.set(element.id as number, true);
        }
    }

    setEditInfoInSpcDataGrid(element: SfeTipQaUiElement, index: number): void {
        element.spcDataEntryList[index].whoModified = this.userData.loginId;
        element.spcDataEntryList[index].dateModified = null;
        this.angularDataService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                element.spcDataEntryList[index].dateModified = data.currentDate;
            }
        });
    }

    viewPastResultsEvent(e: Event, element: SfeTipQaUiElement): void {
        let spcCritSnForSpcPastResults;
        spcCritSnForSpcPastResults = element ? element.spcCritSn : null;
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.preventPriorCheckOnCustomElement();
            return;
        } else if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus == 'C') {
            this.actuallyViewSpcPastResults(spcCritSnForSpcPastResults);
        } else {
            let warningMessage = this.lang().INSPECTION_NOT_COMPLETE_SPC_WILL_NOT_INCLUDE_DATA;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.actuallyViewSpcPastResults(spcCritSnForSpcPastResults);
                }
            });
        }
    }

    actuallyViewSpcPastResults(spcCritSnForSpcPastResults?: number): void {
        this.domain.spcModalLoaded = true;
        let params = {
            "partNumber":    this.domain.selectedWorkOrderData.partNumber,
            "machine":       'FROSFE',
            "businessUnit":  this.userData.businessUnit,
            "operationCode": this.domain.selectedWorkOrderData.operationCode,
            "critSn":        spcCritSnForSpcPastResults ? [ spcCritSnForSpcPastResults ] : [],
            "workCenter":    this.domain.selectedWorkOrderData.workCenter,

        };

        // this.spcResultDetailsComponent.loadComponent().then(element => {
        //     element.openStandaloneSpcPastResultsDetails(params);
        // })
    }

    startSessionEvent(e: Event, element: SfeTipQaUiElement): void {
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.preventPriorCheckOnCustomElement();
            return;
        } else {
            this.getSpcSetup().then(success => {
                if (success) {
                    if (element.spcCritSn && element.spcDataEntryList.length == 0) {
                        element.showSpcDataEntryGrid = true;
                        element.spcDataEntryList.splice(0, element.spcDataEntryList.length);
                        for (let i = 0; i < element.sampleQty; i++) {
                            let entry = {
                                "piece":        i + 1,
                                "variable":     null,
                                "whoModified":  null,
                                "dateModified": null
                            };
                            element.spcDataEntryList.push(entry);
                        }
                        setTimeout(() => {
                            element.dataGrid.getGridInstance().refresh();
                            this.customeElementDataUpdated();
                        }, 0);
                    }
                }
            });
        }
    }

    getSpcSetup(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            if (this.spcSetup) {
                resolve(true);
            } else {
                let params: SpcSetupListRequestDTO = { "businessUnit": this.userData.businessUnit };
                firstValueFrom(this.shopFloorExecutionService.getSpcSetup(params)).then(data => {
                    if (data.message) {
                        this.showWarningMessageOk(data.message);
                        resolve(false);
                    } else if (data.spcSetupList.length > 0) {
                        this.spcSetup = data.spcSetupList[0];
                        resolve(true);
                    } else {
                        resolve(false);
                    }
                }).catch(err => reject(err));
            }
        });
    }

    loadPromptInventoryGridData(dataCollectionClicked: boolean, groupManagementInfo?: OperationStepBatchDTO): void {
        let params: GetMaterialAllocationListRequestDTO = {
            "workOrder":    objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.getMaterialAllocationListWithBlankDataSegment(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else if (data.materialAllocationList) {
                    if (dataCollectionClicked) {
                        this.angularDataService.getCurrentDBTime().subscribe(result => {
                            for ( let i = 0; i < data.materialAllocationList.length; i++ ) {
                                if (!isNullOrEmpty(data.materialAllocationList[i].shelfLifeExpirationDate) && new Date(result.currentDate) > new Date(data.materialAllocationList[i].shelfLifeExpirationDate)) {
                                    this.tempInventoryGridData = data.materialAllocationList[i];
                                    let warningMessage = this.lang().ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                                    this.expirationWarningFromMaterialAllocationLoad = true;
                                    this.openMaterialExpirationWarningMessages(warningMessage, data.materialAllocationList[i]);

                                } else if (!isNullOrEmpty(data.materialAllocationList[i].shelfLifeWipExpirationDate) && new Date(result.currentDate) > new Date(data.materialAllocationList[i].shelfLifeWipExpirationDate)) {
                                    this.tempInventoryGridData = data.materialAllocationList[i];
                                    let warningMessage = this.lang().ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                                    this.expirationWarningFromMaterialAllocationLoad = true;
                                    this.openMaterialExpirationWarningMessages(warningMessage, data.materialAllocationList[i]);
                                } else if (!isNullOrEmpty(data.materialAllocationList[i].roomTemperatureExpirationDate) && new Date(result.currentDate) > new Date(data.materialAllocationList[i].roomTemperatureExpirationDate)) {
                                    this.tempInventoryGridData = data.materialAllocationList[i];
                                    let warningMessage = this.lang().ONE_OR_MORE_INVENTORY_ITEM_NUMBER_1_ROOM_LIFE_DAYS_EXPIRATION_DATE_HAS_EXPIRED_AS_LISTED_BELOW;
                                    warningMessage = warningMessage.replace("%1%", '(' + data.materialAllocationList[i].inventoryItemNumber + ')');
                                    warningMessage = warningMessage.replace("%2%", '(' + data.materialAllocationList[i].roomTemperatureExpirationDate + ')');
                                    this.expirationWarningFromMaterialAllocationLoad = true;
                                    this.openMaterialExpirationWarningMessages(warningMessage, data.materialAllocationList[i]);
                                }
                            }
                            let materialAllocationList = data.materialAllocationList;
                            this.promptInvItemNumberGridData.set(materialAllocationList);
                        });
                    } else {
                        let materialAllocationList = data.materialAllocationList;
                        this.promptInvItemNumberGridData.set(materialAllocationList);
                    }
                }
            });
    }

    openMaterialExpirationWarningMessages(warningMessage: string, selectedRec: MaterialAllocationDTO): void {
        if (this.userData.samlUser != true) {
            this.domain.materialExpirationWarningMessageComponent.loadComponent().then(element => {
                element.openMaterialExpirationWarningMessages(warningMessage, [selectedRec]);
            });
        } else {
            this.openMaterialExpirationWarningMessageForSAMLUser(warningMessage, selectedRec);
        }

    }

    openMaterialExpirationWarningMessageForSAMLUser(expireWarning: string, inventory: MaterialAllocationDTO): void {
        let storedOverrideInventoryNumber = JSON.parse(window.localStorage.getItem('sfeMatAllocationItemNumbers'));
        let override = false;
        let overrideComments = null;
        let inventoryItemNumberFromOverride;
        if (storedOverrideInventoryNumber && storedOverrideInventoryNumber.length > 0 && this.tempInventoryGridData) {
            for (let i = 0; i < storedOverrideInventoryNumber.length; i++) {
                if (storedOverrideInventoryNumber[i].inventoryItemNumber == this.tempInventoryGridData.inventoryItemNumber) {
                    override = true;
                    overrideComments = storedOverrideInventoryNumber[i].overrideComments;
                    inventoryItemNumberFromOverride = storedOverrideInventoryNumber[i].inventoryItemNumber;
                    this.domain.parentScope.skillLevelResultsAttachSettings.attachmentGrp = storedOverrideInventoryNumber[i].attachmentGrp;
                    break;
                }
            }
        }

        if (override == true && window.localStorage.getItem('overriddenFor') == this.userData.loginId && this.tempInventoryGridData
            && this.tempInventoryGridData.inventoryItemNumber == inventoryItemNumberFromOverride && overrideComments) {
            TipAttachmentBarComponent.saveAttachmentBars([ this.domain.parentScope.skillLevelResultAttachmentComponent() ]).then(() => {
                this.shopFloorExecutionService.getCurrentDBTime().subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let params: MaterialExpirSupOverrideDTO = {
                            "modLinkFrom":           "SFE_MAT_ALLOC",
                            "overrideAttachmentGrp": this.domain.parentScope.skillLevelResultsAttachSettings.attachmentGrp,
                            "whoApproved":           window.localStorage.getItem("whoApproved") ? window.localStorage.getItem("whoApproved") : this.userData.supervisor,
                            "overriddenFor":         this.userData.loginId,
                            "businessUnit":          this.userData.businessUnit,
                            "comments":              this.overrideComments(),
                            "workOrder":             this.domain.selectedWorkOrderData.workOrder,
                            "inventoryItemNumber":   this.tempInventoryGridData.inventoryItemNumber,
                            "dateApproved":          data.currentDate as unknown as string
                        };
                        this.materialExpirSupOverrides.push(params);
                        if (!this.expirationWarningFromMaterialAllocationLoad) {
                            let lData = JSON.parse(this.currentElementRecord.attributes);
                            if (lData.requireInventoryItems === 'T' && (this.tempInventoryGridData as MaterialAllocationDTO).preReleaseState === 'T') {
                                let warningMessage = this.lang().THE_MATERIAL_ALLOCATED_IS_IN_PRERELEASE_STATE_DO_YOU_WISH_TO_CONTINUE;
                                warningMessage = warningMessage.replace('%1%', '\n\nInventory Item Number: ' + this.tempInventoryGridData.inventoryItemNumber + '\n' +
                                                                        'Part Number: ' + this.tempInventoryGridData.partNumber + '\n' +
                                                                        'Inventory Status: ' + this.tempInventoryGridData.inventoryStatus);
                                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == MESSAGE_DIALOG_BOX.YES) {
                                            this.addMaterialToCustomElement();
                                        }
                                    });
                            } else {
                                this.addMaterialToCustomElement();
                            }
                        }
                        this.drawRedBorder.set(false);
                        this.materialExpirSupOverrideFlag = false;
                        this.continueTransaction();
                    }
                });
            });
        } else {
            this.clearLocalStorage();
            this.domain.materialExpirationWarningMessageComponent.loadComponent().then(element => {
                element.openMaterialExpirationWarningMessages(expireWarning, [inventory]);
            });
        }
    }

    addMaterialToCustomElement(): void {
        this.customElementMaterialAllocation.get(this.currentElementRecord.id).push(this.tempInventoryGridData as MaterialAllocationDTO);
        this.customeElementDataUpdated();
        this.currentElement.disableStartTime = false;
    }

    clearLocalStorage(): void {
        window.localStorage.removeItem('inventoryItemNumberSfeMatAlloc');
        window.localStorage.removeItem('whoApproved');
    }

    continueTransaction(): void {
        this.savedInventoryItemData = {};
        if (this.overrideInv) {
            this.clearCurrentOverrideHistory();
            this.savedInventoryItemData = this.tempInventoryGridData as unknown as TcmInventory;
            this.actualOpenTransactMaterialModal(this.savedInventoryItemData.lotCode);
            this.overrideInv = false;
            this.expirationWarningFromMaterialAllocationLoad = false;
        }
    }

    clearCurrentOverrideHistory(): void {
        this.supervisorAuthenticateSuccess.set(false);
        this.domain.parentScope.dataSegmentResultsAttachSettings.isViewOnly = true;
        this.domain.parentScope.skillLevelResultsAttachSettings.isViewOnly = true;
        this.supervisorPassword.set("");
        this.supervisorLoginId.set(this.userData.supervisor);
        this.overrideComments.set("");
        this.errorMessageShow.set(false);
        this.domain.parentScope.skillLevelResultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder.set(false);
        this.materialExpirSupOverrideFlag = false;
    }

    actualOpenTransactMaterialModal(inventoryItemLotCode?: string): void {
        this.hideAvailableQuantity.set(false);
        if ( this.currentLowerRecord()) {
            this.llQuantity.set(this.currentLowerRecord().llQuantity ? this.currentLowerRecord().llQuantity : 1);
        } else {
            this.llQuantity.set(1);
        }
        if (!this.lowerLevelTransactMaterialGridConfig) {
            this.lowerLevelTransactMaterialGridConfig = this.getLowerLevelTransactionMaterialGridConfig();
        }
        this.getLowerLevelTransactionTypeList();
        if (!this.suppressingMatAllocForInventory()) {
            let lotNumber = inventoryItemLotCode || this.hasSelectedLotCode ? inventoryItemLotCode : this.currentLowerRecord().lotCode;
            this.getLowerLevelTransactMaterialGridData({
                "lotNumber": this.currentLowerRecord().traceByLotCode == "T" ? lotNumber : null,
                "serialnum": this.selectedSerialNumber() ? this.selectedSerialNumber() : this.currentLowerRecord().llSerialNumber
            })
                .then(() => {
                    this.initialDataForTransactMaterialModal();
                });
        } else {
            this.initialDataForTransactMaterialModal();
            this.currentSelectedTransactionModalRecord = null;
        }
    }

    getLowerLevelTransactMaterialGridData(filter = { "lotNumber": null, "serialnum": null }): Promise<void> {
        let upperRecordWorkOrder = this.domain.selectedWorkOrderData;
        let checkCustomerCode = this.userData.businessUnitObj.gBusinessUnitExt && this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption === "P"
            && this.userData.businessUnitObj.materialTransaction === "T";
        let params: SFELowerLevelTransactMaterialGridDataRequestDTO = {
            "partNumber":             this.currentLowerRecord() ? this.currentLowerRecord().llPartNumber : '',
            "projectId":              upperRecordWorkOrder.projectId,
            "taskId":                 upperRecordWorkOrder.taskId,
            "planningGroup":          upperRecordWorkOrder.planningGroup,
            "warehouse":              upperRecordWorkOrder.warehouse,
            "businessUnit":           this.userData.businessUnit,
            "llComponentBomConfigId": this.currentLowerRecord() ? this.currentLowerRecord().llComponentBomConfigId : null,
            "hostOrganization":       upperRecordWorkOrder.hostOrganization,
            "workOrder":              this.currentLowerRecord() ? this.currentLowerRecord().ulWorkOrder : upperRecordWorkOrder.workOrder,
            "serialnum":              filter.serialnum,
            "llCustCode":             this.currentLowerRecord() ? this.currentLowerRecord().llCustCode : null,
            "checkCustomerCode":      checkCustomerCode ? true : false
        };
        return firstValueFrom(this.shopFloorExecutionService.getLowerLevelTransactMaterialGridData(params)).then(result => {
            if (result.message) {
                this.messageDialogBoxService.show(result.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.lowerLevelTransactMaterialGridData.set([]);
                if (!this.currentLowerRecord()) {
                    this.currentLowerRecord.set({});
                }
                this.currentLowerRecord().availableQuantity = 0;
                if (!checkCustomerCode) {
                    if (filter.serialnum) {
                        result.snTransactMaterialGridDataList = result.snTransactMaterialGridDataList.filter(material => material.serialnum === filter.serialnum);
                    }
                    if (filter.lotNumber) {
                        result.gLotTransactMaterialGridDataList = result.gLotTransactMaterialGridDataList.filter(material => material.lotNumber === filter.lotNumber);
                    }

                    if (this.currentLowerRecord().traceBySerialNumber == "T"
                        && result.snTransactMaterialGridDataList
                        && result.snTransactMaterialGridDataList.length > 0) {
                        result.snTransactMaterialGridDataList.forEach(element => {
                            let newElement: TransactMaterialGridData;
                            newElement = element as TransactMaterialGridData;
                            newElement.isLotTransaction = false;
                            newElement.transactionType = "P";
                            this.lowerLevelTransactMaterialGridData.update(arr => [...arr, newElement]);
                            this.currentLowerRecord().availableQuantity += element.transactionQuantity;
                        });
                    } else if (this.currentLowerRecord().traceByLotCode == "T"
                        && result.gLotTransactMaterialGridDataList
                        && result.gLotTransactMaterialGridDataList.length > 0) {
                        result.gLotTransactMaterialGridDataList.forEach(element => {
                            let newElement: TransactMaterialGridData;
                            newElement = element as TransactMaterialGridData;
                            newElement.isLotTransaction = true;
                            newElement.transactionType = "P";
                            this.lowerLevelTransactMaterialGridData.update(arr => [...arr, newElement]);
                            this.currentLowerRecord().availableQuantity += element.transactionQuantity;
                        });
                    }
                } else {
                   /*The original code here only processed gLotTransactMaterialGridDataList, silently
                     dropping snTransactMaterialGridDataList for project-level BUs. This left serialized
                     inventory invisible in the Transact Material modal even after the server fix at
                     ShopFloorService.java:6876. Mirror the SN handling from the !checkCustomerCode
                     branch so SN-traced lower-level records render their inventory; lot path preserved.*/
                    if (filter.serialnum) {
                        result.snTransactMaterialGridDataList = result.snTransactMaterialGridDataList.filter(material => material.serialnum === filter.serialnum);
                    }
                    if (filter.lotNumber) {
                        result.gLotTransactMaterialGridDataList = result.gLotTransactMaterialGridDataList.filter(material => material.lotNumber === filter.lotNumber);
                    }
                    if (this.currentLowerRecord().traceBySerialNumber == "T"
                        && result.snTransactMaterialGridDataList
                        && result.snTransactMaterialGridDataList.length > 0) {
                        result.snTransactMaterialGridDataList.forEach(element => {
                            let newElement: TransactMaterialGridData;
                            newElement = element as TransactMaterialGridData;
                            newElement.isLotTransaction = false;
                            newElement.transactionType = "P";
                            this.lowerLevelTransactMaterialGridData.update(arr => [...arr, newElement]);
                            this.currentLowerRecord().availableQuantity += element.transactionQuantity;
                        });
                    } else if (result.gLotTransactMaterialGridDataList
                        && result.gLotTransactMaterialGridDataList.length > 0 ) {
                        result.gLotTransactMaterialGridDataList.forEach(element => {
                            let newElement: TransactMaterialGridData;
                            newElement = element as TransactMaterialGridData;
                            newElement.isLotTransaction = true;
                            newElement.transactionType = "P";
                            this.lowerLevelTransactMaterialGridData.update(arr => [...arr, newElement]);
                            this.currentLowerRecord().availableQuantity += element.transactionQuantity;
                        });
                    }
                }
                setTimeout(() => {
                    this.transactionTypeDropDownChange();
                }, 0);
            }
        });
    }

    getLowerLevelTransactionMaterialGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.parentScope.sfeTransactMaterialGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getLowerLevelTransactionMaterialGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0) {
                if (this.appliedThroughInventoryItemNumber
                    && this.lowerLevelTransactMaterialGridData()
                    && this.lowerLevelTransactMaterialGridData().length > 1) {
                    return;
                }
                e.component.selectRowsByIndexes([0]);
                setTimeout(() => {
                    this.useLowerLevelTransactionMaterial(e.component.getSelectedRowsData()[0]);
                }, 0);
            } else if (this.appliedThroughInventoryItemNumber && this.lowerLevelTransactMaterialGridData() && this.lowerLevelTransactMaterialGridData().length > 1) {
                e.component.deselectRows(keys);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.lowerLevelTransactMaterialRowsSelected.set(e.selectedRowsData.length > 0);
            this.useLowerLevelTransactionMaterial(e.selectedRowsData[0]);
        };

        this.domain.parentScope.sfeTransactMaterialGridHelper = new GridHelper(this.tipSharedService.angularDataService,
            this.domain.parentScope.sfeTransactMaterialGridContainer, this.domain.parentScope.sfeTransactMaterialGridGenericName,
            this.domain.parentScope.sfeTransactMaterialDataGrid().getGridInstance());
        gridConfig.stateStoring = this.domain.parentScope.sfeTransactMaterialGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.parentScope.sfeTransactMaterialGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    useLowerLevelTransactionMaterial(row: TransactMaterialGridData): void {
        if (row) {
            this.currentSelectedTransactionModalRecord = row;
        }
    }

    initialDataForTransactMaterialModal(): void {
        this.selectedReasonCode.set("");
        this.workingQty.set(0);
        this.totalQuantityIssued = 0;
        this.sumOfIssuedQuantity = 0;
        let selectedRows = this.domain.parentScope.tcLowerLevelGrid().getGridInstance().getSelectedRowsData();
        selectedRows.forEach(row => {
            this.workingQty.set(this.workingQty() + row.ulQuantity);
            this.totalQuantityIssued += row.totalIssuedQuantity;
            this.sumOfIssuedQuantity += row.issuedQuantity;
        });
        if (this.isTraceableGridPopulatedWithMultipleWorkOrders()) {
            this.totalQtyRequired = this.getTheSumOfOrderQtyForDistinctWOrkOrders(this.getDistinctUlWorkOrdersForTheSelectedTraceableRecord(selectedRows));
        } else {
            this.totalQtyRequired = this.llQuantity() * this.domain.selectedWorkOrderData.orderQty;
        }
        if (this.isInactiveInventoryItemNumber) {
            this.transactMaterialModalTransactionQuantity = this.sumOfIssuedQuantity;
        } else {
            this.calculateTotalQtyToAllocate();
        }
        showModal("#transactMaterialModal");
    }

    isTraceableGridPopulatedWithMultipleWorkOrders(): boolean {
        return this.tcMultipleWorkOrders && this.tcMultipleWorkOrders.length > 0;
    }

    getTheSumOfOrderQtyForDistinctWOrkOrders(distinctWorkOrders: any[] = []): number {
        return distinctWorkOrders
            .map(workOrderString => this.tcWorkOrderMap.get(workOrderString))
            .map(workOrder => workOrder ? workOrder.orderQty : 0)
            .reduce((sum, qty) =>  sum + qty, 0);
    }

    getDistinctUlWorkOrdersForTheSelectedTraceableRecord(selectedRows: any[]): any[] {
        return [ ...new Set(selectedRows.map(r => r.ulWorkOrder)) ];
    }

    getLowerLevelTransactionTypeList(): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.getLowerLevelTransactionTypeList(params).subscribe(result => {
            if (result.message) {
                this.messageDialogBoxService.show(result.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.lowerLevelTransactionTypeList = [];
                this.lowerLevelTransactionType.set(null);
                this.suppressHostDeAllocation = "F";
                this.reasonCodeList.set([]);
                if (result.allocationStatusRecords) {
                    this.prepareLowerLevelTransactionTypeList(result.allocationStatusRecords);
                }
            }
        });
    }

    prepareLowerLevelTransactionTypeList(allocationStatusRecords: TCMAllocationStatusDTO[]): void {
        let lowerLevelTransactionTypeList = [];
        allocationStatusRecords.forEach(element => {
            if (this.isAllowedNegativeAllocationOnly() && element.transactionType != 'N') {
                return;
            }
            lowerLevelTransactionTypeList.push(element);
            if (element.defaultForNewAlloc === 'T') {
                this.lowerLevelTransactionType.set(element.allocStatus);
                this.suppressHostDeAllocation = element.suppressHostDeAllocation;
                this.reasonCodeList.set(lodash.cloneDeep(element.reasonCodeList));
            }
        });
        lowerLevelTransactionTypeList.sort((a, b) => (a.allocStatus > b.allocStatus) ? 1 : -1);
        this.lowerLevelTransactionTypeList = lowerLevelTransactionTypeList;
    }

    isAllowedNegativeAllocationOnly(): boolean {
        return this.isInactiveInventoryItemNumber || this.hasNonOutMaterial;
    }

    transactionTypeDropDownChange(): void {
        if (this.lowerLevelTransactionTypeList) {
            this.currentLowerLevelTransactionType = this.lowerLevelTransactionTypeList.find(row => {
                return row.allocStatus === this.lowerLevelTransactionType();
            });
            let dataGrid = this.domain.parentScope.sfeTransactMaterialDataGrid().getGridInstance();
            if (!objectIsEmpty(dataGrid) && !objectIsEmpty(dataGrid.getDataSource())) {
                if (this.currentLowerLevelTransactionType && this.currentLowerLevelTransactionType.transactionType === 'N') {
                    dataGrid.filter(null);
                } else {
                    let opFilter = [
                        [ [ "transactionQuantity", ">", 0 ] ]
                    ];
                    dataGrid.filter(opFilter);
                }
            }
            if(this.currentLowerLevelTransactionType) {
                this.suppressHostDeAllocation = this.currentLowerLevelTransactionType.suppressHostDeAllocation;
                this.reasonCodeList.set(lodash.cloneDeep(this.currentLowerLevelTransactionType.reasonCodeList));
            }
        }
    }

    // Non Serilized Completion
    completePartialModalOpen() {
        if ((this.enableCustomDataCapture() || this.customDataCaptureInstView().length > 0 || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) && (this.customDataCaptureView().length > 0 || this.pieceLevelDataCaptureView().length > 0 || this.customDataCaptureInstView().length > 0)) {
            let noCompletableBatch = false;
            if (this.domain.batchList.length > 0) {
                let completableBatches = this.domain.batchList.filter(x => {
                    return x.status == 'O' && x.quantity > 0;
                });
                if (completableBatches.length > 0) {
                    this.domain.currentSelectedBatch.set({});
                    this.setCurrentBatchSerialNumbers();
                    this.sfeBatchPartialCompletionGridConfig = this.getSfeBatchPartialCompletionGridConfig();
                    let dataGrid = this.domain.parentScope.sfeTimeLapseNonSerializedBatchSelectDataGrid().getGridInstance();
                    if (dataGrid) {
                        dataGrid.deselectAll();
                    }
                    let dataGrid2 = this.domain.parentScope.sfeBatchPartialCompletionDataGrid().getGridInstance();
                    if (dataGrid2) {
                        dataGrid2.deselectAll();
                    }
                    // Mfg % complete field initialization
                    this.openQty.set(0);
                    this.updatePctCmplt.set(null);
                    this.domain.batchList.forEach(x => {
                        if (x.status == 'O' && x.quantity > 0) {
                            this.openQty.set(this.openQty() + x.quantity);
                        }
                    });
                    showModal("#sfeCompletePartialBatchSelctionPrompt");
                } else {
                    noCompletableBatch = true;
                }
            } else {
                noCompletableBatch = true;
            }
            if (noCompletableBatch) {
                let preventionMsg = this.getVariMessage("NO_OPEN_BATCH_RECORDS_ARE_AVAILABLE_TO_ASSOCIATE_TO_THIS_COMPLETION_ACTION");
                this.messageDialogBoxService.show(preventionMsg, MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.getCompletionQty(false);
        }
    }

    getCompletionQty(completeAll: boolean = false): void {
        this.completionQty.set(null);
        let mfgQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg ? this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg : 0;
        let stepOrderQty = this.getStepQty();

        if (!completeAll && (this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == "P" || this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == "M")) {
            this.getWitnessTransQuantity();
            this.showPartialCompleteModal();
        } else if (!completeAll) {
            this.showPartialCompleteModal();
        } else {
            this.completionQty.set(stepOrderQty - mfgQty);
        }
    }

    showPartialCompleteModal(): void {
        this.stepOperationQty.set(this.domain.currentOperationInfo.woOperationStepRecord.stepQty ? this.domain.currentOperationInfo.woOperationStepRecord.stepQty : 0);
        this.currentCmpltQty.set(this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg ? this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg : 0);
        this.openQty.set(this.stepOperationQty() - this.currentCmpltQty());
        this.updatePctCmplt.set(null);
        showModal("#partialCompletionModal");
    }

    getWitnessTransQuantity(): void {
        let mfgQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg ? this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg : 0;
        let params: SFEWitnessTransRequestDTO = this.getWitnessTransListParams();
        let quantity = 0;
        this.shopFloorExecutionService.getOpWitnessTransList(params).subscribe(data => {
            for (var item in data.hasWitnessedList) {
                quantity += data.hasWitnessedList[item].quantity;
            }
            this.witnessCompleteQuantity = quantity;
            let completionQty = this.witnessCompleteQuantity - mfgQty;
            this.completionQty.set(completionQty < 0 ? 0 : completionQty);
        });
    }

    getWitnessTransListParams(): SFEWitnessTransRequestDTO {
        let currentOp = this.domain.currentOperationInfo;
        let params: SFEWitnessTransRequestDTO = {
            "workOrder":     this.domain.selectedWorkOrderData.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "operationCode": currentOp.woOperationStepRecord.operationCode,
            "stepOrder":     currentOp.woOperationStepRecord.stepOrder,
            "stepOrderSub":  currentOp.woOperationStepRecord.stepOrderSub
        };
        return params;
    }

    getSfeBatchPartialCompletionGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.parentScope.sfeBatchPartialCompletionGridContainer);
        gridConfig.columns = this.shopFloorExecutionService.getSfeBatchPartialCompletionGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 350;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };

        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<SfeBatchRecords, SfeBatchRecords>) => {
            if (e.selectedRowsData && e.selectedRowsData.length > 0) {
                this.domain.currentSelectedBatch.set(e.selectedRowsData[0]);
                this.setCurrentBatchSerialNumbers();
                if (e.selectedRowsData[0].status == 'O') {
                    this.checkBatchRecordLockStatus(e.selectedRowsData[0].sfeBatchRecordsPk).then(data => {
                        if (!this.domain.batchLockedByOther()) {
                            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
                        }
                    });
                }
            }
        };

        this.domain.parentScope.sfeBatchPartialCompletionGridHelper = new GridHelper(this.tipSharedService.angularDataService,
            this.domain.parentScope.sfeBatchPartialCompletionGridContainer, this.domain.parentScope.sfeBatchPartialCompletionGridGenericName,
            this.domain.parentScope.sfeBatchPartialCompletionDataGrid().getGridInstance())

        gridConfig.stateStoring = this.domain.parentScope.sfeBatchPartialCompletionGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.parentScope.sfeBatchPartialCompletionGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    hideCompletePartialModal(): void {
        if (this.enableCustomDataCapture() || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            hideModal("#sfeCompletePartialBatchSelctionPrompt");
        } else {
            hideModal("#partialCompletionModal");
        }
        this.clearPartialCompleteModalFlags();
    }

    clearPartialCompleteModalFlags() {
        this.domain.isFromPartialComplete = false;
        this.domain.selectedOps = null;
        this.domain.isSerializedPartialComplete = false;
        this.domain.tempSerialNumbers = [];
        this.domain.tempAssignedSerialNumbers = [];
    }

    validatePartialQty(partialQty: number, groupManagementInfo?: OperationStepBatchDTO): boolean {
        let workOrderQty = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty : groupManagementInfo.workOrderQty;
        let qtyMfg = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg : groupManagementInfo.qtyMfg;

        if (partialQty > (workOrderQty - qtyMfg)) {
            let warningMessage = this.getVariMessage("COMPLETION_QTY_CANNOT_BE_HIGHER_THAN_REMAINING_QTY").replace("%1%", partialQty as unknown as string);
            this.warningMessage.set(warningMessage.replace("%2%", (workOrderQty - qtyMfg) as unknown as string));
            this.showWarningMessageOk(this.warningMessage());
            return false;
        }

        return true;
    }

    completePartialModalClickOK(completeAll: boolean = false, groupManagementInfo?: OperationStepBatchDTO, isFromPartialComplete = false): void {
        if (this.isStepAlreadyReversedFromComplete) {
            this.validateAlreadyCompletedAndReversedStep(null, completeAll, groupManagementInfo);
            if (objectIsEmpty(groupManagementInfo)) {
                this.hideCompletePartialModal();
            }
            return;
        }
        this.completionQty.set(completeAll ? this.completionQty()
            : objectIsEmpty(groupManagementInfo) ? this.enableCustomDataCapture() || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture) ? this.domain.currentSelectedBatch().quantity : this.completionQty() : groupManagementInfo.groupQuantity);

        if (!completeAll && isNullOrEmpty(groupManagementInfo) && !this.validatePartialQty(this.completionQty(), groupManagementInfo)) {
            return;
        }

        this.setCurrentBatchSerialNumbers(groupManagementInfo);
        this.validatePreReleaseMaterial(null, completeAll, groupManagementInfo).then(() => {
            this.domain.isFromPartialComplete = isFromPartialComplete || !isNullOrEmpty(this.updatePctCmplt());
            this.validateCompletionQty(this.completionQty(), groupManagementInfo).then(() => {
                //success
                if (objectIsEmpty(groupManagementInfo)) {
                    this.hideCompletePartialModal();
                }
                let serialNumbers = null;
                if (this.domain.workOrderSerializable() && this.domain.currentBatchSerialNumbers
                    && this.domain.currentBatchSerialNumbers.length > 0) {
                    serialNumbers = this.domain.currentBatchSerialNumbers.map(x => x.serialnum);
                    this.completionSerialNumbersValidation(serialNumbers, completeAll, groupManagementInfo);
                } else if (!this.domain.workOrderSerializable() || this.isBatchOrSerialNumberEmpty()) {
                    this.updateCompletionQuantities(serialNumbers, completeAll, groupManagementInfo);
                } else if ( this.domain.workOrderSerializable()) {
                    this.selectSerialModalClickOk(null, this.domain.selectedOps);
                    this.hideCompletePartialModal();
                }
            }, (continueOpStepUpdate) => {
                //fail
                if (continueOpStepUpdate) {
                    this.hideCompletePartialModal();
                    let woOpStepParams = this.prepareWorkOrderOperationStepParams(groupManagementInfo);
                    let workOrderOperationParams = this.getWoOpStepListParams(this.domain.selectedWorkOrderData);
                    let params = {
                        "workOrderOperationStep":    woOpStepParams,
                        "workOrderOperationRequest": workOrderOperationParams
                    };
                    this.shopFloorExecutionService.updateWoOperationStepMfgPctUpdate(params).subscribe((data) => {
                        this.performOpStepListUpdate(data, this.domain.selectedWorkOrderData, false, true);
                    });
                }
            });
        });
    }

    isBatchOrSerialNumberEmpty(): boolean {
        return this.domain.batchList.length > 0 && (isNullOrEmpty(this.domain.currentSelectedBatch().batchNumber) ||
            this.domain.currentBatchSerialNumbers == null || this.domain.currentBatchSerialNumbers.length == 0);
    }

    selectSerialModalClickOk(groupManagementInfo?: OperationStepBatchDTO, selectedOps?: string[]): void {
        let serialNumberList: string[] = [];
        if (objectIsEmpty(selectedOps)) {
            let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerial option');
            if (selectedOpts && selectedOpts.length > 0) {
                for (let i = 0; i < selectedOpts.length; i++) {
                    serialNumberList.push(selectedOpts[i].value);
                }
            }
        } else {
            serialNumberList = selectedOps;
        }

        this.deactivateCustomDataValueForCurrentBatch(serialNumberList);
        // Bug 2659676: in the Instructions tab always allocate (set working qty); gate on fromSfeInstruction, not the stale-prone flag
        if (this.enableCustomDataCapture() || !objectIsEmpty(groupManagementInfo)
            || this.domain.fromSfeInstruction) {
            if (!isNullOrEmpty(this.domain.currentSelectedBatch().batchNumber)) {
                this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: serialNumberList.length }));
                if (groupManagementInfo) {
                    groupManagementInfo.quantity = serialNumberList.length;
                }
                this.domain.batchToSerialNumsMap.set(this.domain.currentSelectedBatch().batchNumber, []);
                this.formBatchToSerialNumsRelation(serialNumberList);
                this.setCurrentBatchSerialNumbers();
                this.updateDataSegmentsAccordingToBatchQuantity();
            }
        }

        if (!this.enableCustomDataCapture() && !this.domain.fromSfeInstruction) {
            this.completionQty.set(serialNumberList.length);
            if (!this.domain.isFromPartialComplete || (this.updatePctCmplt() == 100)) {
                this.initiateCompletionSerialNumberValidation(serialNumberList, false, groupManagementInfo, this.isStepAlreadyReversedFromComplete);
            }
        }
    }

    initiateCompletionSerialNumberValidation(serialNumberList: string[], completeAll: boolean,
                    groupManagementInfo?: OperationStepBatchDTO, isStepAlreadyReversedFromComplete: boolean = false): void {
        if (!isStepAlreadyReversedFromComplete) {
            this.completionSerialNumbersValidation(serialNumberList, completeAll, groupManagementInfo);
        } else {
            this.validateAlreadyCompletedAndReversedStep(serialNumberList, completeAll, groupManagementInfo);
        }
    }

    deactivateCustomDataValueForCurrentBatch(serialNumberList: string[]): void {
        if (!this.domain.currentBatchSerialNumbers || this.domain.currentBatchSerialNumbers.length === 0) {
            return;
        }
        let currentSerialNumbers = this.domain.currentBatchSerialNumbers.map(row => row.serialnum);
        let serialNumbersToDelete = currentSerialNumbers.filter(item => !serialNumberList.includes(item));
        if (this.pieceLevelElementsGridData() && serialNumbersToDelete.length > 0) {
            this.pieceLevelDataToDelete = this.pieceLevelElementsGridData().filter(row => serialNumbersToDelete.includes(row.serialNum));
        }
    }

    formBatchToSerialNumsRelation(assignedSerials: string[]): void {
        if (!objectIsEmpty( this.domain.currentSelectedBatch())) {
            if (!this.domain.batchToSerialNumsMap.has(this.domain.currentSelectedBatch().batchNumber)) {
                this.domain.batchToSerialNumsMap.set(this.domain.currentSelectedBatch().batchNumber, [])
            }
            assignedSerials.forEach(serial => {
                let gSerialAssignPk = this.domain.workOrderSerialNumbers.find(function(x) {
                    return x.serialnum == serial;
                }).gserialAssignPk;
                let relationRecord: SfeBatchToSerialNums = {};
                relationRecord.sfeBatchRecordsPk = this.domain.currentSelectedBatch().sfeBatchRecordsPk;
                relationRecord.gSerialAssignPk = gSerialAssignPk;
                relationRecord.rStatus = "A";
                this.domain.batchToSerialNumsMap.get(this.domain.currentSelectedBatch().batchNumber).push(relationRecord);
            });
        }
    }

    completionSerialNumbersValidation(serialNumberList: string[], completeAll?: boolean, groupManagementInfo?: OperationStepBatchDTO) {
        if (!completeAll && !this.validatePartialQty(serialNumberList.length, groupManagementInfo)) {
            this.resolveSingleStepCompletionPromise(false);
            return;
        }
        this.validateNcWorkFlowHoldStatus(groupManagementInfo, serialNumberList).then(() => {
            this.validatePreReleaseMaterial(serialNumberList, completeAll, groupManagementInfo).then(() => {
                if (this.domain.clockOnValidationPerformedForThisOpStep && this.domain.clockOnValidationResponseForOpCompletion != null) {
                    this.performActionsAfterClockValidationForSerialzied(this.domain.clockOnValidationResponseForOpCompletion, groupManagementInfo,
                        serialNumberList, completeAll);
                    return;
                }
                let currentOp = this.domain.currentOperationInfo;
                var params: SFEClockOnValidationsRequestDTO = {
                    "workOrder":     objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
                    "businessUnit":  this.userData.businessUnit,
                    "operation":     objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
                    "stepOrder":     objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
                    "subStepOrder":  objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
                    "serialNumbers": serialNumberList,
                };
                let nextIdx;
                let nextOp;
                if (!objectIsEmpty(groupManagementInfo) && groupManagementInfo.allOpStepsForWo && groupManagementInfo.allOpStepsForWo.length > 0) {
                    let currentOpIdx = groupManagementInfo.allOpStepsForWo.findIndex(record => record.operationCode == groupManagementInfo.operationCode && record.stepOrder == groupManagementInfo.stepOrder && record.stepOrderSub == groupManagementInfo.stepOrderSub);
                    nextIdx = 1 + currentOpIdx;
                    nextOp = groupManagementInfo.allOpStepsForWo[nextIdx];
                    while (nextOp && nextOp.launchExternalType == 'P') {
                        nextIdx++;
                        nextOp = groupManagementInfo.allOpStepsForWo[nextIdx];
                    }
                } else {
                    nextIdx = 1 + this.domain.opGridResults.indexOf(currentOp.woOperationStepRecord);
                    nextOp = this.domain.opGridResults[nextIdx];
                    while (nextOp && nextOp.launchExternalType == 'P') {
                        nextIdx++;
                        nextOp = this.domain.opGridResults[nextIdx];
                    }
                }

                if (nextOp) {
                    params.nextOperation = nextOp.operationCode;
                    params.nextStepOrder = nextOp.stepOrder;
                    params.nextStepOrderSub = nextOp.stepOrderSub;
                }
                this.shopFloorExecutionService.clockOnValidation(params).subscribe(data => {
                    this.performActionsAfterClockValidationForSerialzied(data, groupManagementInfo,
                        serialNumberList, completeAll);
                });
            }).catch(() => this.resolveSingleStepCompletionPromise(false));
        }).catch(() => this.resolveSingleStepCompletionPromise(false));
    }

    validateNcWorkFlowHoldStatus(groupManagementInfo?: OperationStepBatchDTO, serialNumberList?: string[]): Promise<void> {
        if (!serialNumberList || serialNumberList.length == 0) {
            return Promise.resolve();
        } else {
            let params: NcWorkflowHoldStatusRequestDTO = {
                "workOrder":     !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
                "operationCode": !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":     !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder : this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":  !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrderSub : this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                // "controlMfg":    !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opControlManufacturing : this.domain.currentOperationInfo.woOperationStepRecord.opControlManufacturing,
                "serialList":    serialNumberList,
                "moduleType":    "SFE",
                "businessUnit":  this.userData.businessUnit
            };
            return this.domain.ncWorkFlowHoldStatusComponent.loadComponent().then(element => {
                return element.openNcWorkflowHoldStatusPrompt(params);
            });
        }
    }

    performActionsAfterClockValidationForSerialzied(clockOnValidationResponseData: SFEClockOnValidationsResponseDTO,
                groupManagementInfo: OperationStepBatchDTO, serialNumberList: string[], completeAll: boolean): void {
        if (clockOnValidationResponseData.message) {
            this.showWarningMessageOk(clockOnValidationResponseData.message);
            this.resolveSingleStepCompletionPromise(false);
        } else {
            let warnOfOpenNc = (objectIsEmpty(groupManagementInfo)) ? this.domain.currentOperationInfo.operation.warnOfOpenNc : groupManagementInfo.warnOfOpenNc;
            let preventIfPriorIncomplete = (objectIsEmpty(groupManagementInfo)) ? this.domain.currentOperationInfo.operation.preventIfPriorIncomplete : groupManagementInfo.preventIfPriorIncomplete;
            let allowProWOpennc = (objectIsEmpty(groupManagementInfo)) ? this.domain.currentOperationInfo.operation.allowProWOpennc : groupManagementInfo.allowProWOpennc;
            if (!groupManagementInfo) {
                this.domain.currentOperationInfo.operation.serialValidate = clockOnValidationResponseData;
            }
            if (preventIfPriorIncomplete == "T" && clockOnValidationResponseData.failedOpList.length > 0) {
                this.domain.warningMessage.set(this.lang().WARN_PREVENT_PRIOR_SERIALIZED_SIMPLE);
                this.domain.sfeIncompleteOpGridData = clockOnValidationResponseData.failedOpList;
                if (!objectIsEmpty(groupManagementInfo)) {
                    this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.domain.warningMessage(), true);
                } else {
                    showModal('#sfeWarningMessWithGrid');
                }
                this.resolveSingleStepCompletionPromise(false);
            } else {
                if (warnOfOpenNc == "T" && (clockOnValidationResponseData.openNcList.length > 0)) {
                    this.warningMessage.set(this.lang().WARN_MSG_WHEN_OPEN_NC.replace("%1%", clockOnValidationResponseData.openNcList.toString()));
                    this.domain.serialsForExtendCheck = serialNumberList;
                    if (!objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), false);
                        this.domain.fromGroupManagement = true;
                        this.domain.completeGroupRow = groupManagementInfo;
                    } else {
                        showModal("#serialValidationYesNoModal");
                    }
                } else if (allowProWOpennc == "F" && (clockOnValidationResponseData.openNcList.length > 0)) {
                    this.warningMessage.set(this.lang().ALLOW_PROCESS_WHEN_OPEN_NC_MSG.replace("%1%", clockOnValidationResponseData.openNcList.toString()));
                    if (!objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), true);
                    } else {
                        this.showWarningMessageOk(this.warningMessage());
                    }
                    this.resolveSingleStepCompletionPromise(false);
                } else {
                    //Proceed
                    this.checkForDispositions(serialNumberList, completeAll, groupManagementInfo);
                }
            }
        }
    }

    checkForDispositions(assignedSerialNumbers: string[], completeAll?: boolean, groupManagementInfo?: OperationStepBatchDTO): void {
        let launchExternalType = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.operation.launchExternalType : groupManagementInfo.launchExternalType;
        let reqSfeWitness = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness : groupManagementInfo.reqSfeWitness;
        if (launchExternalType == 'N') {
            if (reqSfeWitness == 'N') {
                this.updateCompletionQuantities(assignedSerialNumbers, completeAll, groupManagementInfo);
            } else {
                this.checkForWitnesses(assignedSerialNumbers, completeAll, groupManagementInfo);
            }
        } else {
            this.updateCompletionQuantities(assignedSerialNumbers, completeAll, groupManagementInfo);
        }
    }

    checkForWitnesses(assignedSerialNumbers: string[], completeAll: boolean, groupManagementInfo?: OperationStepBatchDTO): void {
        let currentOp = this.domain.currentOperationInfo;
        this.domain.tempCompleteWitnessSerials = assignedSerialNumbers;
        let params = {
            "workOrder":          objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "businessUnit":       this.userData.businessUnit,
            "operationCode":      objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
            "stepOrder":          objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
            "stepOrderSub":       objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
            "serialNums":         assignedSerialNumbers,
            "quantity":           this.domain.parentScope.witnessQuantity(),
            "witnessId":          this.domain.parentScope.witnessLoginId(),
            "witnessCommentMtsn": this.domain.parentScope.witnessCommentAttachSettings.attachmentGrp,
            "witnessComments":    this.domain.parentScope.witnessComments()
        };
        this.shopFloorExecutionService.getOpNonWitnessedAsssignedSN(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessageOk(data.message);
                this.resolveSingleStepCompletionPromise(false);
            } else if (data.serialList.length > 0) {
                let reqSfeWitness = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness : groupManagementInfo.reqSfeWitness;
                let a = data.serialList;
                let notWitnessWarnList = '';
                for (var serialNum in data.serialList) {
                    notWitnessWarnList += data.serialList[serialNum] + "\n";
                }
                if (reqSfeWitness == 'M') {
                    this.warningMessage.set(this.lang().NOT_WITNESSED_SN_WARN.replace("%1%", notWitnessWarnList));
                    if (!objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), false);
                        this.domain.fromGroupManagement = true;
                        this.domain.completeGroupRow = groupManagementInfo;
                    } else {
                        showModal("#notWitnessedSnWarn");
                    }
                } else if (reqSfeWitness == 'P') {
                    this.warningMessage.set(this.lang().NOT_WITNESSED_SN_PREV.replace("%1%", notWitnessWarnList));
                    if (!objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), true);
                    } else {
                        showModal("#notWitnessedSnPrev");
                    }
                    this.resolveSingleStepCompletionPromise(false);
                } else {
                    this.updateCompletionQuantities(assignedSerialNumbers, completeAll, groupManagementInfo);
                }
            } else {
                this.updateCompletionQuantities(assignedSerialNumbers, completeAll, groupManagementInfo);
            }
        });
    }

    validateCompletionQty(completionQty: number, groupManagementInfo?: OperationStepBatchDTO) {
        let resolveFunc: () => void;
        let rejectFunc: () => void;
        let promise = new Promise<void>((resolve, reject) => {
            resolveFunc = resolve;
            rejectFunc = reject;
        });
        let stepOrderQty = objectIsEmpty(groupManagementInfo) ? this.getStepQty() : groupManagementInfo.workOrderQty;
        let qtyMfg = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg : groupManagementInfo.qtyMfg;
        let launchExternalType = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.operation.launchExternalType : groupManagementInfo.launchExternalType;
        let reqSfeWitness = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness : groupManagementInfo.reqSfeWitness;
        if (this.domain.isFromPartialComplete && (!completionQty || completionQty <= 0)) {
            resolveFunc();
        } else if (!completionQty || completionQty <= 0) {
            hideModal("#sfeCompletePartialBatchSelctionPrompt");
            this.warningMessage.set(this.lang().QTY_TO_COMPLETE_CANNOT_BE_BLANK_ZERO);
            if (!objectIsEmpty(groupManagementInfo)) {
                this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), true);
            } else {
                this.showWarningMessageOk(this.warningMessage());
            }
            this.resolveSingleStepCompletionPromise(false);
            rejectFunc();
        } else if (completionQty > (stepOrderQty - qtyMfg)) {
            hideModal("#sfeCompletePartialBatchSelctionPrompt");
            let warningMessage = this.lang().COMPLETION_QTY_CANNOT_BE_HIGHER_THAN_REMAINING_QTY.replace("%1%", completionQty);
            this.warningMessage.set(warningMessage.replace("%2%", stepOrderQty - qtyMfg));
            if (!objectIsEmpty(groupManagementInfo)) {
                this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), true);
            } else {
                this.showWarningMessageOk(this.warningMessage());
            }
            this.resolveSingleStepCompletionPromise(false);
            rejectFunc();
        } else if (launchExternalType == 'N' &&
            (reqSfeWitness == 'M' || reqSfeWitness == 'P')) {
            let totalCompleteQty = qtyMfg + completionQty;
            let params: SFEWitnessTransRequestDTO = {
                "workOrder":     objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "operationCode": objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
                "stepOrder":     objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
                "stepOrderSub":  objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
                "quantity":      totalCompleteQty
            };
            this.shopFloorExecutionService.getOpWitnessedComplete(params).subscribe(data => {
                if (data.success) {
                    resolveFunc();
                } else if (reqSfeWitness == 'M') {
                    this.warningMessage.set(this.lang().NOT_WITNESSED_NONSERIAL_QTY_WARN);
                    if (!objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), false);
                        this.domain.fromGroupManagement = true;
                        this.domain.completeGroupRow = groupManagementInfo;
                    } else {
                        showModal("#notWitnessedQuantityWarn");
                    }
                    rejectFunc();
                } else if (reqSfeWitness == 'P') {
                    this.warningMessage.set(this.lang().NOT_WITNESSED_NONSERIAL_QTY_PREV);
                    if (!objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), true);
                    } else {
                        showModal("#notWitnessedQuantityPrev");
                    }
                    this.resolveSingleStepCompletionPromise(false);
                    rejectFunc();
                }
            });
        } else {
            resolveFunc();
        }
        return promise;
    }

    validateAlreadyCompletedAndReversedStep(serialNumberList: string[], completeAll?: boolean, groupManagementInfo?: OperationStepBatchDTO): void {
        this.validatePreReleaseMaterial(serialNumberList, completeAll, groupManagementInfo).then(() => {
            this.updateCompletionQuantities(serialNumberList, completeAll, groupManagementInfo);
        });
    }

    validatePreReleaseMaterial(serialNumberList: string[], completeAll?: boolean, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let allowProcessPreReleaseTcm = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.allowProcessPreReleaseTcm : groupManagementInfo.allowProcessPreReleaseTcm;
        let customDataCaptureSource = objectIsEmpty(groupManagementInfo) ? this.customDataCaptureView() : this.customDataCaptureInstView();
        if (allowProcessPreReleaseTcm == 'T') {
            return Promise.resolve();
        }

        let batches = [];
        if (completeAll && this.domain.batchList && this.domain.batchList.length > 0) {
            batches = lodash.cloneDeep(this.domain.batchList);
        } else if (!completeAll) {
            if (!objectIsEmpty(groupManagementInfo)) {
                let batch: SfeBatchRecords = {
                    "sfeBatchRecordsPk": groupManagementInfo.sfeBatchRecordsPk,
                    "revision":          groupManagementInfo.batchRevision,
                    "status":            groupManagementInfo.status,
                    "quantity":          groupManagementInfo.quantity,
                    "snsn":              groupManagementInfo.minStepSn,
                    "batchNumber":       groupManagementInfo.batchNumber
                };
                batches.push(batch);
            } else if (!objectIsEmpty( this.domain.currentSelectedBatch())) {
                batches.push( this.domain.currentSelectedBatch());
            }
        }
        for (let batchIndex in batches) {
            let batchRecord = batches[batchIndex];
            let timeControlledEvents = this.customElementsDataFromDb.filter(row => {
                let timeControlledDataCapture = customDataCaptureSource.filter(record => record.elementId === row.elementId && row.batchNumber == batchRecord.batchNumber);
                if (timeControlledDataCapture && timeControlledDataCapture.length > 0) {
                    return timeControlledDataCapture[0].elementType === 'timeControlled';
                } else {
                    return false;
                }
            });

            if (timeControlledEvents && timeControlledEvents.length > 0) {
                let allocatedMaterials = this.customElementMaterialAllocation.get(timeControlledEvents[0].elementId);
                if (allocatedMaterials && allocatedMaterials.length > 0) {
                    let failedPreReleaseMaterials = [];
                    allocatedMaterials.forEach(record => {
                        if (record.preReleaseState === 'T') {
                            failedPreReleaseMaterials.push(record);
                        }
                    });
                    if (failedPreReleaseMaterials.length > 0) {
                        let warningMessage = this.lang().OPERATION_CANNOT_BE_COMPLETED_WITH_PRERELEASE_MATERIAL_ALLOCATED;
                        let serialNumbers = "";
                        if (serialNumberList && serialNumberList.length > 0) {
                            serialNumberList.forEach(record => {
                                serialNumbers += record + ", ";
                            });
                            serialNumbers.slice(0, -2);
                        }
                        let replaceMessage = "";
                        failedPreReleaseMaterials.forEach(row => {
                            replaceMessage += '\n\nSerial Numbers: ' + serialNumbers + '\n' +
                                            'Inventory Item Number: ' + row.inventoryItemNumber + '\n' +
                                            'Part Number: ' + row.partNumber + '\n' +
                                            'Inventory Status: ' + row.inventoryStatus;
                        });
                        warningMessage = warningMessage.replace('%1%', replaceMessage);
                        if (!objectIsEmpty(groupManagementInfo)) {
                            this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, warningMessage, true);
                        } else {
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                        }
                        this.resolveSingleStepCompletionPromise(false);
                        return Promise.reject();
                    }
                }
            }
        }
        return Promise.resolve();
    }

    //completion call
    updateCompletionQuantities(serialNumberList?: string[], completeAll?: boolean, groupManagementInfo?: OperationStepBatchDTO): void {
        this.initiateTraceabilityValidateion(serialNumberList, groupManagementInfo, this.isStepAlreadyReversedFromComplete).then(() => {
            let workOrderOperationStep = this.prepareWorkOrderOperationStepParams(groupManagementInfo);
            this.initiateCheckForToolUsage(groupManagementInfo, this.isStepAlreadyReversedFromComplete).then(() => {
                this.checkForTimeLapseWarning(true, false, completeAll, groupManagementInfo).then(() =>{
                    this.validateCustomElementData(serialNumberList, this.completionQty(), completeAll, groupManagementInfo).then(() => {
                        this.operationComletionObject = {
                            'workOrderOperationStep': workOrderOperationStep,
                            'groupManagementInfo':    groupManagementInfo,
                            'serialNumberList':       serialNumberList,
                            'completeAll':            completeAll
                        };
                        this.validateToleranceLevelForDataSegment(null, groupManagementInfo, completeAll);
                    });
                }, () => {});
            }, () => {
                //fail
            });
        });
    }

    validateToleranceLevelForDataSegment(snTransHistSn: number, groupManagementInfo?: OperationStepBatchDTO, completeAll: boolean = false): void {
        let batches: SfeBatchRecords[] =  [];
        if (completeAll && this.domain.batchList && this.domain.batchList.length >  0) {
            batches = lodash.cloneDeep(this.domain.batchList);
        } else if (!completeAll) {
            if (!objectIsEmpty(groupManagementInfo)) {
                let batch: SfeBatchRecords = {
                    "sfeBatchRecordsPk": groupManagementInfo.sfeBatchRecordsPk,
                    "revision":          groupManagementInfo.batchRevision,
                    "status":            groupManagementInfo.status,
                    "quantity":          groupManagementInfo.quantity,
                    "snsn":              groupManagementInfo.minStepSn,
                    "batchNumber":       groupManagementInfo.batchNumber
                };
                batches.push(batch);
            } else if (!objectIsEmpty( this.domain.currentSelectedBatch())) {
                batches.push( this.domain.currentSelectedBatch());
            }
        }

        this.failedValidationList = [];
        let promiseList: Promise<void>[] = [];
        if (this.customDataCaptureView() && this.customDataCaptureView().length > 0) {
            for (let i = 0 ; i < this.customDataCaptureView().length; i++) {
                batches.forEach(batchRecord => {
                    let customElementDataFromDb = this.customElementsDataFromDb;
                    let customElement = this.customDataCaptureView()[i];
                    this.updateView(customElementDataFromDb, null, batchRecord, true, groupManagementInfo);
                    if ( this.enableCustomDataCapture()) {
                        this.validateTolerance(customElement, snTransHistSn, groupManagementInfo, batchRecord, customElementDataFromDb, promiseList);
                    }
                });
            }
        }
        if (this.customDataCaptureInstView() && this.customDataCaptureInstView().length > 0) {
            for (let i = 0 ; i < this.customDataCaptureInstView().length; i++) {
                batches.forEach(batchRecord => {
                    let customElementDataFromDb = this.customElementsDataFromDb;
                    let customElement = this.customDataCaptureInstView()[i];
                    this.updateInstView(customElementDataFromDb, null, batchRecord);
                    this.validateTolerance(customElement, snTransHistSn, groupManagementInfo, batchRecord, customElementDataFromDb, promiseList);
                });
            }
        }
        Promise.all(promiseList)
            .then(()=>{
                this.showNextDataSegmentWarning();
            });
    }

    showNextDataSegmentWarning(): void {
        if (this.failedValidationList.length == 0) {
            this.continueOperationCompletion();
        } else {
            this.elementToOverride = this.failedValidationList[0];
            this.failedValidationList.shift();
            if (this.elementToOverride.customElement.toleranceValidation === 'P') {
                let warningMessage = this.lang().PREVENT_ACCEPTABLE_TOLERANCE_MESSAGE;
                let replaceString = "for Data Segment " + this.elementToOverride.customElement.label + "(Batch No " + this.elementToOverride.batchRecord.batchNumber + ")";
                warningMessage = warningMessage.replace("(%1%)", replaceString);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                    showModal("#supervisorOverrideForDataSegment");
                });
            } else if (this.elementToOverride.customElement.toleranceValidation === 'M') {
                let warningMessage = this.lang().WARN_ACCEPTABLE_TOLERANCE_MESSAGE;
                let replaceString = "for Data Segment " + this.elementToOverride.customElement.label + "(Batch No " + this.elementToOverride.batchRecord.batchNumber + ")";
                warningMessage = warningMessage.replace("(%1%)", replaceString);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response === MESSAGE_DIALOG_BOX.YES) {
                            this.showNextDataSegmentWarning();
                        } else {
                            this.resolveSingleStepCompletionPromise(false);
                        }
                    });
            } else {
                this.showNextDataSegmentWarning();
            }
        }
    }

    submitAllSpcData(groupManagementInfo?: OperationStepBatchDTO): Promise<boolean> {
        return new Promise<boolean>((resolve, reject) => {
            this.getSpcSetup().then(success => {
                let spcDataEntries = this.customDataCaptureView().filter(element => element.elementType == 'spcDataEntry');
                //add spc data entries from instruction view
                spcDataEntries = spcDataEntries.concat(this.customDataCaptureInstView().filter(element => element.elementType == 'spcDataEntry'));
                if (success) {
                    for (let element of spcDataEntries) {
                        for (let row of element.spcDataEntryList) {
                            if (!row.variable && row.variable != 0) {
                                this.warningMessage.set(this.lang().SHOP_DATA_SPC_DATA_ENTRY_ROWS_NOT_POPULATED);
                                this.openWarningModel();
                                this.resolveSingleStepCompletionPromise(false);
                                reject(this.warningMessage());
                                return;
                            }
                        }
                    }
                    let promises = [];
                    for (let element of spcDataEntries) {
                        element.spcDataEntryCanEdit = false;
                        promises.push(this.submitSpcData(element));
                    }
                    Promise.all(promises).then(() => {
                        resolve(true);
                    }).catch(() => this.resolveSingleStepCompletionPromise(false));
                } else if (spcDataEntries && spcDataEntries.length > 0) {
                    this.warningMessage.set(this.getVariMessage("NO_SPC_SETUP_AVAILABLE"));
                    if (!objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), true);
                    } else {
                        this.openWarningModel();
                    }
                    this.resolveSingleStepCompletionPromise(false);
                    reject(this.warningMessage());
                } else {
                    resolve(true);
                }
            }).catch((err) => {
                this.resolveSingleStepCompletionPromise(false);
                reject(err);
            });
        });
    }

    submitSpcData(element: SfeTipQaUiElement): Promise<boolean> {
        return new Promise((resolve, reject) => {
            this.getSpcSetup().then(success => {
                if (success) {
                    this.initializeSpcSession().then(sessionSn => {
                        this.actuallySubmitSpcData(element.spcCritSn, sessionSn, element.spcDataEntryList.map(item => item.variable)).then(() => {
                            resolve(true);
                        });
                    }).catch((err) => {
                        reject(err);
                    });
                }
            }).catch((err) => {
                reject(err);
            });
        });
    }

    actuallySubmitSpcData(critSn: number, sessionSn: number, measures: number[]): Promise<void> {
        return new Promise((resolve, reject) => {
            let params: SpcNumResultsRegisterRequestDTO = {
                "sessionSn":    sessionSn,
                "critSn":       critSn,
                "measures":     measures,
                "businessUnit": this.userData.businessUnit,
            };
            firstValueFrom(this.shopFloorExecutionService.registerSpcNumResults(params)).then(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    let resolvedOrRejected = false;
                    for (let result of data.results) {
                        if (result.wecoResult) {
                            let rulesViolated = [];
                            if (result.wecoResult.xbar1OutsideZoneA === 'T' || result.wecoResult.range1OutsideZoneA === 'T') {
                                rulesViolated.push(this.lang().A_SINGLE_POINT_FALLS_OUTSIDE_THE_3_SIGMA_LIMIT);
                            }
                            if (result.wecoResult.xbar2Of3SuccInZoneA === 'T' || result.wecoResult.range2Of3SuccInZoneA === 'T') {
                                rulesViolated.push(this.lang().SUCCESSIVE_POINTS_FALL_IN_ZONE_A_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                            }
                            if (result.wecoResult.xbar4Of5SuccInZoneB === 'T' || result.wecoResult.range4Of5SuccInZoneB === 'T') {
                                rulesViolated.push(this.lang().SUCCESSIVE_POINTS_FALL_IN_ZONE_B_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                            }
                            if (result.wecoResult.xbar8SuccInZoneC === 'T' || result.wecoResult.range8SuccInZoneC === 'T') {
                                rulesViolated.push(this.lang().SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                            }
                            if (result.wecoResult.xbar9SuccInZoneC === 'T' || result.wecoResult.range9SuccInZoneC === 'T') {
                                rulesViolated.push(this.lang().NINE_SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                            }
                            if (result.wecoResult.xbar6ConsTrend === 'T' || result.wecoResult.range6ConsTrend === 'T') {
                                rulesViolated.push(this.lang().SIX_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                            }
                            if (result.wecoResult.xbar14ConsAlt === 'T' || result.wecoResult.range14ConsAlt === 'T') {
                                rulesViolated.push(this.lang().FOURTEEN_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                            }
                            if (result.wecoResult.xbar8ConsNotInZoneC === 'T' || result.wecoResult.range8ConsNotInZoneC === 'T') {
                                rulesViolated.push(this.lang().MORE_CONSECUTIVE_POINTS_OCCURRING_ON_EITHER_SIDE_OF_THE_CENTER_LINE_AND_DO_NOT_ENTER_ZONE_C);
                            }
                            if (result.wecoResult.xbar15ConsInZoneC === 'T' || result.wecoResult.range15ConsInZoneC === 'T') {
                                rulesViolated.push(this.lang().MORE_CONSECUTIVE_POINTS_OCCURRING_IN_THE_ZONE_C);
                            }
                            let rulesViolatedMessage;
                            if (rulesViolated.length > 0) {
                                let rulesViolatedText = rulesViolated.join(', ');
                                if (this.spcSetup.sendShopViolationEmail === 'T' && this.spcSetup.shopEmailRecipient) {
                                    let params_: LoginIdQueryRequestDTO = {
                                        "loginid":      this.spcSetup.shopEmailRecipient
                                    };
                                    this.shopFloorExecutionService.getLoginIdQueryResult(params_).subscribe(data_ => {
                                        if (data_.message) {
                                            resolvedOrRejected = true;
                                            reject(data_.message);
                                            return;
                                        } else {
                                            if (data_.loginIdList && data_.loginIdList.length > 0) {
                                                let item = data_.loginIdList.find(item => item.businessUnit == this.userData.businessUnit);
                                                let name = '';
                                                if (item) {
                                                    if (item.firstname) {
                                                        if (item.lastname) {
                                                            name = `${item.firstname} ${item.lastname}`;
                                                        } else {
                                                            name = item.firstname;
                                                        }
                                                    } else if (item.lastname) {
                                                        name = item.lastname;
                                                    }
                                                }
                                                if (name) {
                                                    rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION_WITH_USER_AND_NAME
                                                        .replace('%1%', rulesViolatedText)
                                                        .replace('%2%', this.spcSetup.shopEmailRecipient)
                                                        .replace('%3%', name);
                                                } else {
                                                    rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.shopEmailRecipient);
                                                }
                                            } else {
                                                rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.shopEmailRecipient);
                                            }
                                            this.messageDialogBoxService.show(rulesViolatedMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                                                resolvedOrRejected = true;
                                                resolve();
                                            });
                                        }
                                    });
                                } else {
                                    rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION.replace('%1%', rulesViolatedText);
                                    this.messageDialogBoxService.show(rulesViolatedMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                                        resolvedOrRejected = true;
                                        resolve();
                                    });
                                }
                            } else {
                                resolvedOrRejected = true;
                                resolve();
                            }
                        }
                    }
                    if (!resolvedOrRejected) {
                        resolve();
                    }
                }
            }).catch(err => reject(err));
        });
    }

    initializeSpcSession(): Promise<number> {
        return new Promise((resolve, reject) => {
            let params: SpcSessionUpdateRequestDTO = {
                "spcSession": {
                    "workOrder":     this.domain.selectedWorkOrderData.workOrder,
                    "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                    "partNumber":    this.domain.selectedWorkOrderData.partNumber,
                    "machine":       'FROSFE',
                    "businessUnit":  this.userData.businessUnit,
                    "modLinkFrom":   'SFE',
                    "workCenter":    this.domain.selectedWorkOrderData.workCenter,
                },
                "businessUnit": this.userData.businessUnit,
                "isNew":        true
            };
            this.shopFloorExecutionService.saveOrUpdateSpcSession(params).subscribe(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    resolve(data.spcSession.sessionSn);
                }
            });
        });
    }

    openWarningModel() {
        this.showWarningMessageOk(this.warningMessage());
    }

    continueOperationCompletion(): void {
        let workOrderOperationStep = this.operationComletionObject.workOrderOperationStep;
        let groupManagementInfo = this.operationComletionObject.groupManagementInfo;
        let completeAll = this.operationComletionObject.completeAll;
        let serialNumberList = this.operationComletionObject.serialNumberList;
        this.failedMatAllocs = null;
        if (workOrderOperationStep.operationStatus === 'C') {
            this.submitAllSpcData().then(() => {
                let gridData: ShopFloorWorkOrderStep[] = objectIsEmpty(groupManagementInfo) ? this.domain.originalOperationGridData() : groupManagementInfo.allOpStepsForWo;
                if (this.domain.workOrderSerializable() && this.isLastStep(workOrderOperationStep, gridData) && !this.isStepAlreadyReversedFromComplete) {
                    this.materialAllocationCureValidation(workOrderOperationStep, serialNumberList).then(() => {
                        if (this.failedMatAllocs != null && this.failedMatAllocs.length > 0) {
                            let warningMessage = this.getVariMessage("ONE_OR_MAT_ALLOC_HAS_NOT_BEEN_CURED");
                            if (groupManagementInfo && !objectIsEmpty(groupManagementInfo)) {
                                this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, warningMessage, false);
                            } else {
                                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
                                    if (response == MESSAGE_DIALOG_BOX.OK) {
                                        this.actuallyUpdateCompletionQuantities(workOrderOperationStep, serialNumberList, completeAll, groupManagementInfo);
                                    } else {
                                        this.resolveSingleStepCompletionPromise(false);
                                    }
                                });
                            }
                        } else {
                            this.actuallyUpdateCompletionQuantities(workOrderOperationStep, serialNumberList, completeAll, groupManagementInfo);
                        }
                    });
                } else {
                    this.actuallyUpdateCompletionQuantities(workOrderOperationStep, serialNumberList, completeAll, groupManagementInfo);
                }
            });
        } else {
            this.actuallyUpdateCompletionQuantities(workOrderOperationStep, serialNumberList, completeAll, groupManagementInfo);
        }
    }

    getNextWoOperationRecord(groupManagementInfo: OperationStepBatchDTO, completeAllOrCloseWo: boolean): WorkOrderOperationsResponseDTO {
        let gridData;
        let operationCode, stepOrder, stepOrderSub;
        if (!objectIsEmpty(groupManagementInfo)) {
            gridData = groupManagementInfo.allOpStepsForWo;
            operationCode = groupManagementInfo.operationCode;
            stepOrder = groupManagementInfo.stepOrder;
            stepOrderSub = groupManagementInfo.stepOrderSub;
        } else {
            gridData = this.domain.originalOperationGridData();
            operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
            stepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            stepOrderSub = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
        }
        if (gridData) {
            for (let i = 0; i < gridData.length; i++) {
                if ((operationCode != gridData[i].operationCode || stepOrder != gridData[i].stepOrder
                    || stepOrderSub != gridData[i].stepOrderSub || !completeAllOrCloseWo) &&
                    ((gridData[i].operationStatus == "S" || gridData[i].operationStatus == "W") && gridData[i].launchExternalType != "P")) {
                    return gridData[i]
                }
            }
        }
        return {};
    }

    actuallyUpdateCompletionQuantities(workOrderOperationStep: UpdateWorkOrderOperationStepsRequestDTO, serialNumberList: string[],
                completeAll: boolean, groupManagementInfo?: OperationStepBatchDTO) {
        let currentOperationStep;
        let batchNumber = null;
        let groupNumber = null;
        if (!objectIsEmpty(groupManagementInfo)) {
            currentOperationStep = groupManagementInfo.allOpStepsForWo.find(record => record.operationCode == groupManagementInfo.operationCode && record.stepOrder == groupManagementInfo.stepOrder && record.stepOrderSub == groupManagementInfo.stepOrderSub);
            batchNumber = groupManagementInfo.batchNumber;
            groupNumber = groupManagementInfo.groupNumber;
        } else {
            currentOperationStep = this.domain.currentOperationInfo.woOperationStepRecord;
            batchNumber = !completeAll ? (!objectIsEmpty( this.domain.currentSelectedBatch()) && !isNullOrEmpty (this.domain.currentSelectedBatch().batchNumber)) ? this.domain.currentSelectedBatch().batchNumber : null : null;
        }
        let params: WoOperationStepCompletionQtyUpdateRequestDTO = {
            "workOrderOperationStep": workOrderOperationStep,
            "currentWoOperationStep": currentOperationStep,
            "nextWoOperationStep":    this.getNextWoOperationRecord(groupManagementInfo, completeAll),
            "serializedWorkOrder":    (serialNumberList && serialNumberList.length > 0) ? true : false,
            "serialNumbers":          serialNumberList ? serialNumberList : [],
            "customElementsData":     this.customElementsDataFromDb,
            "auditTrailRevision":     objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.auditTrailRevision : groupManagementInfo.auditTrailRevision,
            "planNumber":             objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.planNumber : groupManagementInfo.planNumber,
            "planRevision":           objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.planRevision : groupManagementInfo.planRevision,
            "batchNumber":            batchNumber,
            "allocationToCure":       this.failedMatAllocs,
            "groupNumber":            groupNumber,
            "completionQty":          !isNullOrEmptyZeroAsNotNull(this.completionQty()) ? this.completionQty() : 0,
            "scrapQty":               this.domain.scrapQty
        };
        this.shopFloorExecutionService.updateCompletionQuantities(params).subscribe(data => {
            this.clearTemporaryFlagsUsedForOpCompletion();
            if (data.message == "NOT_SAVED") {
                this.showWarningMessageOk(data.message);
                //reload operation list if warning exists
                this.resolveSingleStepCompletionPromise(false);
                this.loadWoOperationsList(this.domain.selectedWorkOrderData, false, false, true);
            } else if (data.message) {
                this.showWarningMessageOk(data.message);
                //reload operation list if warning exists
                this.resolveSingleStepCompletionPromise(false);
                this.loadWoOperationsList(this.domain.selectedWorkOrderData, false, false, true);
            } else {
                if (data.isWorkOrderComplete == true) {
                    let msg;
                    if (!objectIsEmpty(groupManagementInfo)) {
                        msg = this.getVariMessage("ALL_OPERATIONS_ARE_NOW_COMPLETE_FOR_WORK_ORDER_DO_YOU_WANT_TO_UPDATE_THE_WORK_ORDER_STATUS_TO_COMPLETE");
                        msg = msg.replace("%1%", groupManagementInfo.workOrder);
                    } else {
                        msg = this.getVariMessage("ALL_OPERATIONS_ARE_NOW_COMPLETE_DO_YOU_WANT_TO_UPDATE_THE_WORK_ORDER_STATUS_TO_COMPLETE");
                    }
                    this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.YESNO)
                        .then( response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                let woParams: WorkOrderCompleteRequest = {
                                    "orderNum":     objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
                                    "businessUnit": objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.businessUnit : groupManagementInfo.businessUnit
                                };
                                this.shopFloorExecutionService.woCloseValidation(woParams).subscribe(result => {
                                    let data = result;
                                    if (data.canClose == "Y") {
                                        this.workOrderCompleteFunction(params, groupManagementInfo);
                                    } else {
                                        let resultCombined = data.results.join('\n');
                                        this.messageDialogBoxService.show(resultCombined, MESSAGE_DIALOG_BOX.OK).then( () => {
                                            // nothing to do
                                        });
                                    }
                                });
                            }
                        });
                } else {
                    this.setWorkOrderToWIPIfStatusIsREL(groupManagementInfo);
                }
                if (!objectIsEmpty(groupManagementInfo)) {
                    this.getUserPreference().then(() => {
                        if (this.domain.ClockOffCompletingSFEOP) {
                            this.getClockState(null, groupManagementInfo).then(() => {
                                if (this.domain.parentScope.clockOnActive && data.isStepComplete == true) {
                                    this.domain.offClockOffWarn = true;
                                    this.clockOff(!objectIsEmpty(groupManagementInfo), groupManagementInfo).then(() => {
                                        this.domain.offClockOffWarn = false;
                                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.COMPLETED);
                                    });
                                } else {
                                    this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.COMPLETED);
                                }
                            });
                        } else {
                            this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.COMPLETED);
                        }
                    });
                    return;
                }
                let woCloseVerificationMsgPromise: Promise<string> = Promise.resolve(MESSAGE_DIALOG_BOX.OK);
                if (data && !isNullOrEmpty(data.woCloseVerificationMsg)) {
                    woCloseVerificationMsgPromise = this.messageDialogBoxService.show(data.woCloseVerificationMsg, MESSAGE_DIALOG_BOX.OK);
                }
                if (!objectIsEmpty( this.domain.currentSelectedBatch())) {
                    this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
                }
                woCloseVerificationMsgPromise.then(modalCloseAction => {
                    this.getUserPreference().then(() => {
                        if (this.domain.ClockOffCompletingSFEOP) {
                            this.getClockState(null, null, true).then(() => {
                                if (this.domain.parentScope.clockOnActive && data.isStepComplete == true) {
                                    // if (this.userData.businessUnitObj.allowMultiTime != "T" && this.userData.businessUnitObj.allowClockMultipleOp != 'T') {
                                    this.domain.offClockOffWarn = true;
                                    this.clockOff(!objectIsEmpty(groupManagementInfo)).then(() => {
                                        this.domain.offClockOffWarn = false;
                                        this.completionQuantitiesUpdated(groupManagementInfo);
                                    });
                                } else {
                                    this.completionQuantitiesUpdated(groupManagementInfo);
                                }
                            });
                        } else {
                            this.completionQuantitiesUpdated(groupManagementInfo);
                        }
                    });
                });
            }
        });
    }

    workOrderCompleteFunction(params: WoOperationStepCompletionQtyUpdateRequestDTO, groupManagementInfo?: OperationStepBatchDTO): void {
        this.shopFloorExecutionService.completeWorkOrderAfterCompeteAllWoSteps(params).subscribe(data => {
            if (data.message) {
                this.warningMessage.set(this.getVariMessage(data.message));
                showModal('#notWitnessedSnPrev');
            } else {
                if (objectIsEmpty(groupManagementInfo)) {
                    this.domain.selectedWorkOrderData.workOrderStatus = 'CMP';
                    this.domain.sfeViewOnly.set(this.hasViewOnlyAccess());
                }
            }
        });
    }

    setWorkOrderToWIPIfStatusIsREL(groupManagementInfo?: any): void {
        let workOrderData = objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData : groupManagementInfo;
        let wipParams: GetWorkOrderOperationStepsForMassUpdateRequestDTO = {
            "workOrder":    workOrderData.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.changeWorkOrderStatusToWIPIfRel(wipParams)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (workOrderData.workOrderStatus == 'REL') {
                        workOrderData.workOrderStatus = 'WIP';
                    }
                }
            });
    }

    checkForGroupCompletionDeferResolve(groupManagementInfo: OperationStepBatchDTO, status: GROUP_MANAGEMENT_VALIDATION, warningMsg?: string, prevent: boolean = false,
            skipFurtherCompletion: boolean = false) {
        if (!objectIsEmpty(groupManagementInfo)) {
            let statusObj = this.domain.groupManagementCompletionStatusAndMsg.find(record => record.sfeWorkOrderGroupsPk == groupManagementInfo.sfeWorkOrderGroupsPk);
            statusObj.status = status;
            if (status == GROUP_MANAGEMENT_VALIDATION.COMPLETED) {
                groupManagementInfo.groupStatus = 'C';
            }
            if (warningMsg) {
                if (prevent) {
                    this.domain.preventCompletionInGroup = true;
                    statusObj.failureMsg = statusObj.failureMsg + warningMsg;
                } else {
                    statusObj.warningMsg = statusObj.warningMsg + warningMsg;
                }
            }
            let allDone = true;

            if (!skipFurtherCompletion) {
                for (let i = 0; i < this.domain.groupManagementCompletionStatusAndMsg.length; i++) {
                    if (this.domain.groupManagementCompletionStatusAndMsg[i].status == GROUP_MANAGEMENT_VALIDATION.NOT_STARTED) {
                        allDone = false;
                        break;
                    }
                }
            }

            if (allDone) {
                let groupCompleteValidationResolveObj: GroupManagementCompletionStatus = {};
                if (status == GROUP_MANAGEMENT_VALIDATION.DATA_SEGMENT_VALIDATION_FAILED) {
                    groupCompleteValidationResolveObj.skipWorkOrderSpecificInfoFromFailMsg = true;
                }
                this.domain.groupManagementCompleteBatchDeferred(groupCompleteValidationResolveObj);
            } else {
                let idx = groupManagementInfo.woGridIdx;
                for (let i = idx + 1; i < this.domain.groupManagementWoGridData.length; i++) {
                    let groupManagementWoGridRow = this.domain.groupManagementWoGridData[i];
                    groupManagementWoGridRow.woGridIdx = i;
                    if (groupManagementWoGridRow.groupStatus == "O" && groupManagementWoGridRow.operationStatus != "C") {
                        this.completions(false, true, groupManagementWoGridRow);
                        break;
                    }
                }
            }
        }
    }

    getUserPreference(): Promise<void> {
        let params = {
            "loginId": this.userData.loginId,
        };
        return firstValueFrom(this.shopFloorExecutionService.getUserPref( params )).then( result =>{
            if ( result.ldata ) {
                let userPrefdata = JSON.parse(result.ldata);
                this.domain.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.domain.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.domain.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
                this.domain.ClockOffCompletingSFEOP = userPrefdata.ClockOffCompletingSFEOP;
            } else {
                this.domain.enableDefaultOperationCodeForNewTC = false;
                this.domain.defaultOperationCode = '';
                this.domain.promptWhenSNAssignTCCreateIsInited = false;
                this.domain.ClockOffCompletingSFEOP = false;
            }
        } );
    }

    clockOff(fromGroupManagement: boolean = false, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        return this.domain.tipSfeClockComponent
                   .runClockOff(this.userData.loginId, this.domain, this.userData, fromGroupManagement, groupManagementInfo)
                   .then(result => {
                        if (result.clockedOff) {
                            if (result.userId == this.userData.loginId) {
                                this.getClockState();
                            } else {
                                this.getClockState(result.userId);
                            }
                        }
                    });
    }

    getClockState(alternateId?: string, specificStepData?: any, useSelectedOpStep?: boolean): Promise<void> {
        if (alternateId) {
            let params: SFEClockRequestDTO = {
                "loginId":      alternateId,
                "businessUnit": this.userData.businessUnit
            };
            this.domain.clockStatePromise = firstValueFrom(this.shopFloorExecutionService.getSfeClockState(params)).then(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    this.domain.parentScope.witnessClockState = data.clock;
                }
            });
        } else {
            let params: SFEClockRequestDTO =  {};
            if (!objectIsEmpty(specificStepData)) {
                params.loginId = this.userData.loginId;
                params.businessUnit = this.userData.businessUnit;
                params.workOrder = specificStepData.workOrder;
                params.operationCode = specificStepData.operationCode;
                params.stepOrder = specificStepData.stepOrder ? specificStepData.stepOrder : 0;
                params.stepOrderSub = specificStepData.stepOrderSub ? specificStepData.stepOrderSub : 0;
            } else if (useSelectedOpStep && !objectIsEmpty(this.domain.currentOperationInfo.woOperationStepRecord)) {
                params.loginId = this.userData.loginId;
                params.businessUnit = this.domain.currentOperationInfo.woOperationStepRecord.businessUnit;
                params.workOrder = this.domain.currentOperationInfo.woOperationStepRecord.workOrder;
                params.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
                params.stepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
                params.stepOrderSub = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
            }
            this.domain.clockStatePromise = this.actuallyGetSfeClockState(params);
        }
        return this.domain.clockStatePromise;
    }

    actuallyGetSfeClockState(params: SFEClockRequestDTO): Promise<void> {
        return firstValueFrom(this.shopFloorExecutionService.getSfeClockState(params)).then(data => {
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else {
                let sfeClockState = data.clock;
                if (sfeClockState && sfeClockState.transactType == 'O') {
                    this.domain.assignedSerialNumbers = [];
                    this.domain.parentScope.clockOnActive = false;
                }
                if (sfeClockState && sfeClockState.transactType == 'I') {
                    this.domain.parentScope.clockOnActive = true;
                }
            }
        });
    }

    clearTemporaryFlagsUsedForOpCompletion(): void {
        this.isStepAlreadyReversedFromComplete = false;
        this.domain.serialNumbersInfoFetchedForCompletion = false;
        this.domain.completionMemoTextFetchPromises = new Map();
        this.domain.clockOnValidationPerformedForThisOpStep = false;
        this.domain.clockOnValidationResponseForOpCompletion = null;
    }

    completionQuantitiesUpdated(groupManagementInfo: OperationStepBatchDTO): void {
        if (this.domain.completingMultipleSteps) {
            this.resolveSingleStepCompletionPromise(true);
        } else {
            this.loadWoOperationsList(this.domain.selectedWorkOrderData, false, false, true).then(() =>  this.advanceOperation(groupManagementInfo));
        }
    }

    advanceOperation(groupManagementInfo?: OperationStepBatchDTO): void {
        let nextIdx: number;
        let nextOp: ShopFloorWorkOrderStep;
        if (!objectIsEmpty(groupManagementInfo) && groupManagementInfo.allOpStepsForWo && groupManagementInfo.allOpStepsForWo.length > 0) {
            let currentOpIdx = groupManagementInfo.allOpStepsForWo.findIndex(record => record.operationCode == groupManagementInfo.operationCode && record.stepOrder == groupManagementInfo.stepOrder && record.stepOrderSub == groupManagementInfo.stepOrderSub);
            nextIdx = 1 + currentOpIdx;
            nextOp = groupManagementInfo.allOpStepsForWo[nextIdx];
            while (nextOp && nextOp.launchExternalType == 'P') {
                nextIdx++;
                nextOp = groupManagementInfo.allOpStepsForWo[nextIdx];
            }
        } else {
            nextIdx = 1 + this.domain.opGridResults.findIndex(record => this.domain.currentOperationInfo.woOperationStepRecord && record.stepSn == this.domain.currentOperationInfo.woOperationStepRecord.stepSn);
            nextOp = this.domain.opGridResults[nextIdx];
            while (nextOp && nextOp.launchExternalType == 'P') {
                nextIdx++;
                nextOp = this.domain.opGridResults[nextIdx];
            }
        }
        //When no other step is remaining, select the last row
        this.domain.opResIndex = nextIdx >= this.domain.opGridResults.length ? this.domain.opGridResults.length - 1 : nextIdx;
        nextOp = this.domain.opGridResults[this.domain.opResIndex];
        this.setCurrentOperation(nextOp);
        this.changeSelectedOpRow(nextOp);
    }

    changeSelectedOpRow(selectedRow: ShopFloorWorkOrderStep): void {
        if ( this.domain.originalOperationGridData()) {
            let dataGrid = this.domain.sfeOperationQuickDataGrid.getGridInstance();
            if (dataGrid) {
                var keys = dataGrid.getSelectedRowKeys();
                //Select only if currently not selected
                if ( keys && keys[0] && selectedRow.stepSn == keys[0]) {
                    //Do nothing
                } else {
                    dataGrid.selectRows([selectedRow.stepSn], false);
                }
            }
        }
    }

    getOperationNotesData(groupManagementInfo?: OperationStepBatchDTO): void {
        let operationStepObj = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo : this.domain.currentOperationInfo.woOperationStepRecord;
        if (operationStepObj) {
            // Replace the reference so the signal-input on <tip-attachment-bar> picks up the new attachmentGrp.
            this.domain.operationAttachSettings = {
                ...this.domain.operationAttachSettings,
                attachmentGrp: operationStepObj.stepOrderAttachmentGrp
            };
            this.domain.savedAttachmentGroupForCurrentOpStep = this.domain.operationAttachSettings.attachmentGrp;
            let request = {
                "stepSn":       operationStepObj.stepSn,
                "businessUnit": this.domain.currentOperationInfo.woOperationStepRecord.businessUnit
            };

            this.shopFloorExecutionService.getOperationNotes(request)
                .subscribe(data => {
                    if (data.message && data.messageType == 'ERROR') {
                        this.showWarningMessageOk(data.message);
                    } else {
                        this.domain.operationNotes = data;
                        this.domain.setSfeOperationNotesData(data);
                        if (data.attachmentGrp !== undefined) {
                            this.domain.operationAttachSettings = {
                                ...this.domain.operationAttachSettings,
                                attachmentGrp: data.attachmentGrp
                            };
                            this.domain.savedAttachmentGroupForCurrentOpStep = data.attachmentGrp;
                        }
                        this.refreshDataSource.update(n => n + 1);
                        this.isOperationNotesEdited.set(false);
                        this.addRedBorderToShopDataButton();
                    }
                });
        }
    }

    // 4619
    getWorkOrderSerialNumbers(groupManagementInfo?: OperationStepBatchDTO, skipGetBatch: boolean = false): Promise<void> {
        this.domain.workOrderSerializable.set(false);
        let params: GetGSerialAssignRecordsRequestDTO = {
            "workOrder":    !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
            "operation":    !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord?.operationCode,
            "stepOrder":    !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder : this.domain.currentOperationInfo.woOperationStepRecord?.stepOrder,
            "subStepOrder": !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrderSub : this.domain.currentOperationInfo.woOperationStepRecord?.stepOrderSub,
            "controlMfg":   !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opControlManufacturing : this.domain.currentOperationInfo.woOperationStepRecord?.opControlManufacturing
        };

        return firstValueFrom(this.shopFloorExecutionService.getGSerialAssignRecords(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.setWorkOrderSerialRelatedFields(data.serializedWorkOrder, data.gSerialAssignList, data.gSerialUnassigned,
                    groupManagementInfo);
                if (!skipGetBatch && !this.domain.isNewBatch) {
                    return this.getBatchInfo(groupManagementInfo);
                }
            }
        });
    }

    setWorkOrderSerialRelatedFields(serializedWorkOrder: boolean, serialAssignList: GSerialAssign[], serialsUnassigned: string[], groupManagementInfo?: OperationStepBatchDTO) {
        this.domain.workOrderSerializable.set(serializedWorkOrder);
        //Moved scraptStatusSerial manipulation from completions method without changing the code
        this.domain.scrapQty = 0;
        this.hasDestroyedSerial.set(false);
        if ( this.domain.workOrderSerializable()) {
            this.domain.workOrderSerialNumbers = serialAssignList;
            this.domain.notCompletedSerials = serialsUnassigned;
            let orderQty = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrderQty : this.domain.currentOperationInfo.woOperationStepRecord.stepQty;
            this.domain.selectedWoHasLessSerialThanOrderQty = this.domain.workOrderSerialNumbers
                && this.domain.workOrderSerialNumbers.length < orderQty;
            this.updateAlreadySetWorkOrderData(this.domain.selectedWoHasLessSerialThanOrderQty, groupManagementInfo);

            this.domain.scrapStatusBySerial = new Map();
            for (let key in serialAssignList) {
                this.domain.scrapStatusBySerial.set(serialAssignList[key].serialnum, serialAssignList[key].isScrapped);
            }
            for (let value of this.domain.scrapStatusBySerial.values()) {
                this.hasDestroyedSerial.set(this.hasDestroyedSerial() ? this.hasDestroyedSerial() : value);
            }
            for (let value of this.domain.scrapStatusBySerial.values()) {
                if (value) {
                    this.domain.scrapQty++;
                }
            }
        }
    }

    updateAlreadySetWorkOrderData(selectedWoHasLessSerialThanOrderQty: boolean, groupManagementInfo?: OperationStepBatchDTO): void {
        if (!groupManagementInfo) {
            let alreadySetWorkOrderData = this.angularDataService.getSelectedWorkOrderData();
            alreadySetWorkOrderData.selectedWoHasLessSerialThanOrderQty = selectedWoHasLessSerialThanOrderQty;
            this.angularDataService.setPreventionMessageForLessSerialCallback((...args: any[]) => this.domain.getPreventionMessageForLessSerialOnAWorkOrder(...args));
            this.angularDataService.setSelectedWorkOrderData(alreadySetWorkOrderData);
        }
    }

    updateSfeClockStateForCurrentSelectedOperationStep(currentSelectedRow: ShopFloorWorkOrderStep): void {
        if (currentSelectedRow) {
            let params: SFEClockRequestDTO =  {};
            params.loginId = this.userData.loginId;
            params.businessUnit = this.userData.businessUnit;
            params.workOrder = currentSelectedRow.workOrder;
            params.operationCode = currentSelectedRow.operationCode;
            params.stepOrder = currentSelectedRow.stepOrder ? currentSelectedRow.stepOrder : 0;
            params.stepOrderSub = currentSelectedRow.stepOrderSub ? currentSelectedRow.stepOrderSub : 0;

            this.shopFloorExecutionService.getSfeClockState(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                    this.domain.sfeClockState = null;
                } else {
                    this.domain.sfeClockState = data.clock;
                }
            });
        }
    }

    async setCurrentOperation(selectedRow: ShopFloorWorkOrderStep): Promise<boolean> {
        this.domain.currentMinStepSn = null;
        let changedRecord = false;
        if (this.domain.currentOperationInfo.woOperationStepRecord) {
            if (this.domain.currentOperationInfo.woOperationStepRecord.gworkOrderOperStepsPk != selectedRow.gworkOrderOperStepsPk) {
                changedRecord = true;
            }
        } else {
            changedRecord = true;
        }
        this.updateSfeClockStateForCurrentSelectedOperationStep(selectedRow);
        this.domain.currentOperationInfo = {};
        this.domain.currentOperationInfo.isOperationEditable = false;
        this.domain.currentOperationInfo.isOperationReadOnly = false;
        this.domain.currentOperationInfo.isOperationNotesReadOnly = false;
        this.domain.currentOperationInfo.isActionItemsReadOnly = false;
        this.domain.currentOperationInfo.hasBeenOverridden = false;
        this.domain.currentOperationInfo.operation = {};
        this.domain.currentOperationInfo.woOperationStepRecord = selectedRow;
        if (!this.domain.completingMultipleSteps) {
            this.getWorkOrderSerialNumbers(null, true);
            if (!this.domain.fromSfeInstruction) {
                this.getOperationNotesData();
            }
        }
        this.domain.eligibleForPerformingReverse = false;
        this.domain.setSfeInstructionData(null);
        this.domain.opChngEventBroadcastedFromOpSelChange = false;

        this.initiatePlanRevisionChangeWarning(this.domain.selectedWorkOrderData, this.domain.currentOperationInfo.woOperationStepRecord);

        let dataGrid = this.domain.sfeOperationQuickDataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentOperationInfo.woOperationStepRecord.stepSn], false);

        if (this.domain.fromSfeInstruction) {
            this.dispatchOperationChangedEventIfNeeded();
        }
        this.angularDataService.setCurrentOperationInfo(this.domain.currentOperationInfo);

        return this.performValidationForSelectedRow(selectedRow).then(hasSkill => {
            if (changedRecord) {
                let currentName = this.tipSharedService.stateInfoService.getCurrentState();
                if (!currentName.includes('sfelist') &&
                    !currentName.includes('sfeoperations') &&
                    !currentName.includes('sfeinstructions') &&
                    !currentName.includes('sfetraceableconfiguration') &&
                    !currentName.includes('sfeorderstatus') &&
                    !currentName.includes('sfetransactions')) {
                    //38416: As per JMW take user to instruction screen
                   this.navigate(['/app/shopfloorexecution/sfeinstructions'], {});
                }
            }
            return hasSkill;
        });
    }

    initiatePlanRevisionChangeWarning(workOrderObj: ShopFloorWorkOrderItem, stepObj: ShopFloorWorkOrderStep): void {
        if (!this.domain.isRevisionChangeWarningInitializationInProgress()) {
            const workOrder = workOrderObj.workOrder;
            const stepOrder = stepObj.stepOrder;
            const stepOrderSub = stepObj.stepOrderSub;
            const operationCode = stepObj.operationCode;
            if (workOrderObj.planRevision > 1 && stepObj) {
                if (!this.domain.didAcknowledgeRevisionChangeWarning(workOrder, stepOrder, stepOrderSub, operationCode)) {
                    this.domain.setRevisionChangeWarningInitializationInProgress(true);
                    this.checkEligibilityToShowRevisionChangeWarning(workOrderObj, stepObj)
                        .then(data => {
                            if (data) {
                                this.showRevisionChangeWarning(workOrderObj, stepObj);
                            } else {
                                this.domain.acknowledgedRevisionChangeWarning(workOrder, stepOrder, stepOrderSub, operationCode);
                            }
                            this.domain.setRevisionChangeWarningInitializationInProgress(false);
                        });
                }
            }
        }
    }

    showRevisionChangeWarning(workOrderObj: ShopFloorWorkOrderItem, stepObj: ShopFloorWorkOrderStep): void {
        const workOrder = workOrderObj.workOrder;
        const stepOrder = stepObj.stepOrder;
        const stepOrderSub = stepObj.stepOrderSub;
        const operationCode = stepObj.operationCode;
        if (this.messageDialogBoxService) {
            this.messageDialogBoxService
                .show(this.getVariMessage("SFE_WORK_ORDER_PLAN_REVISION_CHANGED_WARNING"), MESSAGE_DIALOG_BOX.OKCANCEL)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.OK) {
                        this.saveRevisionWarningAcknowledgment(workOrderObj, stepObj).then(response => {
                            if (response) {
                                this.domain.acknowledgedRevisionChangeWarning(workOrder, stepOrder, stepOrderSub, operationCode);
                            }
                        });
                    } else {
                        this.makeCurrentStepReadOnlyForRevisionChangeWarning();
                    }
                });
        }
    }

    saveRevisionWarningAcknowledgment(workOrderObj: ShopFloorWorkOrderItem, stepObj: ShopFloorWorkOrderStep): Promise<boolean> {
        let request = this.getRequestParamsForRevisionChangeWarning(workOrderObj, stepObj);
        return firstValueFrom(this.shopFloorExecutionService.saveRevisionWarningAcknowledgment(request))
            .then(result => result.response);
    }

    makeCurrentStepReadOnlyForRevisionChangeWarning() {
        this.enableCompletion(false);
        this.enableClockOn(false);
        this.disableSubMenu();
        this.enableViewTime();
        this.enableSerialNumbers(false);
        if (!this.checkShopDataInEditState()) {
            this.enableShopData(false);
            this.domain.currentOperationInfo.isOperationReadOnly = true;
            this.domain.currentOperationInfo.isOperationNotesReadOnly = true;
            this.domain.currentOperationInfo.isActionItemsReadOnly = true;
            this.domain.dispatchEvent('OPERATION_CHANGED');
        }
    }

    checkShopDataInEditState(): boolean { // duplication code in okShopDataCollection funciton
        let customDataEdited = false;
        this.expirationWarningFromMaterialAllocationLoad = false;
        for (let value of this.editCustomDataRow.values()) {
            if (value) {
                customDataEdited = true;
            }
        }
        if (this.isTcLowerUpdated() || this.isOperationNotesEdited()
            || (!objectIsEmpty( this.domain.currentSelectedBatch()) && (this.isCustomElementEdited() || customDataEdited || this.domain.isBatchRecordEdited()))) {
            return true;
        }
        return false;
    }

    checkEligibilityToShowRevisionChangeWarning(workOrderObj: ShopFloorWorkOrderItem, stepObj: ShopFloorWorkOrderStep): Promise<boolean> {
        let request: SFEInstructionDataRequestDTO = this.getRequestParamsForRevisionChangeWarning(workOrderObj, stepObj);
        return firstValueFrom(this.shopFloorExecutionService.checkEligibilityToShowRevisionChangeWarning(request))
            .then(data => {
                if (data.message) {
                    if (this.messageDialogBoxService) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }
                } else {
                    return data.response;
                }
            });
    }

    getRequestParamsForRevisionChangeWarning(workOrderObj: ShopFloorWorkOrderItem, stepObj: ShopFloorWorkOrderStep): SFEInstructionDataRequestDTO {
        return {
            "operationCode":        stepObj.operationCode,
            "partNumber":           workOrderObj.partNumber,
            "partRevision":         workOrderObj.partRevision,
            "workOrder":            stepObj.workOrder,
            "stepOrder":            stepObj.stepOrder,
            "subStepOrder":         stepObj.stepOrderSub,
            "routeCode":            workOrderObj.templateRouteCodeUsed,
            "routeNumber":          workOrderObj.templateRouteNumberUsed,
            "businessUnit":         this.userData.businessUnit,
            'planNumber':           workOrderObj.planNumber,
            'planRevision':         workOrderObj.planRevision,
            'operator':             this.userData.loginId,
            'isFromSFEInstruction': true
        };
    }

    validateUserSkillLevel(selectedOperationRow: ShopFloorWorkOrderStep, groupManagementInfo: OperationStepBatchDTO): Promise<ValidateUserSkillsResponseDTO> {
        let userSkillLevelValidationParams: TestInspectListRequestDTO = this.prepareParamsForValidatingUSerSkillLevelForOperation(selectedOperationRow, groupManagementInfo);
        return firstValueFrom(this.shopFloorExecutionService.validateUserSkillLevelForOperation(userSkillLevelValidationParams)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.userHasSkill.set(data.hasSkills);
            }
            return data;
        });
    }

    prepareParamsForValidatingUSerSkillLevelForOperation(selectedOperationRow: ShopFloorWorkOrderStep, groupManagementInfo: OperationStepBatchDTO): TestInspectListRequestDTO {
        let selectedWorkOrderData;
        let operationPk;

        if (!objectIsEmpty(groupManagementInfo)) {
            selectedOperationRow = lodash.cloneDeep(groupManagementInfo);
            selectedWorkOrderData = lodash.cloneDeep(groupManagementInfo);
            operationPk = selectedOperationRow.goperationPk;
        } else {
            selectedWorkOrderData = lodash.get(this, "domain.selectedWorkOrderData", {});
            operationPk = selectedOperationRow.goperationPk;
        }

        let userSkillLevelValidationParams: TestInspectListRequestDTO = {
            "operationCode":         selectedOperationRow.operationCode,
            "businessUnit":          this.userData.businessUnit,
            "masterBusinessUnit":    this.userData.masterBusinessUnit,
            "loginid":               this.userData.loginId,
            "workOrder":             this.domain.selectedWorkOrderData.workOrder,
            "stepOrder":             selectedOperationRow.stepOrder ? selectedOperationRow.stepOrder.toString() : "",
            "stepOrderSub":          selectedOperationRow.stepOrderSub ? selectedOperationRow.stepOrderSub.toString() : "",
            "stepSn":                selectedOperationRow.stepSn,
            "gOperationPk":          operationPk,
            "operationCodeRevision": selectedOperationRow.opcodeRevision,
            "planNumber":            selectedWorkOrderData.planNumber,
            "planRevision":          selectedWorkOrderData.planRevision,
            "operationStatus":       selectedOperationRow.operationStatus,
            "qtyMfg":                selectedOperationRow.qtyMfg,
            "goperationHistPk":      selectedOperationRow.goperationHistPk
        };
        return userSkillLevelValidationParams;
    }

    performValidationForSelectedRow(selectedRow: ShopFloorWorkOrderStep, fromSfeList: boolean = false): Promise<boolean> {
        return this.validateUserSkillLevel(selectedRow, null).then(data => {
            if (isNullOrEmpty(data.message)) {
                this.domain.disableReverseFunction = data.disableReverseButton;
                this.domain.eligibleForPerformingReverse = data.eligibleForPerformingReverse;
                this.domain.currentOperationInfo.operation = data.operationRecord;
                if ((this.domain.currentOperationInfo.hasBeenOverridden && this.domain.currentOperationInfo.woOperationStepRecord.stepOrder == selectedRow.stepOrder && this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub == selectedRow.stepOrderSub && this.domain.currentOperationInfo.woOperationStepRecord.operationCode == selectedRow.operationCode) || data.hasSkills) {
                    //process
                    this.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow);
                    this.domain.currentOperationInfo.isOperationEditable = (selectedRow.operationStatus != "C" && this.domain.selectedWorkOrderData.rstatus != "I" && !this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData));
                    this.domain.currentOperationInfo.isOperationReadOnly = (selectedRow.operationStatus == "C" || this.domain.selectedWorkOrderData.rstatus == "I" || this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData)
                        || selectedRow.isStepReversedFromComplete == "T");
                    this.domain.currentOperationInfo.isOperationNotesReadOnly = selectedRow.operationStatus == "C" || this.domain.selectedWorkOrderData.rstatus == "I"
                        || this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData);
                    this.domain.currentOperationInfo.isActionItemsReadOnly = this.domain.selectedWorkOrderData.rstatus == "I" || this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData)
                    || selectedRow.isStepReversedFromComplete == "T";
                    this.dispatchOperationChangedEventIfNeeded();
                    return true;
                } else {
                    this.domain.currentOperationInfo.hasBeenOverridden = false;
                    this.warningMessage.set(this.lang().USER_DOESNOT_HAVE_SKILL_LEVEL_FOR_OPERATION); //Override functionality here will be chnaged in different task
                    this.domain.currentOperationInfo.isOperationEditable = false;
                    this.domain.currentOperationInfo.isOperationReadOnly = false;
                    this.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                    this.domain.currentOperationInfo.isActionItemsReadOnly = false;
                    this.domain.userHasSkill.set(false);
                    this.disableSubMenu(true);
                    if (!this.tipSharedService.stateInfoService.getCurrentState().includes('sfelist')) {
                        if (this.userData.samlUser != true) {
                            this.openSkillLevelModal(data, 'USER', fromSfeList);
                        } else if (this.userData.samlUser === true && (!this.materialExpirSupOverrideFlag || !this.materialExpirSupOverrideFlag)) {
                            // check skill already override for current user by supervisor
                            this.skillLevelOverrideListData = [];
                            let params: SkillLevelOverrideDTO = {
                                "modLinkFrom":   "SN",
                                "modLinkPk":     this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                                "overriddenFor": this.userData.loginId,
                                "businessUnit":  this.userData.businessUnit,
                            };
                            this.shopFloorExecutionService.checkSkillOverride(params).subscribe(skillData => {
                                if (skillData.message) {
                                    this.showWarningMessageOk(skillData.message);
                                } else {
                                    this.skillLevelOverrideListData = skillData.gSkillLevelOverrideList;
                                    if (this.skillLevelOverrideListData && this.skillLevelOverrideListData.length > 0) {
                                        // After authenticate
                                        let overrideComments: string;
                                        if (this.skillLevelOverrideListData[0].overrideMtsn) {
                                            let params1: MemoRequestDTO = {
                                                "moduleType":   "G",
                                                "rStatus":      "A",
                                                "mtsn":         this.skillLevelOverrideListData[0].overrideMtsn,
                                                "businessUnit": this.skillLevelOverrideListData[0].businessUnit
                                            };
                                            this.shopFloorExecutionService.getMemoText(params1).subscribe(data => {
                                                overrideComments = data.text;
                                            });
                                        }
                                        setTimeout(() => {
                                            this.domain.currentOperationInfo.isOperationEditable = true;
                                            this.domain.currentOperationInfo.isOperationReadOnly = false;
                                            this.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                                            this.domain.currentOperationInfo.isActionItemsReadOnly = false;
                                            this.domain.currentOperationInfo.hasBeenOverridden = true;
                                            this.domain.currentOperationInfo.overrideComments = overrideComments;
                                            this.domain.currentOperationInfo.overrideAttachmentGrp = this.skillLevelOverrideListData[0].overrideAttachmentGrp;
                                            this.domain.userHasSkill.set(true);
                                            this.enableDisableSubmenuElementsBasedOnSelectedRow(this.domain.currentOperationInfo.woOperationStepRecord);
                                        }, 300);
                                    } else {
                                        this.openSkillLevelModal(data, 'USER', fromSfeList);
                                    }
                                }
                            });
                        }
                    }
                    this.dispatchOperationChangedEventIfNeeded();
                    return false;
                }
            }
        });
    }

    private dispatchOperationChangedEventIfNeeded(): void {
        if (!this.domain.opChngEventBroadcastedFromOpSelChange) {
            this.domain.dispatchEvent('OPERATION_CHANGED');
            this.domain.opChngEventBroadcastedFromOpSelChange = true;
        }
    }

    enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow: ShopFloorWorkOrderStep): void {

        if (!lodash.isEqual(selectedRow, {})) {
            let isNotAlt = (selectedRow.launchExternalType == "N");
            let isNotCls = (selectedRow.operationStatus != "C");

            this.enableCompletion(isNotAlt && isNotCls && this.domain.canInitiateOp && this.domain.parentScope.canCompleteOp()
                && this.domain.woIsActive);
            this.enableClockOn(isNotAlt && isNotCls && this.domain.canInitiateOp && this.domain.woIsActive);
            this.enableShopData(this.domain.canInitiateOp && this.domain.woIsActive);
            this.enableSerialNumbers(this.domain.woIsActive);
            this.enableViewTime();
            switch ( selectedRow.launchExternalType ) {
                case "S":
                case "I":
                    this.domain.parentScope.completionsVisible.set(false);
                    break;
                case "N":
                default:
                    this.domain.parentScope.completionsVisible.set(this.domain.sfePwAdmin && this.domain.sfePwAdmin.shopFloorManufacturing == 'T');
                    break;
            }
        }
    }

    openSkillLevelModal(data: ValidateUserSkillsResponseDTO, validFor: string, fromSfeList: boolean = false): void {
        let warningMessage = this.lang().USER_DOESNOT_HAVE_SKILL_LEVEL_FOR_OPERATION;
        warningMessage = warningMessage.replace("%1%", data.operationRecord.operationCode);
        this.domain.parentScope.skillLevelWarning.set(warningMessage);
        if (fromSfeList) {
            showModal("#skillLevelModalSfeList");
        } else {
            showModal("#skillLevelModal");
        }
        this.domain.parentScope.skillLevelInfoGridData = [];
        this.opValidateSkillFor = validFor;
        this.allowSupervisorOverride.set(true);
        for (let skillLevelAccessInfo = 0; skillLevelAccessInfo < data.userRequiredSkillLevelAccessInfo.length ; skillLevelAccessInfo++) {
            if (data.userRequiredSkillLevelAccessInfo[skillLevelAccessInfo].allowSupervisorOverride == 'F') {
                this.allowSupervisorOverride.set(false);
                break;
            }
        }
        if (data.userRequiredSkillLevelAccessInfo) {
            this.domain.parentScope.skillLevelInfoGridData = data.userRequiredSkillLevelAccessInfo;
        }
        this.domain.parentScope.skillLevelInfoGridConfig = this.getSkillLevelGridConfigs();
    }

    getSkillLevelGridConfigs(): TipGridConfig<UserSkillLevelAccessInfo> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.parentScope.skillLevelInfoGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getSkillLevelInfoGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        return gridConfig;
    }

    materialAllocationCureValidation(workOrderOperationStep: UpdateWorkOrderOperationStepsRequestDTO, serialNumberList: string[]): Promise<void> {
        let params: WoOperationStepCompletionQtyUpdateRequestDTO = {
            "workOrderOperationStep": workOrderOperationStep,
            "serialNumbers":          serialNumberList ? serialNumberList : []
        };
        return firstValueFrom(this.shopFloorExecutionService.materialAllocationCureValidate(params)).then(data => {
            if (data.message) {
                let msg = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(msg), MESSAGE_DIALOG_BOX.OK);
            } else if (data.validationSuccess) {
                this.failedMatAllocs = null;
            } else if (data.notCuredMatAllocs && data.notCuredMatAllocs.length > 0) {
                this.failedMatAllocs = data.notCuredMatAllocs;
            }
        });
    }

    isLastStep(workOrderOperationStep: UpdateWorkOrderOperationStepsRequestDTO, gridData: ShopFloorWorkOrderStep[]): boolean {
        for (let i = 0; i < gridData.length; i++) {
            let operation = gridData[i];
            if (operation.operationStatus != 'C'
            && (operation.operationCode != workOrderOperationStep.operationCode
            || operation.stepOrder != workOrderOperationStep.stepOrder
            || operation.stepOrderSub != workOrderOperationStep.stepOrderSub)) {
                return false;
            }
        }
        return true;
    }

    validateTolerance(customElement: SfeTipQaUiElement, snTransHistSn: number, groupManagementInfo?: OperationStepBatchDTO,
            batchRecord?: SfeBatchRecords, customElementDataFromDb?: SnCustomData[], promiseList?: Promise<void>[]) {
        let validated = true;
        let promise = null;
        switch (customElement.elementType) {
            case 'number':
                validated = this.numberFieldToleranceValidate(customElement, this.customElementData());
                break;
            case 'timeControlled':
                validated = this.timeControlledToleranceValidate(customElement, this.customElementData());
                break;
            case 'customDataCalculation':
                promise = this.customDataToleranceValidation(customElement, snTransHistSn, groupManagementInfo, batchRecord);
                promiseList.push(promise);
                break;
            case 'spcDataEntry':
                promise = this.spcDataEntryToleranceValidation(customElement, customElementDataFromDb, batchRecord);
                promiseList.push(promise);
                break;
            case 'timeLapseEvent':
                validated = this.timeLapseToleranceValidation(customElement, this.customElementData());
                break;
            default:
                break;
        }
        if (!validated) {
            this.failedValidationList.push({ customElement, batchRecord });
        }
    }

    timeLapseToleranceValidation(customElement: SfeTipQaUiElement, customElementData: {[key: string]: any;}): boolean {
        let endDate = customElementData[customElement.bindValue];
        let completionDate = customElement.dateTimeRow.completionDate;
        let timlapseDurtion = this.getTimeLapseDuration(endDate, completionDate);
        if (timlapseDurtion < 1) {
            timlapseDurtion = 1;
        }
        let timeLapseGridData = this.timeLapseInfoGridDataCollection.get(customElement.bindValue);
        let validated = true;
        timeLapseGridData.forEach(timeLapseRow => {
            let minTolerance = timeLapseRow.minDuration;
            let maxTolerance = timeLapseRow.maxDuration;
            validated = validated && this.validateToleranceLevel(timlapseDurtion, minTolerance, maxTolerance);
        });
        return validated;
    }

    spcDataEntryToleranceValidation(customElement: SfeTipQaUiElement, customElementDataFromDb: SnCustomData[], batchRecord: SfeBatchRecords): Promise<void> {
        let toleranceMin = customElement.minimum;
        let toleranceMax = customElement.maximum;
        let customElementData = customElementDataFromDb.find(data => data.elementId == customElement.elementId && data.batchNumber == batchRecord.batchNumber);
        if (customElementData && customElementData.textMtsn) {
            return this.getMemoTextByMtsn(customElementData.textMtsn).then(data => {
                if (data) {
                    let spcData = JSON.parse(data.text);
                    let validated = true;
                    if (spcData.spcDataEntryList) {
                        spcData.spcDataEntryList.forEach(row => {
                            let variable = row.variable;
                            validated = validated && this.validateToleranceLevel(variable, toleranceMin, toleranceMax);
                        });
                    }
                    if (!validated) {
                        this.failedValidationList.push({ customElement, batchRecord });
                    }
                }
            });
        } else {
            return new Promise((resolve) => {
                resolve();
            });
        }
    }

    customDataToleranceValidation(customElement: SfeTipQaUiElement, snTransHistSn: number, groupManagementInfo?: OperationStepBatchDTO,
            batchRecord?: SfeBatchRecords): Promise<void> {
        let params: GetCustomDataCalcRunTimeDataForSnRequestDTO = {
            "snsn":            this.elementIdSn,
            "businessUnit":    this.userData.businessUnit,
            "elementId":       customElement.id as number,
            "snTransHistSnsn": snTransHistSn,
            "batchNumber":     batchRecord.batchNumber
        };
        if (groupManagementInfo) {
            params.snsn = groupManagementInfo.minStepSn;
        }
        return firstValueFrom(this.shopFloorExecutionService.getCustomDataCalcRunTimeDataForSn(params)).then(data => {
            let validated = true;
            if (data.customData && data.customData.customDataCalc) {
                let customDataCalc = JSON.parse(data.customData.customDataCalc);
                let customDataCalacDataGrid = customDataCalc.customGrid;
                for (let i = 0 ; i < customDataCalacDataGrid.length; i++) {
                    let row = customDataCalacDataGrid[i];
                    let minTolerance = Number(row.toleranceMin);
                    let maxTolerance = Number(row.toleranceMax);
                    let input  = Number(row.measure);
                    validated = validated && this.validateToleranceLevel(input, minTolerance, maxTolerance);
                }
            }
            if (!validated) {
                this.failedValidationList.push({ customElement, batchRecord });
            }
        });
    }

    initiateCheckForToolUsage(groupManagementInfo?: OperationStepBatchDTO, skipTheActualCheck: boolean = false): Promise<void> {
        if (!skipTheActualCheck) {
            return this.checkForToolUsage(groupManagementInfo);
        } else {
            return Promise.resolve();
        }
    }

    checkForToolUsage(groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let reqToolUsage = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.operation.reqToolUsage : groupManagementInfo.reqToolUsage;
        let minToolsRequired = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.operation.minToolsRequired : groupManagementInfo.minToolsRequired;
        if (reqToolUsage == 'T' && minToolsRequired) {
            return this.loadAssetUsageData(false, groupManagementInfo).then(data => {
                if (this.shopToolsGridData() && this.shopToolsGridData().length < minToolsRequired) {
                    this.warningMessage.set(this.lang().MINIMUM_TOOLS_PREVENT);
                    if (!objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.FAILED, this.warningMessage(), true);
                    } else {
                        showModal("#notWitnessedQuantityPrev");
                    }
                    this.resolveSingleStepCompletionPromise(false);
                    return Promise.reject();
                } else {
                    return Promise.resolve();
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    loadShopRecordToolsData(openShopDataModal: boolean, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let params: SFEToolUsageRequestDTO = {
            "operationCode":  objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
            "stepOrder":      objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
            "stepOrderSub":   objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
            "partNumber":     objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.partNumber : groupManagementInfo.partNumber,
            "workOrder":      objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "businessUnit":   this.userData.businessUnit,
            "opcodeRevision": objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision : groupManagementInfo.opcodeRevision
        };
        return firstValueFrom(this.shopFloorExecutionService.getShopRecordToolsData(params))
            .then(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (openShopDataModal) {
                        showModal("#assetUsageModal");
                        this.focusElementById("barCodeInputAssetUsageModal");
                    }
                    if (data.sfeToolUsage) {
                        this.shopToolsGridData.set(data.sfeToolUsage);
                    } else {
                        this.shopToolsGridData.set([]);
                    }
                    this.reqToolListingData.set(data.requiredToolsList ? data.requiredToolsList : []);
                    this.shopToolsGridConfig = this.getShopToolsGridConfig();
                    this.sfeRequiredToolListingGridConfiguration = this.getSfeRequiredToolListingGridConfig();
                    this.reqToolSatisfied();
                }
            });
    }

    // This method get data from SFE_TOOL_USAGE table only for Asset Usage button
    loadAssetUsageData(openShopDataModal: boolean, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        const operationBusinessUnit = objectIsEmpty(groupManagementInfo)
            ? (this.domain.currentOperationInfo?.operation?.businessUnit || this.userData.businessUnit)
            : (groupManagementInfo.businessUnit || this.userData.businessUnit);
        let params: SFEToolUsageRequestDTO = {
            "operationCode":  objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
            "stepOrder":      objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
            "stepOrderSub":   objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
            "partNumber":     objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.partNumber : groupManagementInfo.partNumber,
            "workOrder":      objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "businessUnit":     this.domain.currentOperationInfo?.operation?.businessUnit || this.userData.businessUnit,
            "userBusinessUnit": this.userData.businessUnit,
            "opcodeRevision":   objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision : groupManagementInfo.opcodeRevision
        };
        return firstValueFrom(this.shopFloorExecutionService.getSFEAssetUsageData(params))
            .then(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (openShopDataModal) {
                        showModal("#assetUsageModal");
                        this.focusElementById("barCodeInputAssetUsageModal");
                    }
                    if (data.sfeToolUsage) {
                        this.shopToolsGridData.set(data.sfeToolUsage);
                    } else {
                        this.shopToolsGridData.set([]);
                    }
                    this.reqToolListingData.set(data.requiredToolsList ? data.requiredToolsList : []);
                    this.shopToolsGridConfig = this.getShopToolsGridConfig();
                    this.sfeRequiredToolListingGridConfiguration = this.getSfeRequiredToolListingGridConfig();
                    this.reqToolSatisfied();
                }
            });
    }

    getSfeRequiredToolListingGridConfig(): TipGridConfig<OpCritRequiredToolsExtended> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.parentScope.sfeRequiredToolListingGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getSfeRequiredToolListingGridColumns(this.lang());
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType == 'data') {
                if (e.data.req_satisfied) {
                    e.rowElement.style.background = "green";
                } else {
                    e.rowElement.style.background = "red";
                }
            }
        };
        gridConfig.height = 300;
        return gridConfig;
    }

    reqToolSatisfied(): void {
        this.normalizeAllReqAsset();
        if (this.shopToolsGridData().length > 0 && this.reqToolListingData().length > 0) {
            this.compareToolNumAndAssetNum();
        }
        this.reqToolListingData.update(list => [...list]);
    }

    normalizeAllReqAsset(): void {
        this.reqToolListingData().forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNum(): void {
        for (let item of this.shopToolsGridData()) {
            let flag = false;
            for (let item2 of this.reqToolListingData()) {
                if (item.toolNum == item2.assetName && item2.assetType === 'N' && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element: SFEToolUsageDTO): void {
        for (let item of this.reqToolListingData()) {
            if (element.toolFamily != null && element.toolFamily == item.assetName && item.assetType === 'F' && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    getShopToolsGridConfig(): TipGridConfig<SFEToolUsageDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.parentScope.shopToolsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getShopDataCollectionGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        return gridConfig;
    }

    prepareWorkOrderOperationStepParams(groupManagementInfo?: OperationStepBatchDTO): UpdateWorkOrderOperationStepsRequestDTO {
        let workOrderObj;
        let operationStepObj;
        let operationInfoObj;
        if (objectIsEmpty(groupManagementInfo)) {
            workOrderObj = this.domain.selectedWorkOrderData;
            operationStepObj = this.domain.currentOperationInfo.woOperationStepRecord;
            operationInfoObj = this.domain.currentOperationInfo;
        } else {
            workOrderObj = groupManagementInfo;
            operationStepObj = groupManagementInfo;
            operationInfoObj = groupManagementInfo;
        }

        let workOrderOperationStep: UpdateWorkOrderOperationStepsRequestDTO = {
            "workOrder":                  workOrderObj.workOrder,
            "operationCode":              operationStepObj.operationCode,
            "whoModifiedStep":            this.userData.loginId,
            "stepOrder":                  operationStepObj.stepOrder,
            "stepOrderSub":               operationStepObj.stepOrderSub,
            "businessUnit":               operationStepObj.businessUnit,
            "auditTrailRevision":         operationStepObj.auditTrailRevision,
            "partNumber":                 workOrderObj.partNumber,
            "partRevision":               workOrderObj.partRevision,
            "dateCodeQuantity":           this.completionQty() == null ? 0 : this.completionQty(),
            "hostOrganization":           workOrderObj.hostOrganization,
            "storedUID":                  workOrderObj.storedUID ? workOrderObj.storedUID : "",
            "concatenatedUID":            workOrderObj.concatenatedUid ? workOrderObj.concatenatedUid : "",
            "heatCode":                   workOrderObj.heatCode ? workOrderObj.heatCode : "",
            "dateCode":                   workOrderObj.dateCode ? workOrderObj.dateCode : "",
            "lotCode":                    workOrderObj.lotCode ? workOrderObj.lotCode : "",
            "traceCode":                  workOrderObj.traceCode ? workOrderObj.traceCode : "",
            "overrideBy":                 operationInfoObj.hasBeenOverridden ? operationInfoObj.hasBeenOverridden : "",
            "overrideComment":            operationInfoObj.overrideComments ? operationInfoObj.overrideComments : "",
            "overrideAttachmentGrp":      operationInfoObj.overrideAttachmentGrp ? operationInfoObj.overrideAttachmentGrp : 0,
            'isStepReversedFromComplete': operationStepObj.isStepReversedFromComplete,
            "mfgPercentageCmplt":         this.completionQty() == this.openQty() ? 100 : this.updatePctCmplt()
        };
        return workOrderOperationStep;
    }

    initiateTraceabilityValidateion(serialNumbers: string[], groupManagementInfo: OperationStepBatchDTO, skipTheActualValidation: boolean): Promise<void> {
        if (!skipTheActualValidation) {
            return this.traceabilityValidation(serialNumbers, groupManagementInfo);
        } else {
            return Promise.resolve();
        }
    }

    traceabilityValidation(serialNumbers: string[], groupManagementInfo: OperationStepBatchDTO): Promise<void> {
        let params = {
            "workOrder":             objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "businessUnit":          this.userData.businessUnit,
            "operationStepOrder":    objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
            "operationStepOrderSub": objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
            "serialNumbers":         serialNumbers
        };

        return new Promise((resolve, reject) => {
            this.shopFloorExecutionService.getTraceabilityValidationResult( params ).subscribe( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.resolveSingleStepCompletionPromise(false);
                        reject();
                    });
                } else if (data.missingTraceabilityList && data.missingTraceabilityList.length > 0) {
                    var warningMessage = this.lang().TRACEABILITY_CONFIRM;
                    warningMessage = warningMessage.replace('%1%', this.getMissingComponentMessage(data.missingTraceabilityList, this.lang()));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            resolve();
                        } else {
                            this.resolveSingleStepCompletionPromise(false);
                            reject();
                        }
                    });
                } else {
                    resolve();
                }
            });
        });
    }

    getMissingComponentMessage(componentList: SFETraceabilityMissingDTO[], lang: Map<string, string>): string {
        var message = '';
        componentList.forEach(item => {
            message += '\n';
            message += lang["UPPER_LEVEL_SERIAL_NUMBER"] + ': ' + item.ulSerialNumber + '\n';
            message += lang["LOWER_LEVEL_COMPONENT_PART_NUMBER"] + ': ' + item.llComponentPartNumber + '\n';
            message += lang["MISSING_TRACEABLE_ELEMENTS"] + ': ';
            if (item.missingSerialNumber) {
                message += lang["LOWER_LEVEL_SERIAL_NUMBER"] + ', ';
            }

            if (item.missingLotCode) {
                message += lang["LOWER_LEVEL_LOT_CODE"] + ', ';
            }

            if (item.missingDateCode) {
                message += lang["LOWER_LEVEL_DATE_CODE"] + ', ';
            }

            if (item.missingHeatCode) {
                message += lang["LOWER_LEVEL_HEAT_CODE"] + ', ';
            }

            if (item.missingInventoryNumber) {
                message += lang["LOWER_LEVEL_INVENTORY_ITEM_NUMBER"] + ', ';
            }

            message = message.substring(0, message.length - 2) + '\n';
        });

        return message + '\n';
    }

    validateCustomElementData(serialNumberList: string[], qtyCompleting: number, completeAll: boolean = false, groupManagementInfo?: OperationStepBatchDTO): Promise<void> {
        let resolveFunc: () => void;
        let rejectFunc: () => void;
        let promise = new Promise<void>((resolve, reject) => {
            resolveFunc = resolve;
            rejectFunc = reject;
        });
        serialNumberList = serialNumberList ? serialNumberList : [];
        if (groupManagementInfo && this.domain.customElementsAssociatedToTheGroupOp && this.domain.customElementsAssociatedToTheGroupOp.elements) {
            this.enableCustomDataCapture.set(true);
        }
        let isValid = true;
        if (this.enableCustomDataCapture() || (this.customDataCaptureInstView() && this.customDataCaptureInstView().length)
        || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {  //validate required field if completing partially/all
            this.warningMessage.set(this.lang().CUSTOM_FIELDS_ARE_EMPTY);
            let batches: SfeBatchRecords[] =  [];
            if (completeAll && this.domain.batchList && this.domain.batchList.length >  0) {
                batches = lodash.cloneDeep(this.domain.batchList);
            } else if (!completeAll) {
                if (!objectIsEmpty(groupManagementInfo)) {
                    let batch: SfeBatchRecords = {
                        "sfeBatchRecordsPk": groupManagementInfo.sfeBatchRecordsPk,
                        "revision":          groupManagementInfo.batchRevision,
                        "status":            groupManagementInfo.status,
                        "quantity":          groupManagementInfo.quantity,
                        "snsn":              groupManagementInfo.minStepSn,
                        "batchNumber":       groupManagementInfo.batchNumber
                    };
                    batches.push(batch);
                } else if (!objectIsEmpty( this.domain.currentSelectedBatch())) {
                    batches.push( this.domain.currentSelectedBatch());
                }
            }
            if (!objectIsEmpty(groupManagementInfo)) {
                this.setSpecificInstructions(this.domain.instructionDataList[groupManagementInfo.woGridIdx], groupManagementInfo, true);
                let tempElements = this.domain.customElementsAssociatedToTheGroupOp ? lodash.cloneDeep(this.domain.customElementsAssociatedToTheGroupOp.elements) : [];
                this.customDataCaptureView.set(tempElements as unknown[] as SfeTipQaUiElement[]);
            }

            if (this.customDataCaptureView() && this.customDataCaptureView().length > 0) {
                for (let i = 0; i < this.customDataCaptureView().length; i++) {
                    if (this.customDataCaptureView()[i].isRequired && this.customDataCaptureView()[i].elementType != 'sectionHeader' && this.enableCustomDataCapture()) {
                        batches.forEach(batchRecord => {
                            this.customElementData.set({});
                            let customElementDataFromDb = this.customElementsDataFromDb;
                            this.updateView(customElementDataFromDb, null, batchRecord, true, groupManagementInfo);
                            if (objectIsEmpty(groupManagementInfo) && isNullOrEmpty(this.customElementData()[this.customDataCaptureView()[i].bindValue])
                            || (!objectIsEmpty(groupManagementInfo) && isNullOrEmpty(this.customElementData()[this.customDataCaptureView()[i].elementId]))) {
                                if (this.customDataCaptureView()[i].elementType == "recordAsset") {
                                    let element = this.customDataCaptureView()[i];
                                    let allSubElementsHaveVal = true;
                                    if (element.subElements && element.subElements.length > 0) {
                                        element.subElements.forEach(subElement => {
                                            if (isNullOrEmpty(this.customElementData()[subElement.bindValue]) && subElement.isRequired) {
                                                allSubElementsHaveVal = false;
                                            }
                                        });
                                        if (!allSubElementsHaveVal) {
                                            this.warningMessage.set(this.warningMessage().concat("\n" + this.customDataCaptureView()[i].label));
                                            this.warningMessage.set(this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage(), batchRecord.batchNumber, groupManagementInfo));
                                            isValid = false;
                                        }
                                    }
                                } else {
                                    this.warningMessage.set(this.warningMessage().concat("\n" + this.customDataCaptureView()[i].label));
                                    this.warningMessage.set(this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage(), batchRecord.batchNumber, groupManagementInfo));
                                    isValid = false;
                                }
                            }
                        });
                    }
                }
            }
            if (this.elementMap) {
                for (let elementId of this.elementMap.keys()) {
                    for (let index in batches) {
                        let batchRecord = batches[index];
                        this.updatePieceLevelElementsData(this.customElementsDataFromDb, batchRecord, groupManagementInfo);
                        if (serialNumberList.length > 0) {
                            //Validation for serialized work order
                            this.pieceLevelElementsGridData().forEach((rowData) => {
                                if (serialNumberList.includes(rowData.serialNum) && this.elementMap.get(elementId).isRequired && (isNullOrEmpty(rowData[elementId]) && rowData[elementId] != 0) && this.enableCustomDataCapture()) {
                                    this.warningMessage.set(this.warningMessage().concat("\n" + this.elementMap.get(elementId).label + "(" + rowData.serialNum));
                                    this.warningMessage.set(this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage(), batchRecord.batchNumber, groupManagementInfo));
                                    this.warningMessage.set(this.warningMessage().concat(" )"));
                                    isValid = false;
                                }
                            });
                        } else {
                            for (let i = 0; i < this.pieceLevelElementsGridData().length; i++) {
                                if (this.elementMap.get(elementId).isRequired && (isNullOrEmpty(this.pieceLevelElementsGridData()[i][elementId]) && this.pieceLevelElementsGridData()[i][elementId] != 0) && this.enableCustomDataCapture()) {
                                    this.warningMessage.set(this.warningMessage().concat("\n" + this.elementMap.get(elementId).label + "(" + this.pieceLevelElementsGridData()[i].serialNum ));
                                    this.warningMessage.set(this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage(), batchRecord.batchNumber, groupManagementInfo));
                                    this.warningMessage.set(this.warningMessage().concat(" )"));
                                    isValid = false;
                                }
                            }
                        }
                    }
                }
            }
            for (let i = 0; i < this.customDataCaptureInstView().length; i++) {
                if (this.customDataCaptureInstView()[i].isRequired && this.customDataCaptureInstView()[i].elementType != 'sectionHeader') {
                    batches.forEach(batchRecord => {
                        this.customElementData.set({});
                        this.updateInstView(this.customElementsDataFromDb, null, batchRecord);
                        if (isNullOrEmpty(this.customElementData()[this.customDataCaptureInstView()[i].elementId])) {
                            if (this.customDataCaptureInstView()[i].elementType == "recordAsset") {
                                let element = this.customDataCaptureInstView()[i];
                                let allSubElementsHaveVal = true;
                                if (element.subElements && element.subElements.length > 0) {
                                    element.subElements.forEach(subElement => {
                                        if (isNullOrEmpty(this.customElementData()[subElement.bindValue]) && subElement.isRequired) {
                                            allSubElementsHaveVal = false;
                                        }
                                    });
                                    if (!allSubElementsHaveVal) {
                                        this.warningMessage.set(this.warningMessage().concat("\n" + this.customDataCaptureInstView()[i].label));
                                        this.warningMessage.set(this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage(), batchRecord.batchNumber, groupManagementInfo));
                                        isValid = false;
                                    }
                                }
                            } else {
                                this.warningMessage.set(this.warningMessage().concat("\n" + this.customDataCaptureInstView()[i].label));
                                this.warningMessage.set(this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage(), batchRecord.batchNumber, groupManagementInfo));
                                isValid = false;
                            }
                        }
                    });
                }
            }

            if (isValid) {
                resolveFunc();
            } else {
                if (!objectIsEmpty(groupManagementInfo)) {
                    this.checkForGroupCompletionDeferResolve(groupManagementInfo, GROUP_MANAGEMENT_VALIDATION.DATA_SEGMENT_VALIDATION_FAILED, this.warningMessage(), true, true);
                } else {
                    if (this.domain.fromSfeInstruction) {
                        this.domain.dispatchEvent('OPERATION_CHANGED');
                    }
                    this.showWarningMessageOk(this.warningMessage());
                }
                this.resolveSingleStepCompletionPromise(false);
                rejectFunc();
            }
        } else {
            resolveFunc();
        }
        return promise;
    }

    appendBatchNumberToDataSegmentValidationFailMessage(failMessage: string, batchNumber: string, groupManagementInfo?: OperationStepBatchDTO): string {
        let batchInfoText = this.getVariMessage("IN_BATCH");
        batchInfoText = batchInfoText.replace("%1%", batchNumber);
        if (objectIsEmpty(groupManagementInfo)) {
            failMessage = failMessage.concat(" " + batchInfoText);
        }
        return failMessage;
    }

    updateInstView(dataFromDb: SnCustomData[], snTransHistSn: number, batchRecord: SfeBatchRecords, groupManagementInfo?: OperationStepBatchDTO): void {
        let batchNumber = null;
        if (!objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
        }
        this.customElementData.set({});
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureInstView().length; j++) {
                    if (dataFromDb[i].elementId == this.customDataCaptureInstView()[j].elementId && this.customDataCaptureInstView()[j].dataCaptureLevel == 'O' && dataFromDb[i].batchNumber == batchNumber) { //Do this only for operation level elements
                        switch (this.customDataCaptureInstView()[j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup': {
                                this.customElementData()[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            }
                            case 'textarea':
                            case 'attachmentbarWithTextarea': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementData()[dataFromDb[i].elementId] = "";
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        if (data) {
                                            this.customElementData()[dataFromDb[i].elementId] = data.text;
                                            this.customDataCaptureInstView()[j].memoTextOriginal = lodash.cloneDeep(this.customElementData()[dataFromDb[i].elementId]);
                                            // Bug 2661733: see updateElementAssign — async memo text resolves after
                                            // OnPush already evaluated [value], so bump the refresh signal so the
                                            // hydrated value reaches the template without requiring user interaction.
                                            this.refreshDataSource.update(v => v + 1);
                                        }
                                    });
                                } else {
                                    this.customElementData()[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    // Bug 2661733: replace settings object reference so tip-attachment-bar's
                                    // settings input signal fires its effect → refreshCount → getFile().
                                    this.customDataCaptureInstView()[j].attachmentSettings = {
                                        ...this.customDataCaptureInstView()[j].attachmentSettings,
                                        attachmentGrp: dataFromDb[i].attachmentGrp
                                    };
                                }
                                break;
                            }
                            case 'spcDataEntry': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementData()[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        if (data) {
                                            this.customElementData()[dataFromDb[i].elementId] = data.text;
                                            this.customDataCaptureInstView()[j].memoTextOriginal = lodash.cloneDeep(this.customElementData()[dataFromDb[i].elementId]);
                                            let fields = JSON.parse(data.text);
                                            this.customDataCaptureInstView()[j].showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
                                            this.customDataCaptureInstView()[j].spcDataEntryList = fields.spcDataEntryList || [];
                                            // Bug 2661733: see textarea/attachmentbarWithTextarea above.
                                            this.refreshDataSource.update(v => v + 1);
                                        }
                                    });
                                }
                                break;
                            }
                            case 'number': {
                                this.customElementData()[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCaptureInstView()[j].drawRedBackGround = !this.numberFieldToleranceValidate(this.customDataCaptureInstView()[j], this.customElementData());
                                break;
                            }
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp': {
                                this.customElementData()[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            }
                            case 'timeControlled': {
                                this.customElementData()[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData()[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementData()[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                this.customElementData()[dataFromDb[i].elementId + 'oven'] = dataFromDb[i].textValue;
                                if (dataFromDb[i].startTime) {
                                    this.loadAssociatedMaterialAllocationRecords(dataFromDb[i].elementId, groupManagementInfo);
                                }
                                this.customDataCaptureInstView()[j].drawRedBackGround = !this.timeControlledToleranceValidate(this.customDataCaptureInstView()[j], this.customElementData());
                                break;
                            }
                            case 'timeLapseEvent': {
                                var endDate = frmtDateToDate(dataFromDb[i].dateValue);
                                this.customElementData()[dataFromDb[i].elementId] = endDate;
                                if (this.customDataCaptureInstView()[i].dateTimeRow && this.customDataCaptureInstView()[i].dateTimeRow.completionDate) {
                                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection.get(dataFromDb[i].elementId), endDate, this.customDataCaptureInstView()[i].dateTimeRow.completionDate);
                                }
                                break;
                            }
                            case 'customDataCalculation': {
                                this.customElementData()[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCalculationElements[this.elementIdtoCustomElement.get(dataFromDb[i].elementId)].gridGenerated = true;
                                break;
                            }
                            case 'recordAsset': {
                                if (this.customDataCaptureInstView()[j].assetInputType == 'undefined') {
                                    this.customElementData()[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                    break;
                                }
                                if (this.domain.recordAssetSavedData && this.domain.recordAssetSavedData.length > 0) {
                                    let recordAssetSavedData = this.domain.recordAssetSavedData.filter(record => record.snCustomDataPk == dataFromDb[i].snCustomDataPk);
                                    if (recordAssetSavedData) {
                                        recordAssetSavedData.forEach(row => {
                                            let key = this.formKeyForRecordAssetDataSegment(dataFromDb[i].elementId, row.groupNo);
                                            this.customElementData()[key] = row.assetValue;
                                        });
                                    }
                                }
                                break;
                            }
                            default: {
                                break;
                            }
                        }
                    }
                }
            }
        }
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.customDataCaptureInstView());
        uiLayoutUtils.bindDataSourceToAllUiElements([this.customDataCaptureInstView()], this);

        //Syncing subelements datasource to element dataSource for recordAsset
        let recordAssetElements = this.customDataCaptureInstView().filter(element => element.elementType == "recordAsset");
        if (recordAssetElements && recordAssetElements.length > 0) {
            recordAssetElements.forEach(element => {
                if (element.subElements && element.subElements.length > 0) {
                    element.subElements.forEach(subElement => {
                        subElement.dataSource = element.dataSource;
                    });
                }
            });
        }

        if (this.domain.currentOperationInfo.isOperationReadOnly) {
            super.setScreenViewOnly([ this.customDataCaptureInstView ]);
        }
        this.customDataCalcIndex = 0;
        this.customDataCalc(snTransHistSn);
        this.domain.specInstDispalyComponentForGroup.clearViewContaienrRef();
        this.domain.specInstDispalyComponentForGroup.buildSpecificInstructionView( this.customDataCaptureInstView(), this.memoText);
    }

    setSpecificInstructions(instructionData: SFEInstructionDataResponseDTO, groupManagementInfo: OperationStepBatchDTO, reloadElements: boolean): void {
        this.domain.specInstDispalyComponentForGroup.clearViewContaienrRef();
        this.instructionImage.set([]);
        this.memoText = "";
        //$("#instructionsMemo").html("");
        $("#instructionsMemo").css("height", 200);
        let maxHeight = window.innerHeight / 1.35;
        // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        this.instructionAttachSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrpList = [0];

        if (instructionData && instructionData.instructionData && instructionData.instructionData.length > 0) {
            if (this.domain.showSpecInstIdx == -1) {
                this.memoText = instructionData.instructionConcatenated.memoText;
                this.instructionImage.set(instructionData.instructionConcatenated.visableAttatchment);
                this.instructionAttachSettings.attachmentGrp = 0;
                this.instructionAttachSettings.businessUnit = this.userData.businessUnit;
                this.instructionAttachSettings.attachmentGrpList = instructionData.instructionConcatenated.attatchmentGrp.concat(instructionData.nonViewableAttachments);
                if (instructionData.instructionConcatenated.visableAttatchment.length == 0) {
                    this.memoHeight = 735;
                }
            } else {
                let thisInstruction = instructionData.instructionData[this.domain.showSpecInstIdx];
                if (thisInstruction) {
                    if (thisInstruction.attatchment) {
                        this.instructionImage.update(arr => [...arr, thisInstruction.attatchment]);
                    } else {
                        this.memoHeight = 735;
                    }
                    this.memoText = thisInstruction.memoText;
                    this.instructionAttachSettings.attachmentGrpList = instructionData.instructionConcatenated.attatchmentGrp.concat(instructionData.nonViewableAttachments);
                    this.instructionAttachSettings.attachmentGrp = 0;
                    this.instructionAttachSettings.businessUnit = thisInstruction.attachmentGrpBusinessUnit;
                }
            }


            this.removeDeleteButtonFromSpecInst(this.memoText);
            this.domain.specInstDispalyComponentForGroup.clearViewContaienrRef();
            if (!reloadElements) {
                let tempElements = instructionData.instructionData[this.domain.showSpecInstIdx] ? instructionData.instructionData[this.domain.showSpecInstIdx].customElementsData : [];
                this.customDataCaptureInstView.set(tempElements as unknown[] as SfeTipQaUiElement[]);
                this.customRecordDetail = instructionData.instructionData[this.domain.showSpecInstIdx] ? instructionData.instructionData[this.domain.showSpecInstIdx].customRecordDetail : null;
                this.populateInstPkToCustomElement( this.customDataCaptureInstView(), instructionData.instructionData[this.domain.showSpecInstIdx]);
            } else {
                //Reload elements for start/stop group purpose
                this.customDataCaptureInstView.set([]);
                if (instructionData.instructionData && instructionData.instructionData.length > 0) {
                    instructionData.instructionData.forEach(instData => {
                        let tempElements = instData.customElementsData ? instData.customElementsData : [];
                        this.customDataCaptureInstView.set(this.customDataCaptureInstView().concat(tempElements as unknown[] as SfeTipQaUiElement[]));
                        this.customRecordDetail = instData.customRecordDetail;
                    });
                    this.buildCustomDataElements(instructionData, groupManagementInfo);
                }
            }
        } else {
            this.memoHeight = 735;
        }
    }

    populateInstPkToCustomElement(elements: SfeTipQaUiElement[], instruction: SFEInstructionDTO): void {
        if (elements && elements.length > 0  && instruction) {
            elements.forEach(element => {
                element.snSpecInstructionsPk = instruction.snSpecInstructionsPk;
            });
        }
    }

    getElementTypesThatRequiresToFetchMetaData(): string[] {
        //These elements need to fetch element specifc metadata from database
        return [ "timeLapseEvent", "recordAsset" ];
    }

    customeElementDataInstUpdated(): void {
        const isNewBatchRecord = isNullOrEmpty(lodash.get(this.domain.currentSelectedBatch(), "sfeBatchRecordsPk", 0));
        if (!isNewBatchRecord && (this.domain.lockedBatchPk() != this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther())) {
            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                    this.domain.customElementsUpdated.set(true);
                    this.isCustomElementEdited.set(true);
                }
            });
        } else {
            this.domain.customElementsUpdated.set(true);
            this.isCustomElementEdited.set(true);
        }
    }

    buildCustomDataElements(instructionData?: SFEInstructionDataResponseDTO, groupManagementInfo?: OperationStepBatchDTO, fromCompletion: boolean = false): Promise<void> {
        let customElementCounter = 0;
        this.customElementData.update(data => ({...(data || {})}));
        let resolveFunc: () => void;
        let promise = new Promise<void>((resolve) => resolveFunc = resolve);
        let elementTypesThatRequiresToFetchMetaData = this.getElementTypesThatRequiresToFetchMetaData();
        if (this.customDataCaptureInstView() != null) {
            this.customDataCaptureInstView().forEach(element => {
                element.drawRedBackGround = false;
                element.embeddedHtml = true;
                element.id = element.elementId;
                element.isRequired = (element.isRequired === "T" || element.isRequired == true) ? true : false;
                element.mruCapable = element.mruCapable === "T" ? true : false;

                let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);

                if (sfeViewOnly || this.recordIsViewOnly() || objectIsEmpty( this.domain.currentSelectedBatch())
                || !this.domain.currentSelectedBatch().batchNumber || this.domain.currentSelectedBatch().status == 'C'
                || (!objectIsEmpty(groupManagementInfo) && isNullOrEmpty(groupManagementInfo.startLoginId))) {
                    element.isReadOnly = true;
                } else {
                    element.isReadOnly = false;
                }
                element.isVisible = true;
                element.canDelete = false;
                element.startStampClickEvent = this.startStampClickEvent.bind(this);
                element.stopStampClickEvent = this.stopStampClickEvent.bind(this);
                element.ngChangeEvent = this.customeElementDataInstUpdated.bind(this);
                element.dataSourceName = 'customElementData';
                element.dataSource = this.customElementData;
                if (element.elementType == 'timeControlled') {
                    element.startDateFieldChangeEvent = (e: Event, el: SfeTipQaUiElement) => this.startStampClickEvent(e, el, undefined, true);
                    element.stopDateFieldChangeEvent = (e: Event, el: SfeTipQaUiElement) => this.stopStampClickEvent(e, el, true);
                    if (element.dataGrid) {
                        this.invItemNumberGridHelper.set(element.elementId, new GridHelper(this.tipSharedService.angularDataService,
                            this.invItemNumberGridContainer + element.elementId.toString(), this.invItemNumberGridGenericName,
                            element.dataGrid.getGridInstance()));
                    }
                }
                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                element.bindValue = element.elementId;
                element.bindValue2 = element.elementId + 'ev2';
                element.bindValue3 = element.elementId + 'ev3';

                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                //Convert String to JSON object
                if (element.attributes && element.elementType != 'timeLapseEvent') {
                    let lData = JSON.parse(element.attributes);
                    lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
                    lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
                    lData.numMaxValue = null;
                    lData.numMinValue = null;
                    for (let key in lData) {
                        element[key] = lData[key];
                    }
                }
                if (element.defaultSelectedOption) {
                    this.customElementData()[element.bindValue] = element.defaultSelectedOption;
                } else {
                    this.customElementData()[element.bindValue] = null;
                }
                if (element.maxLimitTc) {
                    element.minLimitTc = element.minLimitTc ? element.minLimitTc : 0;
                //this.customElementData()[element.bindValue4] = element.maxLimitTc;
                }
                if (element.elementType === 'attachmentbarWithTextarea') {
                    element.attachmentSettings = this.getAttachmentSettings(false, groupManagementInfo);
                    element.attachmentSaveEvent = (event?: Event, element?: TipQaUiElement) => {
                        element.attachmentSettings.attachmentGrp = event as unknown as number;
                        this.customeElementDataInstUpdated();
                        if (!this.customElementData()[element.id]) {
                            this.customElementData()[element.id] = "";
                        }
                    };
                }
                if (element.elementType === 'spcDataEntry') {
                    this.customElementData()[element.bindValue] = true;
                    element.startSessionEvent = this.startSessionEvent.bind(this);
                    element.viewPastResultsEvent = this.viewPastResultsEvent.bind(this);
                    if (element.method == '%') {
                        element.methodDesc = this.lang().PERCENTAGE;
                    } else {
                        element.methodDesc = this.lang().FIXED_SIZE;
                    }
                    let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
                    if (element.method === '%') {
                        // element.sampleQty = Math.ceil((this.domain.selectedWorkOrderData.orderQty * 100) / sampleSize);
                        this.setSpcDataEntrySampleQtyForPercentage(element);
                    } else {
                        element.sampleQty = sampleSize;
                    }
                    element.showSpcDataEntryGrid = element.showSpcDataEntryGrid || false;
                    element.spcDataEntryListContainer = GRID_CONTAINERS_GENERIC_NAMES.SPC_DATA_ENTRY_LIST_CONTAINER + element.label;
                    element.spcDataEntryGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPC_DATA_ENTRY_GENERIC_NAME + element.label;
                    element.spcDataEntryList = element.spcDataEntryList || [];
                    element.spcDataEntryListConfig = this.getSpcDataEntryGridConfig(element);
                    element.spcDataEntryCanEdit = this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
                }
                if (element.elementType === 'timeLapseEvent') {
                    this.getMinStepSn(groupManagementInfo).then(minStepSn => {
                        let dataFetchParams: TimeLapseOperationDataRequestDTO = {
                            "businessUnit":   this.userData.businessUnit,
                            "gOperationPk":   objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.goperationPk : groupManagementInfo.gOperationPk,
                            "gUiElementPk":   element.guiElementsPk,
                            "opCodeRevision": objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision : groupManagementInfo.opcodeRevision,
                            "workOrder":      objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
                            "snsn":           minStepSn,
                            "screenName":     "specificInstructions"
                        };

                        if (element.snSpecInstructionsPk) {
                            dataFetchParams.modulePk = element.snSpecInstructionsPk;
                        } else if (instructionData && instructionData.instructionData && this.domain.showSpecInstIdx && instructionData.instructionData[this.domain.showSpecInstIdx]) {
                            dataFetchParams.modulePk = instructionData.instructionData[this.domain.showSpecInstIdx].snSpecInstructionsPk;
                        }

                        firstValueFrom(this.shopFloorExecutionService.getTimeLapseInfoGridData(dataFetchParams)).then(data => {
                            if (data.message) {
                                this.showWarningMessageOk(data.message);
                            } else {
                                if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                                    this.domain.timeLapseOperationBatchData = data;
                                    this.domain.isTimeLapseElementInStep = true;
                                    this.domain.timeLapseElementIndex = this.customDataCaptureInstView().indexOf(element);
                                    this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                                    this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                                    this.updateTimeLapseView( this.customDataCaptureInstView(), this.customInstElementsDataFromDb, this.customElementData(), groupManagementInfo);
                                    element.dataGrid = findDataGridByContainerName(this.domain.sfeTimeLapseInfoDataGridsOnGroup,
                                        this.sfeTimeLapseInfoGridContainer + element.elementId.toString());
                                    if (element.dataGrid) {
                                        this.sfeTimeLapseInfoGridHelper.set(element.elementId, new GridHelper(this.tipSharedService.angularDataService,
                                            this.sfeTimeLapseInfoGridContainer + element.elementId.toString(), this.sfeTimeLapseInfoGridGenericName,
                                            element.dataGrid.getGridInstance()));
                                    }
                                }
                            }

                            customElementCounter += 1;
                            if (customElementCounter == this.customDataCaptureInstView().length) {
                                resolveFunc();
                            }
                        });
                    });
                }
                if (element.elementType === 'customDataCalculation') {
                    element.dataFetched = false;
                    element.gridGenerated = false;
                    let customDataCalcGridMaintData = element.customGrid ? element.customGrid : [];
                    this.customDataCalcGridData.set(element.id, customDataCalcGridMaintData);
                    var gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[element.id]);
                    let customJson = {
                        "customGrid": gridData
                    };
                    let gridString = JSON.stringify(customJson);
                    let snCustomDataCalc = {
                        "customDataCalc": gridString,
                        "businessUnit":   this.userData.businessUnit,
                        "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementsFk":  element.guiElementsPk,
                        "elementId":      element.elementId,
                        "moduleName":     "SN"
                    };
                    this.currentSnCustomData.set(element.id, snCustomDataCalc);
                    this.customDataCalcGridData.set(element.id, lodash.cloneDeep(gridData));
                    this.currentCustomGrid.set(element.id, lodash.cloneDeep(this.customDataCalcGridData.get(element.id)));
                    this.editCustomDataRow.set(element.id, false);
                    this.numOfCustomRows.set(element.id, this.currentCustomGrid.get(element.id).length);
                    this.customDataCalculationElements.push(element);
                    this.elementIdtoCustomElement.set(element.id, this.customDataCalculationElements.length - 1);
                    element.dataGrid = findDataGridByContainerName(this.domain.customDataCalcDataGridsOnGroup, this.customDataCalcGridContainer + element.elementId.toString());
                    if (element.dataGrid) {
                        this.customDataCalcGridHelper.set(element.elementId, new GridHelper(this.tipSharedService.angularDataService,
                            this.customDataCalcGridContainer + element.elementId.toString(), this.customDataCalcGridGenericName + element.elementId.toString(),
                            element.dataGrid.getGridInstance()));
                        this.domain.customElementGridComponents.set(element.elementId, element.dataGrid);
                    }
                }

                if (element.elementType == 'recordAsset' && element.assetInputType == 'undefined') {
                    this.buildRecordAssetElementForUndefinedInputType(element);
                } else if (element.elementType === 'recordAsset') {
                    let getAssetSpecParam: GetGUiAssetSpecDataRequestDTO = {
                        "GUiCustomRecordsPk": this.customRecordDetail.guiCustomRecordsPk,
                        "GUiElementsId":      element.elementId,
                        "screenName":         "specificInstructions",
                        "businessUnit":       this.userData.businessUnit
                    };
                    this.shopFloorExecutionService.getGUiAssetSpecData(getAssetSpecParam).subscribe(data => {
                        if (data.message) {
                            let message = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.groupToRequiredAssetValMap = new Map();
                            if (data.assetSpecData && data.assetSpecData.length > 0) {
                                this.domain.recordAssetGroupsGridData = data.assetSpecData;
                            } else {
                                this.domain.recordAssetGroupsGridData = element.recordAssetGroupsGrid ? element.recordAssetGroupsGrid : [];
                            }
                            let subElements = [];
                            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                                let groupNames = [];
                                let groupsToShow = [];
                                this.domain.recordAssetGroupsGridData.forEach(record => {
                                    if (!groupNames.includes(record.groupName)) {
                                        this.groupToRequiredAssetValMap.set(record.groupNo, []);
                                        this.groupToRequiredAssetValMap.get(record.groupNo).push(record.assetValue);
                                        groupNames.push(record.groupName);
                                        groupsToShow.push(record);
                                    } else {
                                        if (isNullOrUndefined(this.groupToRequiredAssetValMap.get(record.groupNo))) {
                                            this.groupToRequiredAssetValMap.set(record.groupNo, []);
                                        }
                                        this.groupToRequiredAssetValMap.get(record.groupNo).push(record.assetValue);
                                    }
                                });
                                //TWJ-3721: For record asset segment, only group level required checkbox will be applicable
                                //therefore element isRequired needs to be derived from group level checkboxes
                                element.isRequired = false;
                                for (let j = 0; j < groupsToShow.length; j++) {
                                    let elem = lodash.cloneDeep(element);
                                    elem.required = groupsToShow[j].isRequired == 'T' ? true : false;
                                    elem.isReadOnly = elem.isReadOnlyOrig;
                                    element.isRequired = element.isRequired || elem.required;
                                    elem.drawRedBorder = elem.required;
                                    let label;
                                    if (element.assetInputType == 'assetNumber') {
                                        label = this.lang().RECORD_ASSET_NUMBER_WHEN_USED;
                                    } else if (element.assetInputType == 'assetFamily') {
                                        label = this.lang().RECORD_ASSET_FAMILY_WHEN_USED;
                                    }
                                    elem.label = label.replace('%1%', groupsToShow[j].groupName ?  groupsToShow[j].groupName : '');
                                    elem.id = element.id + "-" + j;
                                    elem.ngBlurEvent = this.assetNumberLostFocus.bind(this);
                                    elem.ngFocusEvent = this.assetNumberGotFocus.bind(this);
                                    elem.maxlength = 32;
                                    elem.hasValidInput = true;
                                    elem.labelOrig = elem.label;
                                    elem.groupNo = groupsToShow[j].groupNo;
                                    elem.bindValue = this.formKeyForRecordAssetDataSegment(element.elementId, groupsToShow[j].groupNo);
                                    subElements.push(elem);
                                }
                            } else {
                                let elem = lodash.cloneDeep(element);
                                elem.required = element.required == 'T';
                                elem.label = '""';
                                subElements.push(element);
                            }
                            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(subElements);
                            element.subElements = subElements;
                            subElements.forEach(subElement => {
                                subElement.dataSource = element.dataSource;
                            });
                        }

                        customElementCounter += 1;
                        if (customElementCounter == this.customDataCaptureInstView().length) {
                            resolveFunc();
                        }
                    });
                }

                if (!elementTypesThatRequiresToFetchMetaData.includes(element.elementType) || (element.assetInputType == 'undefined')) {
                    //increment the element counter and resolve if it reaches the last element
                    customElementCounter += 1;
                    if (customElementCounter == this.customDataCaptureInstView().length) {
                        resolveFunc();
                    }
                }
            });

            if(!fromCompletion) {
                this.domain.specInstDispalyComponentForGroup.buildSpecificInstructionView( this.customDataCaptureInstView(), this.memoText);

                //Get data grid instances and initialize grid helpers for all the custom data calculation grids
                let customDataCalElements: SfeTipQaUiElement[] = this.customDataCaptureInstView().filter(element => element.elementType == "customDataCalculation");
                customDataCalElements.forEach(customDataCalcElement => {
                    customDataCalcElement.dataGrid = findDataGridByContainerName(this.domain.customDataCalcDataGridsOnGroup, this.customDataCalcGridContainer + customDataCalcElement.elementId.toString());
                    if (customDataCalcElement.dataGrid) {
                        this.customDataCalcGridHelper.set(customDataCalcElement.elementId, new GridHelper(this.tipSharedService.angularDataService,
                            this.customDataCalcGridContainer + customDataCalcElement.elementId.toString(), this.customDataCalcGridGenericName + customDataCalcElement.elementId.toString(),
                            customDataCalcElement.dataGrid.getGridInstance()));
                        this.domain.customElementGridComponents.set(customDataCalcElement.elementId, customDataCalcElement.dataGrid);
                    }
                })

                //Get data grid instances and initialize grid helpers for all the time lapse info grids
                let timeLapseElements: SfeTipQaUiElement[] = this.customDataCaptureInstView().filter(element => element.elementType == "timeLapseEvent");
                timeLapseElements.forEach(timeLapseElement => {
                    timeLapseElement.dataGrid = findDataGridByContainerName(this.domain.sfeTimeLapseInfoDataGridsOnGroup,
                        this.sfeTimeLapseInfoGridContainer + timeLapseElement.elementId.toString());
                    if (timeLapseElement.dataGrid) {
                        this.sfeTimeLapseInfoGridHelper.set(timeLapseElement.elementId, new GridHelper(this.tipSharedService.angularDataService,
                            this.sfeTimeLapseInfoGridContainer + timeLapseElement.elementId.toString(), this.sfeTimeLapseInfoGridGenericName,
                            timeLapseElement.dataGrid.getGridInstance()));
                    }
                })
            }


            //this.domain.customElementsUpdated.set(false);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.customDataCaptureInstView());

            //Syncing subelements datasource to element dataSource for recordAsset
            let recordAssetElements = this.customDataCaptureInstView().filter(element => element.elementType == "recordAsset");
            if (recordAssetElements && recordAssetElements.length > 0) {
                recordAssetElements.forEach(element => {
                    if (element.subElements && element.subElements.length > 0) {
                        element.subElements.forEach(subElement => {
                            subElement.dataSource = element.dataSource;
                        });
                    }
                });
            }
        }
        return promise;
    }

    showSaveCancelChangesWarningMessage(): void {
        let warningMessage = this.lang().PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getQEValueForQuery(fromDashboard: boolean = false, dashboardParams: any = {}) {
        let QEValue = this.domain.parentScope.QEValue().toUpperCase().trim();
        if (fromDashboard && dashboardParams.QEValue) {
            QEValue = dashboardParams.QEValue.toUpperCase().trim();
        }
        return QEValue;
    }

    addQEMRUEntry(entry: string): void {
        if (entry) {
            switch (this.domain.QEChoice) {
                case "SN":
                    this.angularDataService.addMRUEntry("serialNumberMRU", entry);
                    break;
                case "PN":
                    this.angularDataService.addMRUEntry("partNumberMRU", entry);
                    break;
                case "LO":
                    this.angularDataService.addMRUEntry("operationMRU", entry);
                    break;
                case "NO":
                    this.angularDataService.addMRUEntry("operationMRU", entry);
                    break;
                case "WO":
                    this.angularDataService.addMRUEntry("workOrderMRU", entry);
                    break;
                case 'PLN':
                    this.angularDataService.addMRUEntry("planNumberMRU", entry);
                    break;
                case 'PLR':
                    this.angularDataService.addMRUEntry("planRevisionMRU", entry);
                    break;
                case 'NWC':
                    this.angularDataService.addMRUEntry("nextWorkCenterMRU", entry);
                    break;
                case 'LWC':
                    this.angularDataService.addMRUEntry("lastWorkCenterMRU", entry);
                    break;
                case 'PJ':
                    this.angularDataService.addMRUEntry("projectMRU", entry);
                    break;
                case 'PLC':
                    this.angularDataService.addMRUEntry("plannerMRU", entry);
                    break;
                default:
                    break;
            }
        }
    }

    qeQueryBegin(fromDashboard: boolean = false, dashboardParams: any = {}): void {

        if (this.domain.customElementsUpdated() || this.domain.isBatchRecordEdited()) {
            this.showSaveCancelChangesWarningMessage();
            return;
        }
        this.setQuickQueryEntry(true);
        this.domain.selectedWorkOrderData = {};
        this.domain.clearRevisionChangeWarningData();
        this.domain.parentScope.QEValue.set(this.getQEValueForQuery(fromDashboard, dashboardParams));
        // Update showRouteOperations via signal to maintain reactivity
        if (fromDashboard) {
            this.domain.updateCurrentInfo(info => {
                info.showRouteOperations = true;
                return info;
            });
        }
        //clearing originalOperationGridData list to fix a bug.
        //operations list would not clear when selecting a query with no operations
        this.setOriginalOperationGridData();
        if (this.domain.parentScope.QEValue() || fromDashboard) {
            // add item to the MRU list
            this.addQEMRUEntry(this.domain.parentScope.QEValue());

            // TODO what do we do when querying?
            let params: QueryRequestDTO = {
                "rStatus": 'A'
            };
            if (fromDashboard) {
                params = {
                    ...params,
                    ...dashboardParams
                };
            }
            let tempCondition: QueryConditionType = {};
            let crit: QueryConditionType[] = [ tempCondition ];
            this.setConditionForListQuery(params, tempCondition);
            let q = {
                "conditions": crit
            };
            //Add other modules with Active status here &&
            params.conditions = JSON.stringify(q);
            if (!fromDashboard) {
                this.domain.updateCurrentInfo(info => ({ ...info, lastQuery: params as any }));
                const gs = this.domain.gridStateInfo;
                gs.selectedHeaderRowIndex = null;
                gs.selectedHeaderRow = null;
                gs.shouldUpdateSelectionOnNextLoad = false;
                gs.allSelectedRows = [];
                gs.pageData?.clear();
                gs.selectedRowIndexesInPage?.clear();
            }
            if (!this.tipSharedService.stateInfoService.getCurrentState().includes("/app/shopfloorexecution/sfelist")) {
                this.navigateToListTab();
            } else {
                this.domain.listQuery.loadFunction(params, fromDashboard);
            }
        } else {
            if (this.domain.current.lastQuery) {
                if (this.tipSharedService.stateInfoService.getCurrentState().includes("/app/shopfloorexecution/sfelist")) {
                    this.domain.listQuery.refreshFunction();
                } else {
                    this.navigateToListTab();
                }
            }
        }
    }

    setConditionForListQuery(params: QueryRequestDTO, tempCondition: QueryConditionType): void {
        let op = "2";
        let curType = this.domain.getQueryType();
        switch (this.domain.QEChoice) {
            case "SN":
                params.queryType = "SFE_WO";
                tempCondition.columnValue = 178;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                if (curType !== "SFE_WO") {
                    this.domain.setQueryType("SFE_WO");
                    this.saveSessionVars();
                }
                break;
            case "PN":
                params.queryType = "SFE_WO";
                // params.showRouteOperations = true;
                tempCondition.columnValue = 166;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                if (curType !== "SFE_WO") {
                    this.domain.setQueryType("SFE_WO");
                    this.saveSessionVars();
                }
                break;
            case "LO":
                params.queryType = "SFE_TI";
                tempCondition.columnValue = 195;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                if (curType !== "SFE_TI") {
                    this.domain.setQueryType("SFE_TI");
                    this.saveSessionVars();
                }
                break;
            case "NO":
                params.queryType = "SFE_TI";
                tempCondition.columnValue = 198;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                if (curType !== "SFE_TI") {
                    this.domain.setQueryType("SFE_TI");
                    this.saveSessionVars();
                }
                break;
            case "WO":
                params.queryType = "SFE_WO";
                tempCondition.columnValue = 165;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                this.domain.setQueryType("SFE_WO");
                this.saveSessionVars();
                break;
            case 'PLN':
                params.queryType = 'SFE_WO';
                tempCondition.columnValue = 832;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                if ('SFE_WO' !== curType) {
                    this.domain.setQueryType('SFE_WO');
                    this.saveSessionVars();
                } break;

            case 'PLR':
                params.queryType = 'SFE_WO';
                tempCondition.columnValue = 833;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                if ('SFE_WO' !== curType) {
                    this.domain.setQueryType('SFE_WO');
                    this.saveSessionVars();
                }
                break;
            case 'LC':
                params.queryType = 'SFE_WO';
                tempCondition.columnValue = 892;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                if ('SFE_WO' !== curType) {
                    this.domain.setQueryType('SFE_WO');
                    this.saveSessionVars();
                }
                break;
            case "NO_COND":
                params.queryType = "SFE_WO";
                if (curType !== "SFE_WO") {
                    this.domain.setQueryType("SFE_WO");
                    this.saveSessionVars();
                }
                break;

            case "NWC":
                params.queryType = "SFE_WO";
                tempCondition.columnValue = 1396;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                this.domain.setQueryType("SFE_WO");
                this.saveSessionVars();
                break;

            case "LWC":
                params.queryType = "SFE_WO";
                tempCondition.columnValue = 1397;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                this.domain.setQueryType("SFE_WO");
                this.saveSessionVars();
                break;

            case "PJ":
                params.queryType = "SFE_WO";
                tempCondition.columnValue = 1398;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                this.domain.setQueryType("SFE_WO");
                this.saveSessionVars();
                break;

            case "PLC":
                params.queryType = "SFE_WO";
                tempCondition.columnValue = 1399;
                tempCondition.operationValue = op;
                tempCondition.criteriaValue = [ this.domain.parentScope.QEValue() ];
                this.domain.setQueryType("SFE_WO");
                this.saveSessionVars();
                break;
            default:
                return;
        }
    }

    saveSessionVars(): void {
        let QEChoice = this.domain.QEChoice == "NO_COND" ? "WO" : this.domain.QEChoice;
        let queryType = this.domain.getQueryType();
        let userPref = {
            "QEChoice":  QEChoice,
            "queryType": queryType
        };
        let userPreference = JSON.stringify(userPref); //Angular toJson strips out any $$ properties.

        let params: UserSettingsRequestDTO = {
            "loginId": this.userData.loginId,
            "lData":   userPreference
        };
        this.shopFloorExecutionService.saveSFSessionVars(params).subscribe(result => {
            if (result?.message) {
                this.showWarningMessageOk(result.message);
            }
        });
    }

    validateLessSerialNumerOnWorkOrder(numberOfAssignedSerials = lodash.size(this.domain.workOrderSerialNumbers),
    workOrderQty = lodash.get(this, "domain.selectedWorkOrderData.orderQty", 0)): boolean {
        if (this.domain.selectedWoHasLessSerialThanOrderQty) {
            this.messageDialogBoxService.show(this.domain.getPreventionMessageForLessSerialOnAWorkOrder(numberOfAssignedSerials, workOrderQty),
                MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    preventNonHostStepLaborCharging(): boolean {
        return (this.userData.businessUnitObj.gBusinessUnitExt && this.userData.businessUnitObj.gBusinessUnitExt.prvntNonHostStepLaborChrg == 'T'
        && (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.fromHost != 'T'));
    }

    initiateMultiClock(fromGroupManagement: boolean = false): void {
        this.clockOnFromGroupManagement = fromGroupManagement;
        this.domain.clockMode = "multiOn";
        this.takeActionOnClockSelection();
    }

    initiateClockOn(): Promise<void>  {
        this.domain.clockMode = "on";
        return this.takeActionOnClockSelection();
    }

    takeActionOnClockSelection(fromStateChange: boolean = false): Promise<void> {
        this.domain.multipleOperationClockOnWarningGridData = [];
        return this.fetchMultipleOperationClockOnWarningData().then(() => {
            if ((this.domain.multipleOperationClockOnWarningGridData.length > 0 && fromStateChange)
                || this.domain.multipleOperationClockOnWarningGridData.length > 1
                || (this.domain.multipleOperationClockOnWarningGridData.length == 1
                    && (this.clockOnFromGroupManagement || !this.checkIfClockedOntoSelectedOpStep(this.domain.multipleOperationClockOnWarningGridData[0])))) {
                this.domain.tipSfeMultiOpClockComponent.loadComponent().then(element => {
                    element.openMultiOpClockWarningModal(this.domain.multipleOperationClockOnWarningGridData);
                });
            } else {
                this.sfeClockMultiOpCheckOverMethod(fromStateChange);
            }
        });
    }

    fetchMultipleOperationClockOnWarningData(): Promise<void> {
        let warningDataFetchParam: SFEClockRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "transactType": "I"
        };
        return firstValueFrom(this.shopFloorExecutionService.getSfeMultipleOperationClockOnWarningData(warningDataFetchParam)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else if (data.sfeClockData && data.sfeClockData.length > 0) {
                this.domain.multipleOperationClockOnWarningGridData = data.sfeClockData;
            }
        }).catch(error => {
            console.error('Error fetching multiple operation clock data:', error);
            this.messageDialogBoxService.show(error?.message || 'An error occurred while fetching clock data', MESSAGE_DIALOG_BOX.OK);
        });
    }

    checkIfClockedOntoSelectedOpStep(clockOnRecord): boolean {
        return clockOnRecord && this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord
            && this.domain.currentOperationInfo.woOperationStepRecord.workOrder == clockOnRecord.workOrder && this.domain.currentOperationInfo.woOperationStepRecord.stepOrder == clockOnRecord.stepOrder && this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub == clockOnRecord.stepOrderSub;
    }

    sfeClockMultiOpCheckOverMethod(fromMutliOpClocModal: boolean = false, clockedOffRecords?: any): void {
        if (isNullOrEmpty(this.domain.clockMode) && fromMutliOpClocModal) {
            this.navigate([this.domain.stateChangeGoingState], this.domain.stateChangeParam);
        } else if (this.domain.clockMode == "multiOn") {
            if (fromMutliOpClocModal) {
                this.performMultiClockAfterMultiOpClockModal(clockedOffRecords);
            } else {
                this.performMultiClock();
            }
        } else if (this.domain.clockMode == "on") {
            this.performClockOn();
        } else if (this.domain.clockMode == "off" && !fromMutliOpClocModal) {
            this.clockOff();
        }
    }

    performMultiClockAfterMultiOpClockModal(clockedOffRecords: any): void {
        let alreadyClockedOffDomainRow = null;
        let selectedDomainRow = lodash.get(this, "domain.currentOperationInfo.woOperationStepRecord", null);
        if (!this.clockOnFromGroupManagement && selectedDomainRow != null && clockedOffRecords != null && clockedOffRecords.length != 0) {
            alreadyClockedOffDomainRow = clockedOffRecords.find(row => row.workOrder == selectedDomainRow.workOrder
                && row.stepOrder == selectedDomainRow.stepOrder && row.stepOrderSub == selectedDomainRow.stepOrderSub);
        }
        if (alreadyClockedOffDomainRow == null) {
            //The selected sfe domain operation step row has not already been processed, therefore proceed with clock on prompt
            this.performMultiClock();
        } else {
            this.refreshMultiClockState();
        }
    }

    performMultiClock(): void {
        this.domain.tipSfeClockComponent.runMultiClock(this.userData, this.domain);
    }

    performClockOn(): void {
        if (this.shouldPreventCurrentOperationToComplete()) {
            return;
        }
        this.doExtendChecks = true;
        this.selectCurrentOperation();
        this.checkForTimeLapseWarning().then(() => {
            this.domain.tipSfeClockComponent.runClockOn(this.userData.loginId, this.domain, this.userData).then(result => {
                if (result.lessSerialValidationFailed) {
                    return;
                }
                let hasOpenNcList = lodash.has(this.domain.currentOperationInfo, 'openNcList');
                if (result.clockedOn) {
                    if (result.userId == this.userData.loginId) {
                        this.getClockState();
                    } else {
                        this.getClockState(result.userId);
                    }
                    this.setWorkOrderToWIPIfStatusIsREL();
                    if (hasOpenNcList) {
                        this.domain.currentOperationInfo.isOperationEditable = true;
                        this.domain.currentOperationInfo.isOperationReadOnly = false;
                        this.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                        this.domain.currentOperationInfo.isActionItemsReadOnly = false;
                    }
                } else {
                    if (hasOpenNcList) {
                        this.domain.currentOperationInfo.isOperationEditable = false;
                        this.domain.currentOperationInfo.isOperationReadOnly = false;
                        this.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                        this.domain.currentOperationInfo.isActionItemsReadOnly = false;
                    }
                }
            });
        });
    }

    refreshMultiClockState() {
        if (this.domain.currentOperationInfo.woOperationStepRecord) {
            this.updateSfeClockStateForCurrentSelectedOperationStep(this.domain.currentOperationInfo.woOperationStepRecord);
        }
    }

    selectCurrentOperation(): void {
        let selectedOperationStepsn = (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.stepSn) ? this.domain.currentOperationInfo.woOperationStepRecord.stepSn : null;
        if (selectedOperationStepsn) {
            let alreadySelectedOperation = this.domain.originalOperationGridData().find(x => (x.stepSn == selectedOperationStepsn && x.operationStatus != 'C'));
            if (alreadySelectedOperation) {
                this.domain.opResIndex = this.domain.opGridResults.indexOf(this.domain.currentOperationInfo.woOperationStepRecord);
                this.setCurrentOperation(alreadySelectedOperation);
            }
        }
    }


    noRoutingModal(): void {
        this.showWarningMessageOk('NO_ROUTING_EXISTS_FOR_WORK_ORDER');
    }

  getDataSegmentSupOverrideList(element: any, isInstructionScreen: boolean): void {
        let params: DataSegmentOverrideRequestDTO = {
            'batchPk':         this.domain.currentSelectedBatch().sfeBatchRecordsPk,
            'businessUnit':    this.userData.businessUnit,
            'elementId':       element.elementId,
            'elementRevision': element.revision
        };
        this.domain.materialExpirViewOverrideGridData = [];
        this.shopFloorExecutionService.getDataSegmentOverrideList(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    this.domain.materialExpirViewOverrideGridData = data.dataSegmentSupOverrideList || [];
                    if (isInstructionScreen) {
                        showModal('#dataSegmentSupOverrideModal');
                    } else {
                        showModal('#materialExpirViewOverrideModal');
                    }
                }
            });
    }

    getMaterialExpirViewOverrideGridConfig(self: any, container: string):TipGridConfig<DataSegmentSupOverride | MaterialExpirSupOverride> {
        if (!self) {
            self = this;
        }
        let gridConfig = GridComponent.getGridDefaultConfig(container);
        gridConfig.columns = self.shopFloorExecutionService.getMaterialExpirViewOverrideGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar" : 'always'
        };
        gridConfig.height = 200;
        gridConfig.onContentReady = (e) => {
            let veiwOverrideGridData = e.component.getVisibleRows().map(row => row.data);
            if (veiwOverrideGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData &&  e.selectedRowsData.length > 0) {
                this.domain.viewOverrideAttachSettings.attachmentGrp = e.selectedRowsData[0].overrideAttachmentGrp;
                this.domain.currentSelectedViewOverrideRecord = e.selectedRowsData[0];
            } else {
                this.domain.viewOverrideAttachSettings.attachmentGrp = 0;
            }
        };
        return gridConfig;
    }

    initViewOverrideAttach(): void {
        this.domain.viewOverrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.domain.viewOverrideAttachSettings);
    }

    setCustomeElementsReadonlyFlag(customElements, isReadOnly, forInstructions?, groupManagementInfo?) {
        if (customElements && customElements.length > 0) {
            customElements.forEach(element => {
                element.isReadOnly = isReadOnly;
                element.isViewOnlyUser = isReadOnly;
                if (element.elementType === "recordAsset") {
                    if (element.subElements && element.subElements.length > 0) {
                        element.subElements.forEach(subElement => {
                            subElement.isReadOnly = element.isReadOnly;
                        });
                    }
                }
                if (element.elementType === 'attachmentbarWithTextarea') {
                    element.attachmentSettings = this.getAttachmentSettings(forInstructions, groupManagementInfo);
                }
            });
        }
    }

    createDefferForSingleQuantity() {
        this.domain.customInstViewNBatchInfoDeferredForSingleQtyWo;
        return new Promise<SfeTipQaUiElement[]>((resolve) => this.domain.customInstViewNBatchInfoDeferredForSingleQtyWo = resolve);
    }

    triggerAutomaticBatchCreationForSingleQtyWO(customDataCapture: SfeTipQaUiElement[], isFromSfeInstruction: boolean): void {
        let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement() ? this.domain.selectedGroupManagementWoTabListingRow : null;
        let orderQty = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrderQty : this.domain.orderQty;
        if (lodash.size(customDataCapture) > 0 && lodash.size(this.domain.batchList) === 0 && orderQty === 1) {
            if (!this.priorStepIncomplete()) {
                this.createBatchClicked(groupManagementInfo, isFromSfeInstruction);
            }
        }
    }

    createBatchClicked(groupManagementInfo?: OperationStepBatchDTO, isFromSfeInstruction: boolean = false): void {
        if(this.shouldPreventCurrentOperationToComplete()) {
            return;
        }
        if (this.userData.businessUnitObj.gBusinessUnitExt && this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && !this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo)) {
            this.domain.tipSfeClockComponent.runClockOn(this.userData.loginId, this.domain, this.userData).then(result => {
                if (result.lessSerialValidationFailed) {
                    return;
                }
                if (result.clockedOn) {
                    this.refreshSfeOperationQuickGrid();
                    this.getClockState();
                }
                this.validateAndInitiateBatchCreation(groupManagementInfo, isFromSfeInstruction);
            });
        } else {
            this.validateAndInitiateBatchCreation(groupManagementInfo, isFromSfeInstruction);
        }
    }

    validateAndInitiateBatchCreation(groupManagementInfo?: OperationStepBatchDTO, isFromSfeInstruction: boolean = false): void {
        this.domain.nonSerializedWorkingQty = null;
        let orderQty = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrderQty : this.domain.currentOperationInfo.woOperationStepRecord.stepQty;
        if (orderQty == this.domain.totalBatchQty) {
            let preventionMsg = this.getVariMessage("NO_REMAINING_WORKING_QUANTITY_AVAILABLE_FOR_THIS_OPERATION");
            this.messageDialogBoxService.show(preventionMsg, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (!this.domain.isTimeLapseElementInStep || this.domain.workOrderSerializable()) {
            if (orderQty === 1) {
                this.initiateNewBatchRecord(groupManagementInfo, isFromSfeInstruction, false);
            } else if ( this.domain.workOrderSerializable()) {
                this.initiateNewBatchRecord(groupManagementInfo, isFromSfeInstruction, true);
            } else {
                this.openWorkingQuantityModal(orderQty).then((data) => {
                    if (data) {
                        this.initiateNewBatchRecord(groupManagementInfo, isFromSfeInstruction, false);
                    }
                });
            }
            return;
        }
        if(this.domain.timeLapseNonSerializedBatchSelectDataGrid) {
            let dataGrid = this.domain.timeLapseNonSerializedBatchSelectDataGrid.getGridInstance();
            dataGrid.deselectAll();
        }
        this.domain.currentSelectedTimeLapseBatchRecord = null;
        showModal('#timeLapseNonSerializedBatchSelectPrompt');
    }

    openWorkingQuantityModal(orderQty: number): Promise<boolean> {
        this.domain.nonSerializedWorkingQty = orderQty - this.domain.totalBatchQty;
        showModal('#nonSerializedWorkingQuantityModal');
        return new Promise<boolean>((resolve) => this.domain.workingQtyModalDeffer = resolve);
    }

    initiateNewBatchRecord(groupManagementInfo?: OperationStepBatchDTO, isFromSfeInstruction?: boolean, openSerialModal?: boolean): void {
        this.domain.isBatchRecordEdited.set(true);
        this.domain.isNewBatch = true;
        this.domain.currentSelectedBatch.set({});
        this.updateBatchLockStatus(0, false);
        this.setCurrentBatchSerialNumbers();
        let orderQty = !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrderQty :
        this.getStepQty();
        if (orderQty === 1) {
            this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: 1 }));
        } else if (!this.domain.workOrderSerializable()) {
            this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: this.domain.nonSerializedWorkingQty === null ? orderQty - this.domain.totalBatchQty : this.domain.nonSerializedWorkingQty }));
        }

        let highestBatchNumber = this.domain.batchNumbers && this.domain.batchNumbers.length > 0
            ? parseInt(this.domain.batchNumbers[this.domain.batchNumbers.length - 1]) + 1 : 1;
        if (highestBatchNumber >= 100) {
            this.domain.currentSelectedBatch().batchNumber = highestBatchNumber.toString();
        } else if (highestBatchNumber >= 10) {
            this.domain.currentSelectedBatch().batchNumber = "0" + highestBatchNumber;
        } else {
            this.domain.currentSelectedBatch().batchNumber = "00" + highestBatchNumber;
        }
        this.domain.currentSelectedBatch().status = "O";
        this.domain.currentSelectedBatch().businessUnit = !objectIsEmpty(groupManagementInfo) ?
            groupManagementInfo.businessUnit : this.domain.currentOperationInfo
                .woOperationStepRecord.businessUnit;
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        this.newBatchIndex = highestBatchNumber - 1;
        this.domain.batchList.push(this.domain.currentSelectedBatch());
        this.domain.currentBatchSerialNumbers = [];
        this.recordIsViewOnly.set(((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep())
            && !groupManagementInfo) || sfeViewOnly || !this.doesUserHaveSkill());

        this.domain.isBatchRecordEdited.set(!this.recordIsViewOnly());
        this.domain.customElementsUpdated.set(!this.recordIsViewOnly());

        //Load custom data capture elements
        //Need to test further
        if (objectIsEmpty(groupManagementInfo) && !isFromSfeInstruction) {
            let promise1 = this.loadCustomElements();
            Promise.all([ promise1 ]).then(data => {
                if (this.domain.snTransHistSnList) {
                    this.dataCaptureIndex = this.domain.snTransHistSnList.length - 1;
                }
                if (this.domain.fromSfeInstruction && this.domain.currentSelectedTimeLapseBatchRecord) {
                    //Need to save the copy for instruction batch records as the original time lapse selected batch
                    //row gets cleared after populating data to time lapse segment
                    this.domain.copyOfSelectedTimeLapseBatchRec = lodash.cloneDeep(this.domain.currentSelectedTimeLapseBatchRecord);
                }
                if (this.customElementsDataFromDb) {
                    this.updateView(this.customElementsDataFromDb, null, this.domain.currentSelectedBatch(), false, groupManagementInfo);
                    this.updatePieceLevelElementsData(this.customElementsDataFromDb, this.domain.currentSelectedBatch());
                    this.loadSfeUILayout(groupManagementInfo);
                    this.loadPieceLevelDataCaptureGrid(groupManagementInfo);
                }
                this.domain.dispatchEvent('BATCH_NUMBER_UPDATE');
            });
        } else if (isFromSfeInstruction) {
            this.domain.dispatchEvent('BATCH_NUMBER_UPDATE');
        }
        if (openSerialModal) {
            this.domain.isAllocateSerialModalOpenFromAddButton = true;
            if (isFromSfeInstruction) {
                this.domain.isFromSfeInstruction = true;
            }
            this.selectSerialClicked();
        }
    }

    loadPieceLevelDataCaptureGrid(groupManagementInfo: OperationStepBatchDTO): void {
        this.pieceLevelElementsGridCanEdit.set(!this.recordIsViewOnly());
        this.showPieceDataHistory.set(false);
        this.pieceLevelElementsConfigGenericName = 'pieceLevelDataCapture' + (!objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord.operationCode);
        this.pieceLevelGridFirstRender = true;
        this.pieceLevelElementsGridConfig = this.getPieceLevelElementsGridConfig(this);
        let dataGrid = this.domain.pieceLevelDataCaptureDataGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.refresh();
        }
    }

        //! TODO
    getPieceLevelElementsGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.pieceLevelDataCaptureGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.shopFloorExecutionService.getDefaultColumnsForPieceLevelDataSegments(this.lang());
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.pieceLevelElementsGridCanEdit(),
        };
        gridConfig['stateStoring'] = {
            "enabled":       true,
            "savingTimeout": 5000,
            "type":          'custom',
            "customLoad":   () => {
                return this.angularDataService.getGridLayout(this.getUser(), this.pieceLevelElementsConfigGenericName, null);
            }
        };
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        gridConfig['onCellClick'] = (e) =>{
            if (e.data && e.rowType == 'data') {
                this.currentSelectedPieceRecord = e.key;
                e.component.selectRows(e.key, false);
            }
        };
        gridConfig['onEditingStart'] = (e) => {
            if (this.currentSelectedPieceRecord == e.data) {
                this.currentSelectedPieceRecord = e.data;
                this.oldData = lodash.cloneDeep(this.currentSelectedPieceRecord);
                this.changeSelectedRow();
                e.cancel = true;
                if (this.showPieceDataHistory() || !this.showActiveCustomElementValue()) {
                    e.cancel = true;
                    return;
                }
                if (e.column && e.column.dataField && e.column.dataField != 'serialNum') {
                    e.cancel = false;
                }
                if (e.column.dataField == 'serialNum' || e.column.dataField == 'whoModified' || e.column.dataField == 'dateModified' ||  e.column.dataField == 'revision') {
                    e.cancel = true;
                } else if (!this.incompleteSerialNumbers.includes(e.data.serialNum)) {
                    if (this.serialNumbersGridData() && this.serialNumbersGridData().length > 0) {
                        //serialize workorder
                        e.cancel = true;
                    } else if (!this.serialNumbersGridData() || this.serialNumbersGridData().length == 0) {
                        let rowIndex = this.pieceLevelElementsGridData().indexOf(e.data);
                        let currentOp = this.domain.currentOperationInfo;
                        let completedQty = currentOp.woOperationStepRecord.qtyMfg ? currentOp.woOperationStepRecord.qtyMfg : 0;
                        if  ((rowIndex + 1) > completedQty) {
                            //Don't do anything
                        } else {
                            //If there is 5 piece non serilized work order and 3 qty are completed then don't aloow editing of row 1, 2 and 3. Only row 4 and 5 should be editable
                            e.cancel = true;
                        }
                    }
                }
            }
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            if (this.pieceLevelGridFirstRender && this.pieceLevelDataCaptureView && this.pieceLevelDataCaptureView.length > 0) {
                this.pieceLevelGridFirstRender = false;

                //delete dynamic columns from previous setup
                let defaultColumnDataFields = this.shopFloorExecutionService.getDefaultColumnsForPieceLevelDataSegments(this.lang()).map(column => (column as Column).dataField);
                let dynamicColumnsFromPreviousSetup = e.component.getVisibleColumns().filter(column => !defaultColumnDataFields.includes(column.dataField));
                dynamicColumnsFromPreviousSetup.forEach(column => {
                    e.component.deleteColumn(column.dataField);
                });

                //add dynamic column from current piece capture view
                let customDataCaptureView: SfeTipQaUiElement[] = this.pieceLevelDataCaptureView();
                for (let i: number = 0; i < customDataCaptureView.length; i++) {
                    if (customDataCaptureView[i].dataCaptureLevel == 'P') {
                        let column: TipGridColumn = {
                            "alignment":          'center',
                            "dataField":          (customDataCaptureView[i].elementId).toString(),
                            "caption":            customDataCaptureView[i].label,
                            "dataType":           this.getColumnDataTypeByElement(customDataCaptureView[i].elementType) as DataType,
                            "calculateCellValue": function (data) {
                                let cellField = (customDataCaptureView[i].elementId).toString();
                                if (self.getColumnDataTypeByElement(customDataCaptureView[i].elementType) == "boolean") {
                                    return  data[cellField]  ===  true;
                                }
                                return  data[cellField];
                            }
                        };
                        if (customDataCaptureView[i].elementType == 'dropdown') {
                            column.lookup = {
                                "dataSource": function () {
                                    let dropDownOptions = {
                                        "store": customDataCaptureView[i].dropdownselection as TipQaDropDownSelectOptions[]
                                    };
                                    return dropDownOptions;
                                },
                            }
                        }
                        if (customDataCaptureView[i].isRequired) {
                            column.cssClass = "required";
                        }
                        e.component.addColumn(column as Column);
                    }
                }
            }
            let pieceLevelElementsGridData = e.component.getVisibleRows().map(row => row.data);
            if (pieceLevelElementsGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 || this.pieceLevelGridDataChanged) {
                    this.pieceLevelGridDataChanged = false;
                    e.component.selectRowsByIndexes([0]);
                    this.currentSelectedPieceRecord = pieceLevelElementsGridData[0];
                    if (this.currentSelectedPieceRecord  && this.currentSelectedPieceRecord.pieceSequence != null) {
                        this.disableDeletePieceRow.set(false);
                    } else {
                        this.disableDeletePieceRow.set(true);
                    }
                } else {
                    e.component.selectRows(this.currentSelectedPieceRecord, false);
                }
            }
        };
        gridConfig['onRowUpdated'] = (e) => {
            this.customeElementDataUpdated();
        };
        return gridConfig;
    }

    selectSerialClicked(groupManagementInfo?: OperationStepBatchDTO): void {
        if (!this.domain.isTimeLapseElementInStep) {
            this.openSelectSerialModal(groupManagementInfo);
            return;
        }

        if (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length > 0) {
            let serials = [];
            this.domain.batchList.forEach(batchRecord =>  {
                if (this.domain.currentSelectedBatch().batchNumber != batchRecord.batchNumber && this.domain.batchToSerialNumsMap.has(batchRecord.batchNumber)) {
                    let batchSerialRecords = this.domain.batchToSerialNumsMap.get(batchRecord.batchNumber)
                        .map(record => record.gSerialAssignPk);
                    let batchSerials = this.domain.workOrderSerialNumbers.filter(function(x) {
                        return batchSerialRecords.includes(x.gserialAssignPk);
                    }).map(x => x.serialnum);
                    serials  = serials.concat(batchSerials);
                }
            });
            this.domain.timeLapseBatchSelectGridData.forEach(row => {
                row.isAssigned = serials.includes(row.serialNumber);
            });
        }

        this.domain.currentSelectedTimeLapseBatchRecords = [];
        if (this.domain.currentBatchSerialNumbers && this.domain.currentBatchSerialNumbers.length > 0) {
            this.domain.currentSelectedTimeLapseBatchRecords = this.domain.timeLapseBatchSelectGridData.filter(row => {
                let index = this.domain.currentBatchSerialNumbers.findIndex(x => x.serialnum == row.serialNumber);
                return index > -1;
            });
        }
        let dataGrid = this.domain.timeLapseSerializedBatchSelectDataGrid.getGridInstance();
        dataGrid.refresh();
        dataGrid.repaint();
        dataGrid.selectRows([this.domain.currentSelectedTimeLapseBatchRecords], false);

        this.domain.timeLapseSerializedBatchPromptFirstLoad = true;

        showModal('#timeLapseSerializedBatchSelectPrompt');
    }

    changeSelectedRow(): void {
        let dataGrid = this.domain.pieceLevelDataCaptureDataGrid.getGridInstance();
        dataGrid.selectRows(this.currentSelectedPieceRecord, false);
        if (this.currentSelectedPieceRecord && this.currentSelectedPieceRecord.pieceSequence != null) {
            this.disableDeletePieceRow.set(false);
        } else {
            this.disableDeletePieceRow.set(true);
        }
    }

    getColumnDataTypeByElement(elementType: string): string {
        let columnType = null;
        switch (elementType) {
            case "date":
                columnType = elementType;
                break;
            case "datetime":
                columnType = elementType;
                break;
            case "number":
                columnType = elementType;
                break;
            case "checkbox":
                columnType = "boolean";
                break;
            default:
                columnType = "string";
                break;
        }
        return columnType;
    }

    openSelectSerialModal(groupManagementInfo?: OperationStepBatchDTO, isFromPartialComplete: boolean = false, isFromPartialBatchComplete?: boolean): void {
        this.isFromPartialBatchComplete.set(isFromPartialBatchComplete);
        let buildSerialNumberList = (isFromPartialComplete && !this.domain.isFromPartialComplete) || !isFromPartialComplete || isFromPartialBatchComplete;
        this.domain.isFromPartialComplete = isFromPartialComplete;
        if (buildSerialNumberList) {
            this.domain.serialNumbers = [];
            this.domain.assignedSerialNumbers = [];
        }
        this.preCompletionValidation(this.domain.workOrderSerialNumbers, false, groupManagementInfo, this.isStepAlreadyReversedFromComplete).then(() => {
            this.domain.serialNumbersClickOK = this.selectSerialModalClickOk;
            if (buildSerialNumberList) {
                if (this.enableCustomDataCapture() || !objectIsEmpty(groupManagementInfo)
                    || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
                    if (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length > 0) {
                        let serials = lodash.cloneDeep(this.domain.workOrderSerialNumbers);
                        this.setOpenSerialsForCompletion(serials);
                    }
                    if (this.domain.currentBatchSerialNumbers && this.domain.currentBatchSerialNumbers.length > 0) {
                        this.domain.assignedSerialNumbers = this.domain.currentBatchSerialNumbers.map(record => record.serialnum);
                    }
                } else {
                    if (this.domain.batchList && this.domain.batchList.length > 0) {
                        //Filter out serials which will be processed under group management
                        let serials = this.domain.workOrderSerialNumbers.filter(serialRecord => this.domain.notCompletedSerials.includes(serialRecord.serialnum));
                        this.setOpenSerialsForCompletion(serials);
                    } else {
                        this.domain.serialNumbers = this.domain.notCompletedSerials;
                    }
                }
                if (this.domain.serialNumbers && this.domain.serialNumbers.length == 1 && this.getOrderQtyOfGroupOrWorkOrder() == 1 && !isFromPartialComplete) {
                    this.snCompletionRightAllBeforeLoadingModal();
                }
                this.storeTempSNsForPartialCompleteModal();
            }
            showModal("#serialCompletionModal");
            this.refreshDataSource.update(v => v + 1);
            this.domain.refreshSerialModal.update(v => v + 1);
        });
    }

    setOpenSerialsForCompletion(serialNumbers: GSerialAssign[]) {
        if (serialNumbers && serialNumbers.length > 0) {
            this.domain.batchList.forEach(batchRecord =>  {
                if (this.domain.batchToSerialNumsMap.has(batchRecord.batchNumber)) {
                    let batchSerialRecords = this.domain.batchToSerialNumsMap.get(batchRecord.batchNumber)
                        .map(record => record.gSerialAssignPk);

                    let batchSerials = this.domain.workOrderSerialNumbers.filter(function(x) {
                        return batchSerialRecords.includes(x.gserialAssignPk);
                    }).map(x => x.serialnum);

                    serialNumbers  = serialNumbers.filter(function (x) {
                        return !batchSerials.includes(x.serialnum);
                    });
                }
            });
            //Unassigned serial numbers
            this.domain.serialNumbers = serialNumbers.map(record => record.serialnum);
        }
    }

    getOrderQtyOfGroupOrWorkOrder(): number {
        let orderQuantity: number;
        if (!objectIsEmpty(this.domain.selectedGroupManagementWoTabListingRow)) {
            orderQuantity = this.domain.selectedGroupManagementWoTabListingRow.workOrderQty;
        } else {
            orderQuantity = this.getStepQty();
        }
        return orderQuantity;
    }

    snCompletionRightAllBeforeLoadingModal(): void {
        // similar method as above, but instead of JQuery using logic since ui is not loaded yet
        let serialNumbersList: string[] = lodash.get(this, 'domain.serialNumbers', []);

        let serialNumbers: string[] = serialNumbersList.filter(serial => !this.doesSerialHaveScrapStatus(serial));
        let selectedOpts: { value: string; }[] = serialNumbers.map(row => ({ "value": row })); // mocking
        if (this.validateSnCompletionRight(serialNumbers)) {
            this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
            if (this.enableCustomDataCapture() || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
                this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                    if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                        this.domain.isBatchRecordEdited.set(true);
                    }
                });
            }
        }
    }


    storeTempSNsForPartialCompleteModal(): void {
        this.domain.tempSerialNumbers = lodash.cloneDeep(this.domain.serialNumbers);
        this.domain.tempAssignedSerialNumbers = lodash.cloneDeep(this.domain.assignedSerialNumbers);
    }

    doesSerialHaveScrapStatus(serial): boolean {
        return  lodash.get(this, 'domain.scrapStatusBySerial', {})[serial];
    }

    validateSnCompletionRight(selectedOpts: string[]): boolean {
        let failedPreReleaseMaterialSerialNumbers = [];
        for (let option of selectedOpts) {
            if (option in this.domain.failedPreReleaseMaterialSerialNumbers) {
                failedPreReleaseMaterialSerialNumbers.push(option);
            }
        }
        let failedOpSerialNumbers = [];
        for (let option of selectedOpts) {
            if (option in this.domain.failedOpSerialNumbers) {
                failedOpSerialNumbers.push(option);
            }
        }
        let openNcSerialNumbers = [];
        for (let option of selectedOpts) {
            if (option in this.domain.openNcSerialNumbers) {
                openNcSerialNumbers.push(option);
            }
        }
        let warningLines = [];
        if (failedPreReleaseMaterialSerialNumbers.length > 0) {
            warningLines.push(this.getVariMessage('UNABLE_TO_COMPLETE_PRE_RELEASE_MATERIAL_SERIAL_NUMBERS').replace('%1%', failedPreReleaseMaterialSerialNumbers.join(', ')));
        }
        if (failedOpSerialNumbers.length > 0) {
            warningLines.push(this.getVariMessage('UNABLE_TO_COMPLETE_PRIOR_OPERATION_INCOMPLETE_SERIAL_NUMBERS').replace('%1%', failedOpSerialNumbers.join(', ')));
        }
        if (openNcSerialNumbers.length > 0) {
            warningLines.push(this.getVariMessage('UNABLE_TO_COMPLETE_OPEN_NC_SERIAL_NUMBERS').replace('%1%', openNcSerialNumbers.join(', ')));
        }
        if (warningLines.length > 0) {
            this.warningMessage.set(warningLines.join('\n'));
            this.messageDialogBoxService.show(this.warningMessage(), MESSAGE_DIALOG_BOX.OK).then(() => {
                $("#" + this.focusId).trigger("focus");
            })
            return false;
        } else {
            return true;
        }
    }

    // Serialized completion
    manageAssignedUnassignedSerials(arrayFrom: string[], arrayTo: string[], selectedOpts: JQuery<HTMLOptionElement>|{ value: string; }[]): void {
        if (selectedOpts) {
            for (let i = 0; i < selectedOpts.length; i++) {
                let elementIndex = arrayFrom.indexOf(selectedOpts[i].value);
                if (elementIndex > -1) {
                    arrayTo.push(arrayFrom[elementIndex]);
                    arrayFrom.splice(elementIndex, 1);
                }
            }
        }
    }

    loadSnTransHist(groupManagementInfo: OperationStepBatchDTO): Promise<number|void> {
        this.domain.snTransHistSnList = [];
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let currentOp = this.domain.currentOperationInfo;
            let params: GetGSerialAssignRecordsRequestDTO = {
                "workOrder":    !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit,
                "operation":    !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : currentOp.woOperationStepRecord.operationCode,
                "stepOrder":    !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder : currentOp.woOperationStepRecord.stepOrder,
                "subStepOrder": !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.setpOrderSub : currentOp.woOperationStepRecord.stepOrderSub,
                "controlMfg":   !objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opControlManufacturing : currentOp.operation.opControlManufacturing
            };
            return firstValueFrom(this.shopFloorExecutionService.getSnTransHistForWoStep(params)).then(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (data.snTransHist && data.snTransHist.length > 0) {
                        this.domain.snTransHistSnList = data.snTransHist.map((record) => {
                            return record.snsn;
                        });
                    }
                    this.domain.snTransHistSnList.push(0);
                }
            });
        }
    }

    showSideBar(): void {
        $('body').addClass("page-sidebar-closed");
        $('#sideBarMenu').addClass("page-sidebar-menu-closed");
        // document.getElementById("operationQuickView").style.width = "";
        this.domain.firstPaneSize = this.domain.secondPaneSize = 50; // default value in percent

        let params: GetSplitterSettingsRequestDTO = {
            "loginId": this.userData.loginId,
            "moduleId": 'WEB',
            "screenName": "ShopFloorSplitter",
        }

        firstValueFrom(this.shopFloorExecutionService.getSplitterSettings(params)).then(data => {
            if(data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                let ldata = JSON.parse(data.ldata);
                if(ldata?.size) {
                    this.domain.firstPaneSize = ldata.size > 90 ? 50 : ldata.size; //In angular.js, size was saved in pixels. However,it is better to save the size in percent because of responsiveness.Â 
                    this.domain.secondPaneSize = 100 - this.domain.firstPaneSize;
                }

                this.domain.firstPaneVisible = true;
                let dataGrid = this.domain.sfeOperationQuickDataGrid.getGridInstance();
                // Bug 2641233: await in-flight ops list so step selection isn't lost to a row-0 fallback when currentOperationInfo hasn't populated yet.
                const operationsListPromise = (!this.domain.currentOperationInfo?.woOperationStepRecord && this.domain.opListResPromise) ? this.domain.opListResPromise : Promise.resolve();
                Promise.resolve(operationsListPromise).catch(() => {}).then(() => {
                    if (dataGrid && this.domain.currentOperationInfo?.woOperationStepRecord) {
                        setTimeout(() => {
                            const scrollable = dataGrid.getScrollable();
                            if (scrollable) {
                                scrollable.scrollTo(0);
                            }
                            dataGrid.selectRows([this.domain.currentOperationInfo.woOperationStepRecord.stepSn], false);
                            dataGrid.refresh();
                        }, 1000);
                    } else if (dataGrid) {
                        dataGrid.selectRowsByIndexes([0]);
                    }
                });


            }
        })


    }

    hideSideBar(): void {
        this.domain.firstPaneVisible = false;
        // document.getElementById("operationQuickView").style.width = "0px";
        // document.getElementById("shopFloorUi").style.marginLeft = "0px";
    }

    hideFirstPane(): void {
        this.domain.firstPaneVisible = false;
    }

    showFirstPane(): void {
        this.domain.firstPaneVisible = true;
    }


    takeConfirmationToCloseWO(woOperationStepRecord: ShopFloorWorkOrderStep): void {
        let message = this.getVariMessage("ALL_OPERATIONS_ARE_NOW_COMPLETE_DO_YOU_WANT_TO_UPDATE_THE_WORK_ORDER_STATUS_TO_COMPLETE");
        this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.orderCloseValidation(woOperationStepRecord, true);
            }
        });
    }

    orderCloseValidation(woOperationStepRecord?: ShopFloorWorkOrderStep, ignoreTakingConfirmationToCloseWO?: boolean): void {
        let params: WorkOrderCompleteRequest = {
            "orderNum":     this.domain.selectedWorkOrderData.workOrder,
            "businessUnit": this.domain.selectedWorkOrderData.businessUnit
        };
        this.shopFloorExecutionService.woCloseValidation(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    let orderCloseValidationResultsList = data.results;
                    let woCanClose = data.canClose;
                    if (woCanClose == "N" &&  orderCloseValidationResultsList.length > 0) {
                        let message;
                        let finalMessage = "";
                        for (let i = 0; i < orderCloseValidationResultsList.length; i++) {
                            message = orderCloseValidationResultsList[i];
                            finalMessage = finalMessage + "\n" + message;
                        }
                        this.warningMessage.set(finalMessage);
                        this.showWarningMessageOk(this.warningMessage());
                    } else {
                        if (ignoreTakingConfirmationToCloseWO) {
                            let params1 = this.getRequestParmasToCloseWorkOrder(woOperationStepRecord, false);
                            this.workOrderCompleteFunction(params1);
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage('DO_YOU_WANT_TO_UPDATE_THE_WORK_ORDER_STATUS_TO_COMPLETE'), MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                if (choice == MESSAGE_DIALOG_BOX.YES) {
                                    let params1 = this.getRequestParmasToCloseWorkOrder(this.domain.currentOperationInfo.woOperationStepRecord, true);
                                    this.workOrderCompleteFunction(params1);
                                }
                            });
                        }
                    }
                }
            });
    }

    getRequestParmasToCloseWorkOrder(woOperationStepRecord: ShopFloorWorkOrderStep, forceClose: boolean): WoOperationStepCompletionQtyUpdateRequestDTO {
        let serialNumbers = [];
        if (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length) {
            serialNumbers = this.domain.workOrderSerialNumbers.map(x => x.serialnum);
        }
        let params: WoOperationStepCompletionQtyUpdateRequestDTO = {
            "workOrderOperationStep": woOperationStepRecord,
            "currentWoOperationStep": woOperationStepRecord,
            "nextWoOperationStep":    this.getNextWoOperationRecord(null, true),
            "serializedWorkOrder":    (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length > 0) ? true : false,
            "serialNumbers":          serialNumbers,
            "customElementsData":     this.customElementsDataFromDb,
            "auditTrailRevision":     this.domain.selectedWorkOrderData.auditTrailRevision,
            "planNumber":             this.domain.selectedWorkOrderData.planNumber,
            "planRevision":           this.domain.selectedWorkOrderData.planRevision,
            "batchNumber":            null,
            "allocationToCure":       this.failedMatAllocs,
            "forceClose":             forceClose
        };
        return params;
    }

    manageAssignedUnassignedSerialsInput(arrayFrom: string[], arrayTo: string[], selectedOpts: HTMLOptionElement): void {
        if (selectedOpts) {
            let elementIndex: number = arrayFrom.indexOf(selectedOpts.value);
            if (elementIndex > -1) {
                arrayTo.push(arrayFrom[elementIndex]);
                arrayFrom.splice(elementIndex, 1);
            }
        }
    }

    validateToolNumber(toolNum: string, toolUsage: SFEToolUsageDTO[], gageValidate: string, preventInactiveRecords?: boolean): Promise<ValidateToolNumberPromiseType> {
        return new Promise(resolve => {
            let validation: ValidateToolNumberPromiseType = {};
            const dupExits = toolUsage.some(row => {
                return (row.toolNum === toolNum);
            });

            if (dupExits) {
                validation.validated = false;
                validation.message = "The Asset Number " + toolNum + " has already been entered.";
                validation.askToContinue = false;
                validation.toolNumDesc = "";
                resolve(validation);
            } else {
                this.doToolValidation(toolNum, gageValidate, preventInactiveRecords).then(result => {
                    resolve(result);
                });
            }
        });
    }

    doToolValidation(toolNum: string, gageValidate: string, preventInactiveRecords?: boolean): Promise<ValidateToolNumberPromiseType> {
        //call server to validate tool and skill.
        return firstValueFrom(this.shopFloorExecutionService.validateToolNumber(toolNum, gageValidate, preventInactiveRecords)).then(result => {
            return { "validated": result.validated, "message": result.message, "askToContinue": result.askToContinue, "toolNumDesc": result.toolNumDesc };
        });
    }

    initializeCustomDataMeasurementVariables() {
        this.retrievalMethods = [
            {
                "Method": "Entry"
            },
            {
                "Method": "Formula"
            },
            {
                "Method": "Polling"
            },
            {
                "Method": "Static"
            },
            {
                "Method": "Text"
            }
        ];
        this.customDataCalculationElements = [];
        this.elementIdtoCustomElement = new Map();
        this.customDataCalcGridContainer = "sfeCustomDataCalcGridContainer";
        this.customDataCalcGridGenericName = "sfeCustomDataCalcGridGenericName";
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();
        this.customDataCalcGridHelper = new Map();
        this.customDataCalcGridData = new Map();
        this.currentCustomGrid = new Map();
        this.currentSnCustomData = new Map();
        this.editCustomDataRow = new Map();
        this.numOfCustomRows = new Map();
    }

    getCustomDataCalcGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.shopFloorExecutionService.getCustomDataCalcGridColumns(this.lang(), this.retrievalMethods);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['height'] = 350;
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.isGridEditable.bind(this)
        };
        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                if (e.dataField == "measure") {
                    if (e.row.data.retrievalMethod == "Formula" || objectIsEmpty( this.domain.currentSelectedBatch()) || !this.domain.currentSelectedBatch().batchNumber) {
                        e.editorOptions.readOnly = true;
                    } else {
                        e.editorOptions.readOnly = false;
                    }
                }
                if ( this.recordIsViewOnly()) {
                    e.editorOptions.readOnly = true;
                }
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "measure") {
                if (e.data.retrievalMethod == 'Formula') {
                    e.cellElement.classList.add('readonly');
                }
                if (e.data.toleranceMin && e.data.toleranceMax) {
                    if (e.data.measure) {
                        let measureVar = e.data.measure ? Number(e.data.measure) : 0;
                        let minVar = Number(e.data.toleranceMin);
                        let maxVar = Number(e.data.toleranceMax);
                        if (measureVar >= minVar
                            && measureVar <= maxVar) {
                            e.cellElement.classList.add('tip-green-background');
                        } else {
                            e.cellElement.classList.add('tip-red-background');
                        }
                    }
                }
            }
        };

        gridConfig['onRowUpdated'] = (e) => {
            const isNewBatchRecord = isNullOrEmpty(lodash.get(this, "domain.currentSelectedBatch().sfeBatchRecordsPk", 0));
            if (!isNewBatchRecord && (this.domain.lockedBatchPk() != this.domain.currentSelectedBatch().sfeBatchRecordsPk || this.domain.batchLockedByOther())) {
                this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                    if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                        let id = Number($(e.element)[0].id.replace("sfeCustomDataCalcGridContainer", ""));
                        this.editCustomDataRow.set(id, true);
                        this.editedCustomDataCalcId = id;
                        this.evaluateFormula(id);
                    }
                });
            } else {
                let id = Number($(e.element)[0].id.replace("sfeCustomDataCalcGridContainer", ""));
                this.editCustomDataRow.set(id, true);
                this.editedCustomDataCalcId = id;
                this.evaluateFormula(id);
            }
        };

        return gridConfig;
    }

    evaluateFormula(id: number): void {
        if (this.customDataCalcGridData && this.customDataCalcGridData.has(id)) {
            for (let item of this.customDataCalcGridData.get(id)) {
                if (!isNullOrEmpty(item.formula)) {
                    let identifierValues = {};
                    this.customDataCalcGridData.get(id).forEach(element => {
                        identifierValues[element.identifier] = element.measure ? Number(element.measure) : 0;
                    });
                    let currentFormula = item.formula;
                    for (let key in identifierValues) {
                        currentFormula = currentFormula.split(key).join(identifierValues[key]);
                    }
                    item.measure = eval(currentFormula);
                }
            }
        }
    }

    initiateMachineFunction(element: SfeTipQaUiElement, customElementUpdateFunction?: Function): void {
        if (this.lang().GET_REQUEST_URL_PREFIX && this.lang().GET_REQUEST_URL_PREFIX != null) {
            let url = this.lang().GET_REQUEST_URL_PREFIX;
            let params = this.getMachineDataParams(element);
            if (params.machineDataRetrievalMethod == 'S') {
                this.machineFunction(element, url, params, element.selectedRowIndex, customElementUpdateFunction);
            } else if (params.machineDataRetrievalMethod == 'P') {
                element.isInPollingMode = true;
                this.machineFunction(element, url, params, element.selectedRowIndex, customElementUpdateFunction);
            }
        } else {
            return;
        }
    }

    machineFunction(element: SfeTipQaUiElement, url: string, params: any, index: number, customElementUpdateFunction?: Function): void {
        this.shopFloorExecutionService.getInspectMachineFuncResponse(url, params).then(data=>{
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.value || (params.testName && data[params.testName])) {
                    if (element.isInPollingMode || params.machineDataRetrievalMethod == 'S') {
                        if (element.elementType === 'input' || element.elementType === 'number') {
                            this.customElementData()[element.id] = data.value || data[params.testName];
                            if (!element.isInPollingMode && customElementUpdateFunction)  {
                                customElementUpdateFunction();
                            }
                        } else if (element.elementType === 'spcDataEntry') {
                            element.spcDataEntryList[index].variable = data.value || data[params.testName];
                            if (!element.isInPollingMode)  {
                                this.setEditInfoInSpcDataGrid(element, index);
                                element.dataGrid.getGridInstance().saveEditData();
                                if (customElementUpdateFunction) {
                                    customElementUpdateFunction();
                                }
                            }
                        } else {
                            this.machineVariableActual.set(data.value ? data.value : data[params.testName]);
                        }
                    }
                    if (element.isInPollingMode) {
                        setTimeout(() => {
                            if (element.isInPollingMode) {
                                this.machineFunction(element, url, params, index, customElementUpdateFunction);
                            }
                        }, 500);
                    }
                }
            }
        });
    }

    getMachineDataParams(element: SfeTipQaUiElement): any {
        let params: any = {};
        if (element.elementType === 'input' || element.elementType === 'number' || element.elementType === 'spcDataEntry') {
            params.machineDataRetrievalMethod = this.machineDataRetrievalMethod || "";
            params.deviceId = this.deviceId() || "";
            params.testName = this.testName() || "";
        } else {
            let dataGrid = this.domain.customElementGridComponents.get(element.id as number).getGridInstance();
            let selectedRow = dataGrid.getSelectedRowsData()[0];
            params.machineDataRetrievalMethod = '';
            params.deviceId = selectedRow.deviceId ? selectedRow.deviceId : (this.deviceId() ? this.deviceId() : "");
            params.testName = selectedRow.testName ? selectedRow.testName : (this.testName() ? this.testName() : "");

            if (MachineRetrievalMethods[selectedRow.retrievalMethod]) {
                params.machineDataRetrievalMethod = MachineRetrievalMethods[selectedRow.retrievalMethod];
            }
        }

        params.orderNumber = this.domain.selectedWorkOrderData.workOrder;
        params.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
        params.stepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
        params.stepOrderSub = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
        return params;
    }

    goBackCustom(customCalcElement: SfeTipQaUiElement): void {
        let dataGrid =  this.domain.customElementGridComponents.has(customCalcElement.id as number) ?
                 this.domain.customElementGridComponents.get(customCalcElement.id as number).getGridInstance() : null;
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != 0) {
                    rowIndex = rowIndex - 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goForwardCustom(customCalcElement: SfeTipQaUiElement): void {
        let dataGrid =  this.domain.customElementGridComponents.has(customCalcElement.id as number) ?
                 this.domain.customElementGridComponents.get(customCalcElement.id as number).getGridInstance() : null;
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != (rows.length - 1)) {
                    rowIndex = rowIndex + 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goFirstCustom(customCalcElement: SfeTipQaUiElement): void {
        let dataGrid =  this.domain.customElementGridComponents.has(customCalcElement.id as number) ?
                 this.domain.customElementGridComponents.get(customCalcElement.id as number).getGridInstance() : null;
        if (dataGrid) {
            let rowIndex = 0;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    goLastCustom(customCalcElement: SfeTipQaUiElement): void {
        let dataGrid =  this.domain.customElementGridComponents.has(customCalcElement.id as number) ?
                 this.domain.customElementGridComponents.get(customCalcElement.id as number).getGridInstance() : null;
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = rows.length - 1;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    disableForwardCustom(customCalcElement: SfeTipQaUiElement): boolean {
        let dataGrid =  this.domain.customElementGridComponents.has(customCalcElement.id as number) ?
                 this.domain.customElementGridComponents.get(customCalcElement.id as number).getGridInstance() : null;
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == rows.length - 1);
            }
            return true;
        } else {
            return true;
        }
    }

    disableBackCustom(customCalcElement: SfeTipQaUiElement): boolean {
        let dataGrid =  this.domain.customElementGridComponents.has(customCalcElement.id as number) ?
                 this.domain.customElementGridComponents.get(customCalcElement.id as number).getGridInstance() : null;
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == 0);
            }
            return true;
        } else {
            return true;
        }
    }


    doBatchValidation(groupManagementInfo?: OperationStepBatchDTO): boolean {
        let orderQuantity = objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepQty : groupManagementInfo.workOrderQty;
        if (isNullOrEmpty(this.domain.currentSelectedBatch().quantity)) {
            let preventionMsg = this.getVariMessage("THE_WORKING_QUANTITY_CAN_NOT_BE_ZERO");
            this.messageDialogBoxService.show(preventionMsg, MESSAGE_DIALOG_BOX.OK);
            return false;
        } else {
            let allowedQty = this.domain.currentSelectedBatch().quantity;
            if (this.domain.isNewBatch) {
                allowedQty = orderQuantity - this.domain.totalBatchQty;
            } else if (!this.domain.isNewBatch && this.domain.isBatchRecordEdited()) {
                allowedQty = orderQuantity - this.domain.totalBatchQty + Number(this.domain.batchList[this.domain.currentSelectedBatchIndex].quantity);
            }
            if (this.domain.currentSelectedBatch().quantity > allowedQty) {
                let preventionMsg = this.getVariMessage("REMAINING_WORKING_QUANTITY_CAN_NOT_BE_GREATER");
                preventionMsg = preventionMsg.replace("%1%", allowedQty.toString());
                this.messageDialogBoxService.show(preventionMsg, MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: allowedQty }));
                    });
                return false;
            }
        }
        return true;
    }

    manipulateCustomGridData(gridData: any, customCalcElement: SfeTipQaUiElement): void {
        for (let i = 0 ;i < gridData.length;i++) {
            if (gridData[i].finalChekbox == "T") {
                gridData[i].measure = customCalcElement ? this.customElementData()[customCalcElement.elementId] ? this.customElementData()[customCalcElement.elementId] : "" : "";
            } else {
                gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
            }
        }
        this.customDataCalcGridData.set(customCalcElement.id as number, lodash.cloneDeep(gridData));
        this.numOfCustomRows.set(customCalcElement.id as number, this.customDataCalcGridData.get(customCalcElement.id as number).length);
        this.currentCustomGrid.set(customCalcElement.id as number, lodash.cloneDeep(this.customDataCalcGridData.get(customCalcElement.id as number)));
    }

    validateAllRecordAssetNumberElementData(allElements: SfeTipQaUiElement[]): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            if (allElements && allElements.length > 0) {
                let recordAssetElements = allElements.filter(x => x.elementType == 'recordAsset');
                if (recordAssetElements && recordAssetElements.length > 0) {
                    let params = {
                        'recordAssets': [],
                        'businessUnit': this.userData.businessUnit
                    };
                    let subElementsForLabel = [];
                    recordAssetElements.forEach(recordAssetElement => {
                        recordAssetElement.subElements.forEach(subElement => {
                            let elementParams = this.getParamsForAssetNumberValidation(subElement);
                            if (elementParams.assetNumber) {
                                params.recordAssets.push(elementParams);
                                subElementsForLabel.push(subElement);
                            }
                        });
                    });

                    function getErrorMessageFromErrorMap(errorMap, elements, lang) {
                        let errorMessage = '';
                        Object.keys(errorMap).forEach(elementId => {
                            let assetElements = elements.filter(x=> x.id == elementId);
                            if (assetElements && assetElements.length > 0) {
                                let element = assetElements[0];
                                let message = errorMap[elementId];
                                let errorMsg = lang[message] || message;
                                let assetNumber = element.currentValue || (element.dataSource ? element.dataSource[element.bindValue] : null);
                                errorMessage += element.label + (assetNumber ? ' : ' + assetNumber : '') + ' - ' + errorMsg + '\n';
                            }
                        });
                        return errorMessage;
                    }

                    this.shopFloorExecutionService.validateAllRecordAssetElementData(params).subscribe(data => {
                        if (data && data.message) {
                            try {
                                let errorMessage = this.lang().FOLLOWING_RECORD_ASSET_ELEMENT_HAVE_ERRORS.replace('%1%',
                                    getErrorMessageFromErrorMap(JSON.parse(data.message), subElementsForLabel, this.lang()));
                                this.messageDialogBoxService.show(errorMessage, MESSAGE_DIALOG_BOX.OK);
                            } catch (e) {
                                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                            }
                            reject();
                        } else {
                            resolve();
                        }
                    }, error => {
                        reject(error);
                    });
                } else {
                    resolve();
                }
            } else {
                resolve();
            }
        });
    }

    viewInfoDrilldown(value: string, caption: string, drilldownType: string): void {
        let params: InfoDrilldownRequestDTO = {
            drilldownType: INFO_DRILLDOWN_TYPE[drilldownType],
            drilldownValue: value,
            businessUnit: this.userData.businessUnit
        }
        this.domain.infoDrillDownComponent.loadComponent().then(element => element.showInfoDrilldown(caption, params));
    }

    allowPrevDataCapture(): boolean {
        return (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0 && !this.domain.isNewBatch);
    }

    allowNextDataCapture(): boolean {
        return (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1) && !this.domain.isNewBatch);
    }

    updateBatchQuantity(qty: number): void {
        this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: qty }));
        this.batchRecordChanged();
    }

    batchRecordChanged(): void {
        this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
            if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                this.domain.isBatchRecordEdited.set(true);
                this.updateDataSegmentsAccordingToBatchQuantity();
            }
        });
    }

    disableBatchWorkingQuantity(groupManagementInfo?: OperationStepBatchDTO): boolean {
        let groupManagementEditionalCondition = false;
        if (!objectIsEmpty(groupManagementInfo)) {
            groupManagementEditionalCondition = !this.domain.isNewBatch;
        }
        let isOperationStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(groupManagementInfo);
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return this.domain.workOrderSerializable() || sfeViewOnly || objectIsEmpty( this.domain.currentSelectedBatch()) || this.domain.currentSelectedBatch().status == 'C' || groupManagementEditionalCondition || (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.commonOperation == 'T' && this.domain.currentOperationInfo.woOperationStepRecord.cloneAssociatedSpecInst == 'F')
        || this.domain.batchLockedByOther() || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep() || isOperationStepAlreadyReversedFromComplete || !this.doesUserHaveSkill();
    }

    viewSerialNumber() {
        if (isNullOrEmpty( this.viewSerialValue())) {
            return;
        }
        let showPrevMsg = false;
        if (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length > 0
            && this.domain.batchList && this.domain.batchList.length > 0 && !objectIsEmpty(this.domain.batchToSerialNumsMap)) {
            let serial = this.viewSerialValue();
            let serialRecord = this.domain.workOrderSerialNumbers.find(x => x.serialnum == serial);
            if (serialRecord != null) {
                for (let index in this.domain.batchList) {
                    let batchSerials = this.domain.batchToSerialNumsMap.get(this.domain.batchList[index].batchNumber);
                    if (batchSerials && batchSerials.length > 0) {
                        let serialRelation = batchSerials.find(x => x.gSerialAssignPk == serialRecord.gserialAssignPk);
                        if (serialRelation != null) {
                            this.domain.currentSelectedBatchIndex = Number(index);
                            this.domain.setRecordDataCapture();
                            return;
                        }
                    }
                }
            }
            showPrevMsg = true;
        } else  {
            showPrevMsg = true;
        }

        if (showPrevMsg) {
            let preventionMsg = this.getVariMessage("NO_INFORMATION_IS_AVAILABLE_FOR_SERIAL_NUMBER_ENTERED");
            this.messageDialogBoxService.show(preventionMsg, MESSAGE_DIALOG_BOX.OK);
        }
    }

    disableSelectSerialButton(groupManagementInfo?: OperationStepBatchDTO): boolean {
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return (sfeViewOnly && ((!this.domain.selectedWorkOrderData)
            || (this.domain.selectedWorkOrderData && !this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData))))
            || objectIsEmpty(this.domain.currentSelectedBatch()) || this.domain.batchLockedByOther() || !this.doesUserHaveSkill();
    }

    getStepQty() {
        return !objectIsEmpty(this.domain.currentOperationInfo) && !objectIsEmpty(this.domain.currentOperationInfo.woOperationStepRecord) &&
          this.domain.currentOperationInfo.woOperationStepRecord.stepQty ?
            this.domain.currentOperationInfo.woOperationStepRecord.stepQty :
            this.domain.selectedWorkOrderData.orderQty ? this.domain.selectedWorkOrderData.orderQty : 0;
    }

    navigateToListTab(): void {
        this.navigate(["/app/shopfloorexecution/sfelist"], {});
    }

    // TODO Migration: need to find out how to apply this html string
    extraElementArguments(): string {
        let string = `
        <div class="row" style="margin-bottom: 10px;" [hidden]="element.elementType != 'customDataCalculation'" >
            <div class='col-sm-3 text-left'>
                <label>{{lang().CUSTOM_DATA_CALCULATION}}</label>
            </div>
            <div class="col-sm-3">
                <label (mouseenter)="openHelpInfo('Description', vm)" (mouseleave)="cleanHelpTimer(timer)">{{lang().CHARACTERISTIC_DESCRIPTION}}</label>
                <div class="row">
                    <div class="col-sm-12">
                        <input type="text" class="form-control" readonly [(ngModel)]="element.label"  name="none" autocomplete="off"/>
                    </div>
                </div>
            </div>
            <div class = "col-sm-3">
                <button class="btn btn-md btn-sm btn-primary" [hidden] = "!hideAcceptForMachine(element) || element.elementType != 'customDataCalculation'" [disabled]="isMachineDisabled(element)" (click)="machine(element)"> {{ lang().MACHINE }}</button>
                <button class="btn btn-md btn-sm btn-primary" [hidden] = "hideAcceptForMachine(element)" (click)="acceptPolingValueForMachineFunction(element)"> {{ lang().ACCEPT }}</button>
            </div>
            <div class="col-sm-3">
                <button class="btn" attr.title="{{lang().BEGINNING}}" [disabled]="disableBackCustom(element)" (click)="goFirstCustom(element)">
                    <i class="glyphicon glyphicon-step-backward noMargin"></i>
                </button>
                <button class="btn" attr.title="{{lang().BACK}}" [disabled]="disableBackCustom(element)" (click)="goBackCustom(element)">
                    <i class="glyphicon glyphicon-backward noMargin"></i>
                </button>
                <button class="btn" attr.title="{{lang().FORWARD}}" [disabled]="disableForwardCustom(element)" (click)="goForwardCustom(element)">
                    <i class="glyphicon glyphicon-forward noMargin"></i>
                </button>
                <button class="btn" attr.title="{{lang().END}}" [disabled]="disableForwardCustom(element)" (click)="goLastCustom(element)">
                    <i class="glyphicon glyphicon-step-forward noMargin"></i>
                </button>
                <button class="btn" title="Save" [disabled]="!editCustomDataRow.get(element.id as number) ||objectIsEmpty(domain.currentSelectedBatch())" (click)="saveCustomDataChanges(element)"><i class="glyphicon glyphicon-ok nomargin"></i></button>
                <button class="btn" title="Cancel" [disabled]="!editCustomDataRow(element.id as number) ||objectIsEmpty(domain.currentSelectedBatch())" (click)="cancelCustomDataChanges(element)"><i class="glyphicon glyphicon-remove noMargin"></i></button>
                <!-- <button type="button" class="btn btn-primary center-block" attr.title="{{lang().OK }}" (click) = "customModalClickOk()"><div class="fixed-length" style="width: 60px;">{{ lang().OK }}</div></button> -->
            </div>
        </div>
        <div class="row margin-btn-rows" *ngIf="element.elementType === 'customDataCalculation'" >
            <div class='col-xs-12 margin-btn-rows' style="height: 400px">
                    <tip-grid #customDataCalcInstGridOnGroup
                        [gridContainer]="customDataCalcGridContainer + element.id"
                        [gridConfig]="customDataCalcGridConfig"
                        [results]="customDataCalcGridData.get(element.id)"
                        [stateGenericName]="customDataCalcGridGenericName + element.id"
                        [gridHelper]="customDataCalcGridHelper.get(element.id)"
                        [lang]="lang()">
                    </tip-grid>
            </div>
        </div>
        <div class="margin-btn-rows" style="margin:5px;" *ngIf="element.elementType === 'timeLapseEvent'">
            <div class="row">
                <div class="col-sm-9">
                    <h3><strong>{{lang().TIME_LAPSE_EVENT}}</strong></h3>
                </div>
                <div class="col-sm-3">
                    <div class="row">
                        <label>{{lang().BATCH_NUMBER}}</label>
                    </div>
                    <div class="row">
                        <input class="col-sm-12" type="text" readonly [(ngModel)]="element.dateTimeRow.opCollectionBatchNumber" />
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <label (mouseenter)="openHelpInfo('Operation_Code', vm)" (mouseleave)="cleanHelpTimer(timer)">{{lang().OPERATION_CODE}}</label>
                </div>
                <div class="col-sm-3" style="padding: 0px">
                    <div class="col-sm-6">
                        <label (mouseenter)="openHelpInfo('Step_Order_Sub_Step_Order', vm)" (mouseleave)="cleanHelpTimer(timer)">{{lang().STEP_ORDER}}</label>
                    </div>
                    <div class="col-sm-6">
                        <label>{{lang().SUB_DASH_STEP_ORDER}}</label>
                    </div>
                </div>
                <div class="col-sm-3">
                    <label>{{lang().SEGMENT_NAME}}</label>
                </div>
                <div class="col-sm-3">
                    <label>{{lang().COMPLETION_DATE_TIME}}</label>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" readonly [(ngModel)]="element.dateTimeRow.operationCode" />
                </div>
                <div class="col-sm-3" style="padding: 0px">
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" readonly [(ngModel)]="element.dateTimeRow.stepOrder" />
                    </div>
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" readonly [(ngModel)]="element.dateTimeRow.subStepOrder" />
                    </div>
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" readonly [(ngModel)]="element.dateTimeRow.segmentName" />
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" readonly [(ngModel)]="element.dateTimeRow.completionDate" />
                </div>
            </div>
            <hr class="sqm-hr">
            <div class="row">
                <div class="col-sm-8">
                    <div class="row">
                        <div class="col-sm-12">
                            <label (mouseenter)="openHelpInfo('End_Time', vm)" (mouseleave)="cleanHelpTimer(timer)">{{lang().END_TIME}}</label>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-sm-6">
                            <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" [disabled]="!element.dateTimeRow.completionDate" [(ngModel)]="customElementData[element.id]" />
                        </div>
                        <div class="col-sm-1">
                            <button class="btn btn-default btn-sm" *ngIf="!customElementData[element.id]" [disabled]="isTimeLapseEndTimeStampDisabled() || !element.dateTimeRow.completionDate" (click)="element.startStampClickEvent(element)">
                                {{lang().STAMP}}
                            </button>
                            <button class="btn btn-default btn-sm" *ngIf="customElementData[element.id]" [disabled]="isTimeLapseEndTimeStampDisabled()" (click)="element.startStampClickEvent(element)">
                                {{lang().UN_STAMP}}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row" style="padding-top: 5px;">
                <div class='col-xs-12 col-sm-12 margin-btn-rows'>
                    <!--+ element.id-->
                    <tip-grid #sfeTimeLapseGridOnGroup
                        [gridContainer]="sfeTimeLapseInfoGridContainer + element.id"
                        [gridConfig]="timeLapseInfoGridConfig"
                        [results]="timeLapseInfoGridDataCollection.get(element.id)"
                        [stateGenericName]="sfeTimeLapseInfoGridGenericName"
                        [gridHelper]="sfeTimeLapseInfoGridHelper.get(element.id)"
                        [lang]="lang()">
                    </tip-grid>
                </div>
            </div>
        </div>`;
        return string;
    }

    calculateTotalQtyToAllocate() {
        if (this.domain.tcmSetup.defaultTotalQtyToAllocate === "Z") {
            this.transactMaterialModalTransactionQuantity = 0;
        } else if (!this.domain.workOrderSerializable() && this.getStepQty() > 1) {
            this.transactMaterialModalTransactionQuantity = getToFixedOrIntegerValue(this.llQuantity() * this.totalQtyRequired, 4);
        } else {
            this.transactMaterialModalTransactionQuantity = getToFixedOrIntegerValue(this.llQuantity() * this.workingQty(), 4);
        }
    }

    isSfeViewOnlyInMenuItemAccess() {
        return this.userData.menuAccessMap.SFEfrmSfeProcess822 && this.userData.menuAccessMap.SFEfrmSfeProcess822.accessType != 'E';
    }

    shouldDrawRedBackgroudForSerial(serial: any): boolean {
        return this.domain.scrapStatusBySerial.get(serial)
            || this.domain.failedPreReleaseMaterialSerialNumbers[serial]
            || this.domain.failedOpSerialNumbers[serial]
            || this.domain.openNcSerialNumbers[serial];
    }

    getManufacturingPlan(rowData: any) {
        let scope = this.domain.parentScope;
        let params: ManufacturingPlanRequestDTO = {
            planNumber: rowData.planNumber,
            planRevision: rowData.planRevision,
            businessUnit: rowData.businessUnit
        }
        this.shopFloorExecutionService.getManufacturingPlan(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else {
                if(data.gManufacturingPlan) {
                    scope.manufacturingPlan = data.gManufacturingPlan;
                    this.setShopFloorComments(CommentsType.MFG_CHANGE_COMMENTS, scope.manufacturingPlan.changeCommentsMtsn);
                    this.setShopFloorComments(CommentsType.MFG_PLAN_COMMENTS, scope.manufacturingPlan.planCommentsMtsn);
                    scope.mfgPlanCommentsAttachSettings.attachmentGrp = scope.manufacturingPlan.planCommentsAttachmentGrp;
                    scope.mfgChangeCommentsAttachSettings.attachmentGrp = scope.manufacturingPlan.changeCommentsAttachmentGrp;
                } else {
                    scope.manufacturingPlan = {};
                    this.initMfgComments();
                    this.clearMfgCommentsAttachGrp();
                }
            }
        })
    }

    setShopFloorComments(commentsType: string, mtsn: number) {
        let scope = this.domain.parentScope;
        this.getShopFloorComments(mtsn).then(text => {
            if(commentsType === CommentsType.WO_CHANGE_COMMENTS) {
                scope.woChangeComments.set(text);
            } else if (commentsType === CommentsType.MFG_CHANGE_COMMENTS) {
                scope.mfgChangeComments.set(text);
            } else if (commentsType === CommentsType.MFG_PLAN_COMMENTS) {
                scope.mfgPlanComments.set(text);
            }
        });
    }

    getShopFloorComments(mtsn: number): Promise<string> {
        if (!mtsn) {
            return Promise.resolve("");
        }
        let descriptionMemoReqDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        return new Promise((resolve, reject) => {
            this.shopFloorExecutionService.getMemoText(descriptionMemoReqDto)
                .subscribe(data => {
                    if (data.text) {
                        let text: string = data.text;
                        resolve(text);
                    } else {
                        resolve("");
                    }
                },
                error => {
                    resolve("");
                });
        });
    }

    initSfeComments(): void {
        this.initWoComments()
        this.initMfgComments();
    }

    initWoComments(): void {
        let scope = this.domain.parentScope;
        scope.woChangeComments.set('');
    }

    initMfgComments(): void {
        let scope = this.domain.parentScope;
        scope.mfgChangeComments.set('');
        scope.mfgPlanComments.set('');
    }

    clearSfeCommentsAttachGrp(): void  {
        this.clearWoCommentsAttachGrp();
        this.clearMfgCommentsAttachGrp()
    }

    clearWoCommentsAttachGrp(): void {
        let scope = this.domain.parentScope;
        this.clearAttachGrp(scope.woChangeCommentsAttachSettings);
    }

    clearMfgCommentsAttachGrp(): void {
        let scope = this.domain.parentScope;
        this.clearAttachGrp(scope.mfgChangeCommentsAttachSettings);
        this.clearAttachGrp(scope.mfgPlanCommentsAttachSettings);
    }

    clearAttachGrp(attachmentSettings: TipAttachmentSettings): void {
        if(attachmentSettings) {
            attachmentSettings.attachmentGrp = 0;
        }
    }

    canPartiallyCompleteBatch(): boolean {
        return objectIsEmpty(this.domain.currentSelectedBatch()) ? !isNullOrEmpty(this.updatePctCmplt()) :
            (this.domain.currentSelectedBatch().status == 'O' && !this.domain.batchLockedByOther());
    }

    shouldPreventCurrentOperationToComplete(doNotShowMessageWithGrid?: boolean): boolean {
        let failedOpCodeList = priorStepOrdersIncomplete(this.domain.currentOperationInfo.woOperationStepRecord, this.domain.originalOperationGridData());
        if (this.domain.currentOperationInfo.operation && this.domain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && failedOpCodeList != null) {
            this.domain.warningMessage.set(this.getVariMessage("WARN_COMPLETE_PRIOR_OPERATION_SIMPLE"));
            this.domain.sfeIncompleteOpGridData = failedOpCodeList;
            if(!doNotShowMessageWithGrid) {
                showModal("#sfeWarningMessWithGrid");
            }
            return true;
        }
        return false;
    }

    getCustomElementAttachmentComponents(customElementList: SfeTipQaUiElement[]): TipAttachmentBarComponent[] {
        return customElementList.filter(element => element.attachmentBarComponent).map(element => element.attachmentBarComponent);
    }
}
