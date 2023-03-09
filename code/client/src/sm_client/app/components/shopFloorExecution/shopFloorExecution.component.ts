import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ShopFloorExecutionCommonController, TRANSPARENT_IMAGE } from './shopFloorExecutionCommon.controller';
import { NotificationService } from '../../common/notification/notification.svc';
import tcDetailService from '../traceableConfiguration/tcDetail/tcDetail.svc';
import { ShopFloorExecutionService } from "./shopFloorExecution.service";
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, ITEM_MASTER_HOLD, MESSAGE_DIALOG_BOX } from "../common/enums-angular";
import $log from 'hlog';
import { hideModal, openTabFunction, showModal } from '../../utils/htmlComponentUtils';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import { TipQaUiElement } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import lodash from 'lodash';
import { generateRecordLockInfoMessage, createRecordLockSubscriptionTopic } from "../../utils/recordLockUtils";
import { CleanUpEvents, StateTransitionInfo } from "../baseComponent.controller";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { SFEClockRequestDTO } from '../../common/dataservice/dto/sfeClockRequestDTO.model';
import { QueryRequestDTO } from '../../common/dataservice/dto/queryRequestDTO.model';
import { GetWorkOrderOperationStepsForMassUpdateRequestDTO } from '../../common/dataservice/dto/getWorkOrderOperationStepsForMassUpdateRequestDTO.model';
import { QueryConditionType } from '../tipBasicComponents/query-builder/query-builder.types';
import { BasicDropdownElement } from "../../types/tipBasicTypes";
import { QEBase, WORK_ORDER_FIND_FORM_CONTEXT } from "./shopFloorExecution.enums"
import { TipGridDataSource } from '../tipBasicComponents/grid/gridDataSource.util';
import { SfeTipQaUiElement, ShopFloorWorkOrderItem, ShopFloorWorkOrderStep } from './shopFloorExecution.types';
import { TipGridConfig } from '../tipBasicComponents/grid/grid.types';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from '../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from '../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { TcCreateRequestDTO } from '../../common/dataservice/dto/tcCreateRequestDTO.model';
import { UserSettingsResponseDTO } from '../../common/dataservice/dto/userSettingsResponseDTO.model';
import { UserSettingsRequestDTO } from '../../common/dataservice/dto/userSettingsRequestDTO.model';
import { pwAdminRequestDTO } from '../../common/dataservice/dto/pwAdminRequestDTO.model';
import { TimeLapseWarningDataResponseDTO } from '../../common/dataservice/dto/timeLapseWarningDataResponseDTO.model';
import { SfePwadmin } from '../../common/dataservice/domain/sfePwadmin.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getGridInstance, GridComponent, gridDoubleClick, gridGetSelectedRowsDataAll } from '../tipBasicComponents/grid/grid.component';
import { ItemMasterControlFindFormComponent } from '../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { ShopFloorExecutionDomain, ShopFloorInternalOpenTabId } from './shopFloorExecution.domain';
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InventoryItemNumberFindFormComponent } from '../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.component';
import { MaterialExpirationWarningMessagesComponent } from '../common/materialExpirationWarningMessagesAngular/materialExpirationWarningMessages.component';
import { AssetNumberFindFormComponent } from '../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { NcWorkFlowHoldStatusPromptComponent } from '../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component';
import { ReassigneeFindFormComponent } from '../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipQaUiComponent } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { UserSkillLevelAccessInfo } from '../../common/dataservice/dto/userSkillLevelAccessInfo.model';
import angular from 'angular';
import DevExpress from 'devextreme';
import context from 'devextreme/data/odata/context';
import { message } from 'gulp-typescript/release/utils';
import { SupervisorAuthenticateRequestDTO } from '../../common/dataservice/dto/supervisorAuthenticateRequestDTO.model';
import { setHtmlConfigToComponent } from '../../utils/dxUtils/dxHtmlUtils';
import { uiLayoutUtils } from '../../utils/uiLayoutUtils';
import { cancelAttachmentBars, saveAttachmentBars } from '../attachmentBar/attachmentBar';
import { openAssetNumberFindForm } from '../common/assetNumberFindForm/assetNumberFindForm.controller';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import { openInventoryItemNumberFindForm } from '../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm.controller';
import { checkItemMasterControl } from '../common/itemMasterControlForm/itemMasterControlForm.controller';
import { openMaterialExpirationWarningMessages } from '../common/materialExpirationWarningMessages/materialExpirationWarningMessages.controller';
import { openNcWorkflowHoldStatusPrompt } from '../common/ncWorkflowHoldStatusPrompt/ncWorkflowHoldStatusPrompt.controller';
import { openOperationFindForm } from '../common/operationFindForm/operationFindForm.controller';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { openPersonApprovalGroupModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openRiTraceSelect } from '../common/riTraceSelect/riTraceSelect.controller';
import { runMultiClock, runClockOn, runClockOff } from '../common/sfeClock/sfeClock.controller';
import { openMultiOpClockWarningModal } from '../common/sfeMultiOpClock/sfeMultiOpClock.controller';
import { openWorkOrderFindForm } from '../common/workOrderFindForm/workOrderFindForm.controller';
import { openZoomMemoForm } from '../common/zoomMemoForm/zoomMemoForm.controller';
import { getDefaultHtmlEditorConfig } from '../components.controller';
import GridController, { initGridStateStoring, getToolBarConfig, focusGridCell } from '../grid/grid.controller';
import { showFirstPane, importingSplitterPosition, hideFirstPane, saveSplitterPosition } from '../splitter/splitter';
import { SkillLevelOverrideDTO } from '../../common/dataservice/dto/skillLevelOverrideDTO.model';
import { MaterialExpirSupOverrideDTO } from '../../common/dataservice/dto/materialExpirSupOverrideDTO.model';
import { WorkOrderRequestDTO } from '../../common/dataservice/dto/workOrderRequestDTO.model';
import { AssignedSerialNumberForWorkOrderDTO } from '../../common/dataservice/dto/assignedSerialNumberForWorkOrderDTO.model';
import { SnCustomElementDataDTO } from '../../common/dataservice/dto/snCustomElementDataDTO.model';
import { CustomElementSaveResponseDTO } from '../../common/dataservice/dto/customElementSaveResponseDTO.model';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../utils/dateUtils';
import { CureMaterialAllocationRecordRequestDTO } from '../../common/dataservice/dto/cureMaterialAllocationRecordRequestDTO.model';


@Component({
    selector: 'shop-floor-execution',
    templateUrl: './shopFloorExecution.html'
})
export class ShopFloorExecutionComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ShopFloorExecutionDomain;
    clockOnActive: boolean;
    customDataLoadStatus: Map<string, boolean> = new Map();
    pieceLevelDataCaptureGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sendWoMaterialTransactToOracle: boolean;
    completionsVisible: boolean = false;
    viewTimeGridContainer: string = "viewTimeGridContainer";
    viewTimeGridGenericName: string ="viewTimeGridGenericName";
    skillLevelInfoGridContainer: string = "skillLevelInfoGridContainer";
    skillLevelInfoGridGenericName: string = "skillLevelInfoGridGenericName";
    serialNumbersGridContainer: string = "serialNumbersGridContainer";
    serialNumberGridGenericName: string = "serialNumbersGridGenericName";
    shopToolsGridContainer: string = "shopToolsGridContainer";
    shopToolGridGenericName: string = "shopToolsGridGenericName";
    serialGroupStepSelectGridGenericName: string;
    serialGroupStepSelectGridContainer: string;
    sfeRequiredToolListingGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeRequiredToolListingGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    invItemNumberGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    invItemNumberGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    promptInvItemNumberGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    promptInvItemNumberGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    materialExpirViewOverrideGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    materialExpirViewOverrideGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseInfoGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseInfoGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseCommencementGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseCommencementGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseCompletionGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    timeLpaseCompletionGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTransactMaterialGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTransactMaterialGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    timeLapseSerializedBatchSelectGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeBatchPartialCompletionGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeBatchPartialCompletionGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    witnessHistContainer: GRID_CONTAINERS_GENERIC_NAMES;
    witnessHistGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    duplicateInventoryForTcLowerGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    duplicateInventoryForTcLowerGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    selectBOMPartRevContainer: GRID_CONTAINERS_GENERIC_NAMES;
    selectBOMPartRevGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    duplicateInventoryModalGridData: any[] = [];
    skillLevelInfoGridData: UserSkillLevelAccessInfo[] = [];
    skillLevelInfoGridConfig: TipGridConfig<UserSkillLevelAccessInfo>;
    serialNumbersGridData: AssignedSerialNumberForWorkOrderDTO[] = [];
    originalViewTimeGridData: any[] = [];
    viewTimeGridData: any[] = [];
    customElementMaterialAllocation: any = {};
    customElementAttachmentBarSettings: any[] = [];
    instCustomElementAttachmentBarSettings: any[] = [];
    selectedTab: string = "";
    laborType: string = "REG";
    toolNumEntry: {"toolNum": string, "toolNumDesc": string, "toolBeingValidated": boolean} = {"toolNum": "", "toolNumDesc": "", "toolBeingValidated": false};
    witnessAuthenticated: boolean;
    canCreateConfig: boolean = true;
    printOneReportForEachSerial: boolean = false;
    lowerLevelRowsSelected: boolean = false;
    disableDeletePieceRow: boolean = true;
    targetRow: any = null;
    maxSequence: any = null;
    sfeIPAccess: boolean;
    sfeNCAccess: boolean;
    sfeTestAccess: boolean;
    snTcAccess: boolean;
    allowQEPartFind: boolean;
    witnessComments: string = "";
    witnessQuantity: number = 0;
    witnessSerialSet: boolean = false;
    originalWitnessedList: any[] = [];
    originalNonWitnessedList: any[] = [];
    tempWitnessedList: any[] = [];
    tempNonWitnessedList: any[] = [];
    witnessSerialNumbers: any[] = [];
    witnessLoginId: string = "";
    nonWitnessSerialNumbers: any[] = [];
    witnessSkillLevelList: any[] = [];
    witnessClockState = null;
    tempCompleteWitnessSerials: any[];
    overConsumptionAuthorizationFromTransactionModal: boolean = false;
    showDetailsForQty: boolean = false;
    suppressingMatAllocForInventory: boolean = false;
    tempInventoryItemData: any = {};
    selectedLotCode: any = null;
    selectedLotCodeDisabled: boolean = true;
    warnMultipleLl: boolean = false;
    warnInvalidPnSnV: boolean = false;
    warnInvalidPnSnL: boolean = false;
    productIdentReport: any = {};
    issuedQuantityMap: Map<any, any> = new Map();
    ignoreActionItemValidationWhenCompleting: boolean = false;
    inventoryCheckCalledInternally: boolean = false;
    lowerLevelIdToElementMap: any = {};
    sfeEntryStateParams: any;
    allowQEFind: boolean = true;
    QEValue: string = "";
    isNcNumberDisabled: boolean = true;
    laborTypeDisable: boolean = false;
    witnessCommentsTextElement: TipQaUiElement;
    witnessHistCommentsTextElement: TipQaUiElement;
    refreshPromise: Promise<void>;
    operationAttachSettings: TipAttachmentSettings;
    lowerLevelAttachSettings: TipAttachmentSettings;
    workOrderAttachSettings: TipAttachmentSettings;
    skillLevelResultsAttachSettings: TipAttachmentSettings;
    dataSegmentResultsAttachSettings: TipAttachmentSettings;
    witnessCommentAttachSettings: TipAttachmentSettings;
    viewOverrideAttachSettings: TipAttachmentSettings;
    witnessHistCommentAttachSettings: TipAttachmentSettings;
    workOrderMRUValues: string[];
    readOnlyShopDataOperationNotes: boolean;
    currentStateName: string;
    woNumber: string;
    orderQty: number;
    partNumber: string;
    partIsOnHold: boolean;
    canInitiateOp: boolean;
    canCompleteOp: boolean;
    planNumber: number;
    planRevision: number;
    sfHeaderAttachImage: string;
    sfHeaderText: string;
    routeCode: string;
    routeNumber: any;
    partHoldChecks: number[];
    mruValues: string[];
    operationFindFormSelect: string;
    tccData: TcCreateRequestDTO;
    sfePwadmin: SfePwadmin;
    woStatus: string;
    partNumberDesc: string;
    partRevision: string;
    dateInSystem: string;
    dateReleased: string;
    mrpRevision: string;
    alternate: string;
    dateCompletionScheduled: string;
    routeRevision: number;
    isSerialized: boolean;
    disableTraceabilityAndShopData: boolean
    customDataCalcGridContainer: string;
    customDataCalcGridGenericName: string;
    skillLevelInfoGridHelper: GridHelper;
    serialNumberGridHelper: GridHelper;
    viewTimeGridHelper: GridHelper;
    pieceLevelDataCaptureGridHelper: GridHelper;
    actionItemGridHelper: GridHelper;
    actionItemHistoryListGridHelper: GridHelper;
    promptInvItemNumberGridHelper: GridHelper;
    witnessHistGridHelper: GridHelper;
    materialExpirationViewOverrideGridHelper: GridHelper;
    selectBOMPartRevGridHelper: GridHelper;
    sfeTimeLapseCommencementGridHelper: GridHelper;
    timeLapseCompletionGridHelper: GridHelper;
    sfeTransactMaterialGridHelper: GridHelper;
    sfeBatchPartialCompletionGridHelper: GridHelper;
    shopToolGridHelper: GridHelper;
    sfeRequiredToolListingGridHelper: GridHelper;
    tcLowerLevelGridHelper: GridHelper;
    serialGroupStepSelectGridHelper: GridHelper;
    duplicateInventoryTcLowerGridHelper: GridHelper;
    customDataCalcGridHelper: Map<number, GridHelper>;
    invItemNumberGridHelper: Map<number, GridHelper>;
    sfeTimeLapseInfoGridHelper: Map<number, GridHelper>;
    incompleteSerialNumbers: string[];
    authenticateWarningMessage: string;
    resumeIssuedQuantity: Function;
    issuedQuantityValidation: boolean;
    serialNumbersGridConfig: TipGridConfig<AssignedSerialNumberForWorkOrderDTO>;
    viewTimeGridConfig: TipGridConfig<any>;

    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;

    @ViewChild('sfHeaderTextId') sfeHeaderTextContainerComponet: DxHtmlEditorComponent;
    @ViewChild('actionItemHtmlEditor') actionItemTextEditorComponent: DxHtmlEditorComponent;
    @ViewChild('resolutionTextHtmlEditor') resolutionTextEditorComponent: DxHtmlEditorComponent;
    @ViewChild('actionItemHistTextHtmlEditor') actionItemHistTextEditorComponent: DxHtmlEditorComponent;
    @ViewChild('resolutionHistTextHtmlEditor') resolutionHistTextEditorComponent: DxHtmlEditorComponent;

    @ViewChild('workOrderAttachment') workOrderAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('skillLevelResultAttachment') skillLevelResultAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('dataSegmentResultAttachment') dataSegmentResultAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('operationNoteAttachment') operationNoteAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('actionItemAttachment') actionItemAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('resolutionAttachment') resolutionAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('actionItemHistAttachment') actionItemHistAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('resolutionHistAttachment') resolutionHistAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('witnessCommentAttachment') witnessCommentAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('witnessHistAttachment')   witnessHistAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('viewOverrideAttachment')  viewOverrideAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('lowerLevelAttachment')   lowerLevelAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('instructionAttachment')   instructionAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('sfeOperationQuickGrid') sfeOperationQuickDataGrid: GridComponent;
    @ViewChild('skillLevelInfoGrid') skillLevelInfoDataGrid: GridComponent;
    @ViewChild('serialNumberGrid') serialNumbersDataGrid: GridComponent;
    @ViewChild('viewTimeGrid') viewTimeDataGrid: GridComponent;
    @ViewChild('pieceLevelDataCaptureGrid') pieceLevelDataCaptureDataGrid: GridComponent;
    @ViewChild('actionItemGrid') actionItemDataGrid: GridComponent;
    @ViewChild('actionItemHistoryGrid') actionItemHistoryDataGrid: GridComponent;
    @ViewChild('promptInvItemNumberGrid') promptInvItemNumberDataGrid: GridComponent;
    @ViewChild('incompOpGridContainer') incompleteOpDataGrid: GridComponent;
    @ViewChild('witnessHistGrid') witnessHistDataGrid: GridComponent;
    @ViewChild('travelerReportGrid') traverReportDataGrid: GridComponent;
    @ViewChild('materialExpirationViewOverrideGrid') materialExpirationViewOverrideDataGrid: GridComponent;
    @ViewChild('bomPartRevGrid') selectBOMPartRevDataGrid: GridComponent;
    @ViewChild('sfeTimeLapseCommencementGrid') sfeTimeLapseCommencementDataGrid: GridComponent;
    @ViewChild('timeLapseCompletionGrid') timeLapseCompletionDataGrid: GridComponent;
    @ViewChild('sfeTransactMaterialGrid') sfeTransactMaterialDataGrid: GridComponent;
    @ViewChild('timeLapseNonSerializedBatchSelectGrid') timeLapseNonSerializedBatchSelectDataGrid: GridComponent;
    @ViewChild('sfeBatchPartialCompletionGrid') sfeBatchPartialCompletionDataGrid: GridComponent;
    @ViewChild('sfeTimeLapseNonSerializedBatchSelectGrid') sfeTimeLapseNonSerializedBatchSelectDataGrid: GridComponent;
    @ViewChild('timeLapseSerializedBatchSelectGrid') timeLapseSerializedBatchSelectDataGrid: GridComponent;
    @ViewChild('shopToolGrid') shopToolDataGrid: GridComponent;
    @ViewChild('sfeRequiredToolListingGrid') sfeRequiredToolListingDataGrid: GridComponent;
    @ViewChild('tcLowerLevelGrid') tcLowerLevelDataGrid: GridComponent;
    @ViewChild('sfeSerialListingForGroupCreationGrid') sfeSerialListingForGroupCreationDataGrid: GridComponent;
    @ViewChild('sfeGroupListingGrid') sfeGroupListingDataGrid: GridComponent;
    @ViewChild('sfeGroupManagementWoGrid') sfeGroupManagementWoDataGrid: GridComponent;
    @ViewChild('duplicateInventoryTcLowerGrid') duplicateInventoryTcLowerDataGrid: GridComponent;
    @ViewChild('serialGroupStepSelectGrid') serialGroupSelectDataGrid: GridComponent;
    @ViewChild('woBOMGrid') woBOMDataGrid: GridComponent;
    
    @ViewChildren('customDataCalcGridOnShopData') customDatCalcDataGridsOnShopData!: QueryList<GridComponent>;
    @ViewChildren('invItemNumberGridOnShopData') invItemNumberDataGridsOnShopData!: QueryList<GridComponent>;
    @ViewChildren('sfeTimeLapseInfoGridOnShopData') sfeTimeLapseDataGridsOnShopData!: QueryList<GridComponent>;

    @ViewChild(ItemMasterControlFindFormComponent) set itemMasterControlFindFormInit(element: ItemMasterControlFindFormComponent) {
        this.domain.itemMasterControlFindFormComponent.componentSetter(element);
    }

    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.domain.workOrderFindFormComponent.componentSetter(element);
    }

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.domain.partNumberFindFormComponent.componentSetter(element);
    }

    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.domain.operationFindFormComponent.componentSetter(element);
    }

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDownComponent.componentSetter(element);
    }

    @ViewChild(InventoryItemNumberFindFormComponent) set inventoryItemNumberFindFormInit(element: InventoryItemNumberFindFormComponent) {
        this.domain.inventoryItemNumberFindFormComponent.componentSetter(element);
    }

    @ViewChild(MaterialExpirationWarningMessagesComponent) set materialExpirationWarningMessageInit(element: MaterialExpirationWarningMessagesComponent) {
        this.domain.materialExpirationWarningMessageComponent.componentSetter(element);
    }

    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.domain.assetNumberFindFormComponent.componentSetter(element);
    }

    @ViewChild(NcWorkFlowHoldStatusPromptComponent) set ncWorkFlowHoldStatusInit(element: NcWorkFlowHoldStatusPromptComponent) {
        this.domain.ncWorkFlowHoldStatusComponent.componentSetter(element);
    }

    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFromInit(element: ReassigneeFindFormComponent) {
        this.domain.reassignFindFormComponent.componentSetter(element);
    }




    constructor(shopfloorexecutiondomain: ShopFloorExecutionDomain, shopFloorExecutionService: ShopFloorExecutionService, 
            tipSharedService: TipSharedService, private tcDetailService: tcDetailService, notificationService: NotificationService) {
        super("shopFloorExecution", shopfloorexecutiondomain, tipSharedService, shopFloorExecutionService);
        $log.info("shopFloorExecution");
        this.domain = shopfloorexecutiondomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain.serialNumbers = null;
        this.pieceLevelDataCaptureGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PIECE_LEVEL_DATA_CAPTURE_GRID;
        this.dataService = tipSharedService.dataService;
        this.notificationService = notificationService;
        this.sfeRequiredToolListingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_REQUIRED_TOOL_LISTING_GRID_CONTAINER;
        this.sfeRequiredToolListingGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_REQUIRED_TOOL_LISTING_GRID_GENERIC_NAME;
        this.domain.sfeOperationQuickGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATION_MIN_GRID_CONTAINER;
        this.domain.sfeOperationQuickListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATION_MIN_GENERIC_NAME;
        this.invItemNumberGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.invItemNumberGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME;
        this.promptInvItemNumberGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_PROMPT_DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.promptInvItemNumberGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_PROMPT_DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME;
        this.materialExpirViewOverrideGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_CONTAINER;
        this.materialExpirViewOverrideGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_GENERIC_NAME;
        this.sfeTimeLapseInfoGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_CONTAINER;
        this.sfeTimeLapseInfoGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME;
        this.sfeTimeLapseCommencementGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_COMMENCEMENT_GRID_CONTAINER;
        this.sfeTimeLapseCommencementGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_COMMENCEMENT_GRID_GENERIC_NAME;
        this.sfeTimeLapseCompletionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_COMPLETION_GRID_CONTAINER;
        this.timeLpaseCompletionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_COMPLETION_GRID_GENERIC_NAME;
        this.sfeTransactMaterialGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TRANSACTION_MATERIAL_GRID_CONTAINER;
        this.sfeTransactMaterialGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TRANSACTION_MATERIAL_GRID_GENERIC_NAME;
        this.domain.timeLapseNonSerializedBatchSelectGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_NON_SERIALIZED_BATCH_SELECT_GRID_CONTAINER;
        this.domain.timeLapseNonSerializedBatchSelectGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_NON_SERIALIZED_BATCH_SELECT_GRID_GENERIC_NAME;
        this.domain.timeLapseSerializedBatchSelectGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_SERIALIZED_BATCH_SELECT_GRID_CONTAINER;
        this.timeLapseSerializedBatchSelectGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_SERIALIZED_BATCH_SELECT_GRID_GENERIC_NAME;
        this.sfeBatchPartialCompletionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_BATCH_PARTIAL_COMPLETION_GRID_CONTAINER;
        this.sfeBatchPartialCompletionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_BATCH_PARTIAL_COMPLETION_GRID_GENERIC_NAME;
        this.domain.sfeGroupListingGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_GROUP_LISTING_GRID_GENERIC_NAME;
        this.domain.sfeGroupListingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_GROUP_LISTING_GRID_CONTAINER;
        this.domain.sfeGroupManagementWoGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_GROUP_MANAGEMENT_WO_GRID_GENERIC_NAME;
        this.domain.sfeGroupManagementWoGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_GROUP_MANAGEMENT_WO_GRID_CONTAINER;
        this.domain.sfeSerialListingForGroupCreationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_SERIAL_LISTING_FOR_GROUP_CREATION_GRID_CONTAINER;
        this.domain.sfeSerialListingForGroupCreationGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_SERIAL_LISTING_FOR_GROUP_CREATION_GRID_GENERIC_NAME;
        this.witnessHistContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_WITNESS_HISTORY_GRID_CONTAINER;
        this.witnessHistGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_WITNESS_HISTORY_GRID_GENERIC_NAME;
        this.duplicateInventoryForTcLowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DUPLICATE_INVENTORY_FOR_TC_LOWER_GRID_CONTAINER;
        this.duplicateInventoryForTcLowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DUPLICATE_INVENTORY_FOR_TC_LOWER_GRID_GENERIC_NAME;
        this.domain.sfeOperationsListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATIONS_LIST_GENERIC_NAME;
       
        this.witnessCommentsTextElement = {
            "id":         "witComText",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "witnessComments"
        };

        this.witnessHistCommentsTextElement = {
            "id":         "witHistComText",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "witnessHistComments"
        };
    }


    ngOnInit(): void {
        super.onInit();
        this.domain.parentScope = this;
        this.currentStateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.tipSharedService.rootScope.$on('UPDATED_INSPECTION_FOR_OPERATION', () => {
            this.loadWoOperationsList(this.domain.selectedWorkOrderData, this);
        });
        this.activate();
        if (this.domain.sfeClockState) {
            if (this.domain.sfeClockState.transactType == "O") {
                this.clockOnActive = false;
            }
        }
        this.sfeEntryStateParams = this.tipSharedService.uiRouter.globals.params.data;
        this.disableTraceabilityModalDragging();
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.sendWoMaterialTransactToOracle = this.userData.businessUnitObj.materialTransaction === "T";
        this.getClockState();
        let promisePwadmin = this.getPwadmin();
        this.getSnSetup();
        this.getSnPwadmin(); // Added from IP Inspect Result
        this.initGrids(); // Added from IP Inspect Result
        this.initModals();
        this.getTcmSetup();
        this.witnessAuthenticated = this.domain.witness && this.domain.witness.loginId ? true : false;
        this.timeLapseInfoGridDataCollection = this.timeLapseInfoGridDataCollection ?? {};
        if (!this.vari) {
            this.initLanguage();
        }
        this.domain.showSfeHeader = true;
        this.domain.sfeViewOnly = this.hasViewOnlyAccess();
        this.sfeIPAccess = this.userCanViewPage(this.userData.menuAccessMap.IPfrmIpInspect4) && this.domain.sfePwAdmin && this.domain.sfePwAdmin.shopFloorInspection == 'T';
        this.sfeNCAccess = this.userCanViewPage(this.userData.menuAccessMap.NCfrmNcProcess65);
        this.sfeTestAccess = this.userCanViewPage(this.userData.menuAccessMap.SNfrmSnTestInsp5) && this.domain.sfePwAdmin && this.domain.sfePwAdmin.shopFloorInspection == 'T';
        this.snTcAccess = this.userCanViewPage(this.userData.menuAccessMap.SNfrmSnConfiguration5);

        this.initializeSfeHeaderInfo();
        this.domain.sfeOperationsgridCanEdit = false;
        this.allowQEPartFind = this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == 'T';
        this.domain.fullScreenDisable = true;
        if (!this.domain.witness) {
            this.domain.witness = {
                "loginId": "",
            };
        }
        
        this.domain.disableReverseFunction = true;
        this.domain.showCurrentStepOrderOnlySelected = this.getCachedCurrentStepOrderOnlySelectedValue();
        this.domain.sfeOperationQuickGridConfig = {};
        this.domain.opQuickGridDoNotSelectRow = false;
        this.domain.sfeClockWarningShownOnStateChange = false;
        this.domain.completionMemoTextCache = null;
        this.domain.isMultipleOperationStepSelected = false;
        this.domain.serialNumbersDisabled = true;

        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        if (this.vari) {
            if (this.domain.QEChoices.length == 0) {
                this.buildQuickEntry(this.vari[0]);
            }
            this.domain.sfeOperationQuickGridConfig = this.OperationQuickGetGridConfig();
        } else {
            this.tipSharedService.rootScope.$on('LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                if (this.domain.QEChoices.length == 0) {
                    this.buildQuickEntry(this.vari[0]);
                }
                this.domain.sfeOperationQuickGridConfig = this.OperationQuickGetGridConfig();
            });
        }

        this.domain.operationNotes = null;
        super.activate();
        this.getSessionVars();
        this.initAttachmentBars();
        this.setSfeOperationQuickGridData(this.domain.originalOperationGridData && this.domain.originalOperationGridData.length > 0 ? this.domain.originalOperationGridData : []);
        // rjw: need to reload the WO & operations when something changes in NC, IP or TI
        this.refreshPromise = promisePwadmin.then(() => {
            this.sfeIPAccess = this.userCanViewPage(this.userData.menuAccessMap.IPfrmIpInspect4) && this.domain.sfePwAdmin && this.domain.sfePwAdmin.shopFloorInspection == 'T';
            this.sfeTestAccess = this.userCanViewPage(this.userData.menuAccessMap.SNfrmSnTestInsp5)  && this.domain.sfePwAdmin && this.domain.sfePwAdmin.shopFloorInspection == 'T';
            let promise: Promise<void>;
            if (!this.domain.refreshData) {
                this.domain.refreshData = false;
                promise = Promise.resolve();
            } else {
                promise = this.refreshCurrentData();
            }
            return promise;
        });
        if (this.name == "shopfloorexecution" && this.notificationService) { // should be subscribed by only parent controller, no problem happened before because notification service allowed only one subscription in a sfe screen in a session which is also a bug reported under TWJ-4465
            this.notificationService.subscribe(this.userData.businessUnit, this);
        }
        
        // TODO Migration: Need to change these broadcasts using rootscope. We may need to create a global event service
        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
            this.buildQuickEntry(this.vari[0]);
        });

        this.tipSharedService.rootScope.$on('UPDATE_STEP_NC_STATUS', () => {
            this.loadWoOperationsList(this.domain.selectedWorkOrderData, this);
        });

        this.tipSharedService.rootScope.$on('REFRESH_CURRENT_DATA', () => {
            this.refreshCurrentData();
        });

        this.tipSharedService.rootScope.$on('UPDATE_OP_STATUS', () => {
            this.startOperationIfNotStarted();
        });

        this.tipSharedService.rootScope.$on('IP_INSP_CREATED_UPDATE_OP_STATUS', () => {
            this.startOperationIfNotStarted();
        });

        this.tipSharedService.rootScope.$on("USER_DATA_CHANGED_DUE_TO_BU_CHANGE", () => {
            this.userData = this.dataService.getUser().getUserData();
        });
        

        this.tipSharedService.rootScope.$on('TAKE_CONFIRMATION_TO_CLOSE_WORK_ORDER', () => {
            let woOperationStepRecord = lodash.get(this.domain, 'currentOperationInfo.woOperationStepRecord');
            this.takeConfirmationToCloseWO(woOperationStepRecord);
        });

        // TODO Migration: add splitter
        // this.tipSharedService.rootScope.$on('$viewContentLoaded', () => {
        //     importingSplitterPosition("ShopFloorSplitter");
        // });

        this.subscribeToEventQueueService(this.domain, "CHECK_OP_VALIDATION", () => {
            this.checkNavigationSkillLevel();
        });

        this.subscribeToEventQueueService(this.domain, "UPDATE_OP_NOTES", () => {
            this.getOperationNotesData();
        });
        
        this.initializeCustomDataMeasurementVariables();

        this.subscribeToEventQueueService(this.domain, "LAUNCH_GROUP_MANAGEMENT", () => {
            this.domain.showGroupManagementFooter = false;
            this.domain.currentGroupManagementModalState = "fullScreen";
            this.toggleBetweenFullScreenAndModal();
            this.readOnlyShopDataOperationNotes = true;
            showModal('#sfeGroupManagement');
            setTimeout(() => {
                $('#gmListing').trigger('click');
                $('#groupManagementListingTab').addClass('active');
            });
            this.populateGroupListing(this.domain.selectedWoRows, false, true);
        });

        this.subscribeToEventQueueService(this.domain, "UPDATE_OP_NOTES", () => {
            this.getOperationNotesData();
        });

        
        // TODO Migration, will add event in  html and call method from there
        $(document).keyup((e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 27) {
                $("#stickySidebar").show();
                $("#shopFloorUiTop").show();
                $('#pageContent').removeClass("no-margin");
                if (!this.currentStateName.includes("app.shopfloorexecution.sfelist") && !this.currentStateName.includes("app.shopfloorexecution.sfeoperations")) {
                    // TODO Migration: Need to test 
                    // showFirstPane("ShopFloorSplitter");
                    // saveSplitterPosition('ShopFloorSplitter');
                }
            }
        });

        $("#supervisorOverride").keyup((event) => {
            if ("shopfloorexecution" === this.name) {
                this.checkAuthenticationModalEvent(this, event, document.activeElement.id, 'supervisorOverride');
            }
        });
        $("#witnessAuthenticate").keyup((event) => {
            if ("shopfloorexecution" === this.name) {
                this.checkAuthenticationModalEvent(this, event, document.activeElement.id, 'witnessAuthenticate');
            }
        });
        $('#shopDataModal').scroll(() => {
            if ("shopfloorexecution" === this.name) {
                this.shopDataModalOnScroll();
            }
        });
        $('#qeInput').focus();

        if (this.currentStateName.includes("app.shopfloorexecution.sfeinstructions")) {
            this.domain.fromSfeInstruction = true;
        } else {
            this.domain.fromSfeInstruction = false;
        }

        this.domain.preventionMessageForLessSerialInWoThenRequired = this.getVariMessage("THE_NUMBER_OF_SERIAL_NUMBERS_ASSIGNED_IS_LESS_THAN_THE_WORK_ORDER_QUANTITY");
    
    }

    ngOnDestroy(): void {
        super.onDestroy()
    }

    ngAfterViewInit(): void {
        this.domain.opGridDataSource = new TipGridDataSource(
            this.domain.getOriginalOperationGridData.bind(this.domain),
            this.domain.getOpCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedOp.bind(this.domain),
            this.domain.getCurrentOpIndex.bind(this.domain),
            this.domain.setOpCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedOp.bind(this.domain),
            this.domain.setCurrentOpIndex.bind(this.domain),
        );
        this.domain.sfeOperationQuickDataGrid = this.sfeOperationQuickDataGrid;
    }

    activate(): void {
        super.activate();
    }

    refreshLeftPane(): void {
        //Trying to solved crushed grid issue in left pane
        // TODO Migration:  Need to test after adding splitter
        // var dataGrid = getGridInstance(this.domain.sfeOperationQuickGridContainer);
        // if (dataGrid) {
        //     dataGrid.refresh();
        // }
    }

    initializeSfeHeaderInfo(): void {
        this.woNumber = "";
        this.orderQty = 0;
        this.partNumber = "";
        this.partIsOnHold = false;
        this.partHoldChecks = [ITEM_MASTER_HOLD.BEGINSFEOPERATION, ITEM_MASTER_HOLD.COMPLETESFEOPERATION];
        this.domain.canInitiateOp = true;
        this.canCompleteOp = true;
        this.domain.woIsActive = true;

        this.planNumber = 0;
        this.planRevision = 0;
        this.sfHeaderAttachImage = TRANSPARENT_IMAGE;
        this.sfHeaderText = '';
        this.routeCode = '';
        this.routeNumber = null;
    }

    shopDataModalOnScroll(): void {
        // TODO Migration need to retest;
        if (this && this.customDataLoadStatus) {
            for (var key in this.customDataLoadStatus) {
                if (key && !this.customDataLoadStatus[key]) {
                    let element = $('#' + key)[0];
                    if (element && element.getBoundingClientRect().top < (window.innerHeight + 2000)) {
                        this.customDataLoadStatus[key] = true;
                        // let phase = this.scope.$root.$$phase;
                        // if (phase != '$apply' && phase != '$digest') {
                        //     this.scope.$apply();
                        // }
                    }
                }
            }
        }
    }

    disableTraceabilityModalDragging(): void {
        ($('#recordTraceabilityModal').find('.modal-content') as any).resizable({ 'disabled': true });
        ($('#recordTraceabilityModal').find('.modal-dialog') as any).draggable({ 'disabled': true });
    }

    setApprovalStatusAndHoldStepInfo(data, workOrderObj): void {
        if (data.forApprStatus) {
            workOrderObj.planApprovalStatus = 'APPROVED';
            workOrderObj.holdStepOrder = null;
            workOrderObj.holdStepOrderSub = null;
        } else if (data.fromChangeEvent) {
            workOrderObj.planApprovalStatus = 'NEW';
            workOrderObj.holdStepOrder = data.holdStepOrder;
            workOrderObj.holdStepOrderSub = data.holdStepOrderSub;
        }
    }

    processWOAfterNotification(data: any): void {
        if (this.domain.selectedWorkOrderData.workOrder == data.workOrder && !this.isNotificationOlderThanWorkOrder(data, this.domain.selectedWorkOrderData)) {
            this.setCurrentWorkOrderReadOnly(data);
            //if status changed from new to approved, grid shouold be refreshed to remove shadding
            this.domain.refreshOpGridOnHoldStepChanged = (data.forApprStatus && this.domain.selectedWorkOrderData.planApprovalStatus == 'NEW')
                || (data.fromChangeEvent && (this.domain.selectedWorkOrderData.holdStepOrder != data.holdStepOrder || this.domain.selectedWorkOrderData.holdStepOrderSub != data.holdStepOrderSub));

            this.setApprovalStatusAndHoldStepInfo(data, this.domain.selectedWorkOrderData);

            if (data.changeEventNum) {
                this.domain.selectedWorkOrderData.changeEventNum = data.changeEventNum;
            }
            if (data.routingRev && this.domain.selectedWorkOrderData.routeRev < data.routingRev) {
                this.domain.selectedWorkOrderData.routeRev = data.routingRev;
            }
        }
        if (this.domain.current.gridResults) {
            this.domain.current.gridResults.forEach(workOrderObj => {
                if (workOrderObj.workOrder ==  data.workOrder && workOrderObj.businessUnit == data.businessUnit && !this.isNotificationOlderThanWorkOrder(data, workOrderObj)) {
                    this.setApprovalStatusAndHoldStepInfo(data, workOrderObj);
                    if (data.routingRev && workOrderObj.routeRev < data.routingRev) {
                        workOrderObj.routeRev = data.routingRev;
                    }
                    if (!this.isNullOrUndefined(data.changeEventNum)) {
                        workOrderObj.changeEventNum = data.changeEventNum;
                    }
                }
            });
        }
    }

    getMessageForChangedOperationSteps(updatedSteps: any[]): string {
        let message = "";
        if (updatedSteps && updatedSteps.length > 0) {
            message = "\n\n" + updatedSteps.map(row => {
                let rowMessage = this.vari[0].WO_INSTRUCTION_HAS_CHANGED_NOTIFICATION_MESSAGE_SUB;
                rowMessage = rowMessage.replace('%step%', row.operationStep);
                rowMessage = rowMessage.replace('%sub%', row.operationStepSub);
                rowMessage = rowMessage.replace('%wo%', this.domain.selectedWorkOrderData.workOrder);
                rowMessage = rowMessage.replace('%loginid%', row.loginId);
                rowMessage = rowMessage.replace('%fname%', row.firstName);
                rowMessage = rowMessage.replace('%lname%', row.lastName);
                return rowMessage;
            }).join("\n\n");
        }
        return message;
    }

    handleLockedBatch(): void {
        if (this.domain.fromSfeInstruction) {
            this.domain.dispatchEvent('BATCH_LOCKED');
        } else {
            this.setCustomeElementsReadonlyFlag(this.customDataCaptureView, true);
            this.setCustomeElementsReadonlyFlag(this.customDataCaptureInstView, true);
        }
        this.updateBatchLockStatus(0, true);
    }

    onNotificationArrived(data: any, topic: any): void {
        if (!this.objectIsEmpty(this.domain.currentSelectedBatch) && topic == createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch.sfeBatchRecordsPk, this.userData.businessUnit)) {
            if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                this.handleLockedBatch();
                data.recordLockMessage = "BATCH_RECORD_LOCK_INFO_MESSAGE";
                this.domain.batchRecordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data);
                if (!this.domain.batchRecordLockNotificationReceived) {
                    this.domain.batchRecordLockNotificationReceived = true;
                    this.messageDialogBoxService.show(this.domain.batchRecordLockStatusMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
                this.handleRecordLockForSameUserOnNotificationArrived(data, "SNB", {
                    "showPromptIfLockedInOtherSession": true,
                    "messageDialogBoxService":          this.messageDialogBoxService,
                    "handleLockInSameSession":          () => {
                        this.updateBatchLockStatus(data.lockSn, false);
                    },
                    "handleLockInOtherSession": () => {
                        this.handleLockedBatch();
                    },
                    "onClickOkInPrompt": null
                });
            }
        } else if (this.domain.woIsActive && data.workOrder) {
            if (this.domain.selectedWorkOrderData.workOrder == data.workOrder
                && this.domain.selectedWorkOrderData.businessUnit == data.businessUnit
                && this.currentStateName.includes("app.shopfloorexecution")) {
                let previousPlanApprovalStatus = this.domain.selectedWorkOrderData.planApprovalStatus;
                this.processWOAfterNotification(data);

                if (data.fromChangeEvent || data.forApprStatus) {
                    let { message, workOrderHoldStepInfoNeedToDisplay } = this.generateChangeEventRelatedMessage(data.workOrder, data.holdStepOrder, data.holdStepOrderSub, data.forApprStatus, previousPlanApprovalStatus);

                    let rev = this.isNull(data.workOrderRevision) ? "" : data.workOrderRevision;
                    if (this.domain.refreshOpGridOnHoldStepChanged) {
                        //need to refresh op grids to update the hold yellow shadding
                        //also disable logic needs to be updated
                        this.refreshSfeOperationQuickGrid();
                        if (!this.objectIsEmpty(this.domain.currentOperationInfo.woOperationStepRecord)) {
                            let selectedRows = [];
                            selectedRows.push(this.domain.currentOperationInfo.woOperationStepRecord);
                            this.disableOpStepHeaderButtons(this.domain.originalOperationGridData, selectedRows);
                            if (!this.domain.readonlyOpSteps && !this.domain.readonlyGroupOpStep) {
                                this.enableCompletion(true);
                            }
                            this.recordIsViewOnly = this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep
                                || (this.domain.currentSelectedBatch && (this.domain.currentSelectedBatch.status == 'C' || this.domain.batchLockedByOther))
                                || this.domain.sfeViewOnly || !this.doesUserHaveSkill();
                            if (this.domain.fromSfeInstruction) {
                                this.domain.dispatchEvent('OP_STEP_READONLY_LOGIC_CHANGED', { "opStepReadOnly": this.recordIsViewOnly });
                            }
                            this.setCustomeElementsReadonlyFlag(this.domain.customDataCaptureView, this.recordIsViewOnly);
                            this.setCustomeElementsReadonlyFlag(this.domain.customDataCaptureInstView, this.recordIsViewOnly);
                        }
                    }
                    if (!this.domain.woNotificationSet[data.workOrder + data.businessUnit + rev] || workOrderHoldStepInfoNeedToDisplay) {
                        this.domain.woNotificationSet[data.workOrder + data.businessUnit + rev] = true;
                        if (data.forApprStatus) {
                            message += this.getMessageForChangedOperationSteps(data.updatedSteps);
                        }
                        if (!this.isNullOrEmpty(message)) {
                            this.showSingleWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK, null, {
                                "isHtmlMessage": workOrderHoldStepInfoNeedToDisplay, "onModalReady": null }).then(() => {
                                this.refreshCurrentData(true);
                            });
                        }
                    }
                } else {
                    let message = this.vari[0].WO_STEPS_CHANGED_NOTIFICATION_MESSAGE;
                    let rev = this.isNull(data.workOrderRevision) ? "" : data.workOrderRevision;
                    if (!this.domain.woNotificationSet[data.workOrder + data.businessUnit + rev]) {
                        this.domain.woNotificationSet[data.workOrder + data.businessUnit + rev] = true;
                        if (data.domain.stepOrderChangeNotification) {
                            message = message.replace('%wo%', data.workOrder);
                            message = message.replace('%loginid%', data.loginId);
                            message = message.replace('%fname%', data.firstName);
                            message = message.replace('%lname%', data.lastName);

                            let warningPromise = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.OK);
                            if (!this.isCurrentSelectedWorkOrderInProcessOfChangeEvent()) {
                                warningPromise = this.showSingleWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                            warningPromise.then(() => {
                                this.refreshCurrentData(true);
                                this.domain.stepOrderChangeNotification = true;
                            });
                        } else {
                            this.refreshCurrentData(true);
                        }
                    }
                }
            } else if (this.currentStateName.includes("app.shopfloorexecution")) {
                this.processWOAfterNotification(data);
            }
        }
    }

    showSingleWarningMessage(key, modalMode, modalHeader?: string, additionalConfigs?: {isHtmlMessage: boolean, onModalReady: Function}): Promise<MESSAGE_DIALOG_BOX> {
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

    isNotificationOlderThanWorkOrder(notificationData: any, workOrderObj: any): boolean {
        return notificationData.routingRev && workOrderObj.routeRev > notificationData.routingRev;
    }

    setCurrentWorkOrderReadOnly(data: any): void {
        this.enableCompletion(false);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange": {
                const goingToState = transitionInfo.goingToState;
                const goingToStateParams = transitionInfo.goingToStateParams;
                if (!goingToState.startsWith('app.shopfloorexecution')) {
                    this.domain.clockMode = null;
                    this.domain.reloadExistingGridData = false;
                    if (!this.domain.sfeClockWarningShownOnStateChange
                        && !(this.sfeEntryStateParams && this.sfeEntryStateParams.fromState == "app.testinspect.testinspectcreate")) {
                        this.domain.stateChangeGoingState = goingToState;
                        this.domain.stateChangeParam = goingToStateParams;
                        this.domain.sfeClockWarningShownOnStateChange = true;
                        this.takeActionOnClockSelection(true);
                        return false;
                    }
                    if (this.notificationService) {
                        //if leaving shop floor add side bar back in
                        $("#stickySidebar").show();
                        $("#shopFloorUiTop").show();
                        $('#pageContent').removeClass("no-margin");
                        //User going to leave the page, unscubscribe
                        this.notificationService.unsubscribe(this.userData.businessUnit, this);
                    }
                    this.angularDataService.setSelectedWorkOrderData(null);
                    this.angularDataService.setCurrentOperationInfo(null);
                }
                if (!this.objectIsEmpty(this.domain.currentSelectedBatch)) {
                    this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk, true);
                    if (this.notificationService) {
                        this.notificationService.unsubscribe(createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch.sfeBatchRecordsPk, this.userData.businessUnit));
                    }
                }
                super.cleanup();
                break;
            }
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout": {
                super.cleanup("unloadHandler");
                if (!this.objectIsEmpty(this.domain.currentSelectedBatch)) {
                    this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk, true);
                    this.notificationService.unsubscribe(createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch.sfeBatchRecordsPk, this.userData.businessUnit));
                }
                break;
            }
            default:
                break;
        }
        return true;
    }

    afterSplitterDrag() {
        this.sfeOperationQuickDataGrid.getGridInstance().refresh();
    }

    getQuickQueryEntry(): boolean {
        return this.domain.quickQueryEntry;
    }

    userCanViewPage(formAccess: any): boolean {
        // Only show if user has edit or view access to form, individual controllers should handle edit/viewonly functionality
        return (formAccess && (formAccess.accessType == 'E' || formAccess.accessType == 'V')) ? true : false;
    }

    userCanEditPage(formAccess: any): boolean {
        return (formAccess && formAccess.accessType == 'E') ? true : false;
    }

    initAttachmentBars(): void {
        this.skillLevelResultsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.dataSegmentResultsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.witnessCommentAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.viewOverrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.witnessHistCommentAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.operationAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.lowerLevelAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.workOrderAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.skillLevelResultsAttachSettings);
        this.setupAttachBars(this.witnessCommentAttachSettings);
        this.setupAttachBars(this.viewOverrideAttachSettings);
        this.setupAttachBars(this.witnessHistCommentAttachSettings);
        this.setupAttachBars(this.workOrderAttachSettings);
        this.setupAttachBars(this.operationAttachSettings);
        this.setupAttachBars(this.lowerLevelAttachSettings);
    }

    setQEValue(item: string) {
        this.QEValue = item;
    }

    buildQuickEntry(lang: Map<string, string>): void {
        if (this.domain.QEChoices) {
            this.domain.QEChoices.splice(0, this.domain.QEChoices.length); // clear array
        } else {
            this.domain.QEChoices = [];
        }
        for (let i = 0; i < QEBase.length; i++) {
            let entry: BasicDropdownElement = {
                id: QEBase[i].key,
                name: lang[QEBase[i].display]
            };
            this.domain.QEChoices.push(entry);
        }
    }

    openQEMRU(): void {
        $log.info("openQEMRU");
        switch (this.domain.QEChoice) {
            case "SN":
                this.mruValues = this.angularDataService.getMRUList("serialNumberMRU");
                break;
            case "PN":
                this.mruValues = this.angularDataService.getMRUList("partNumberMRU");
                break;
            case "LO":
                this.mruValues = this.angularDataService.getMRUList("operationMRU");
                break;
            case "NO":
                this.mruValues = this.angularDataService.getMRUList("operationMRU");
                break;
            case "WO":
                this.mruValues = this.angularDataService.getMRUList("workOrderMRU");
                break;
            case 'PLN':
                this.mruValues = this.angularDataService.getMRUList("planNumberMRU");
                break;
            case 'PLR':
                this.mruValues = this.angularDataService.getMRUList("planRevisionMRU");
                break;
            default:
                // should never get here.
                this.mruValues = [];
                break;
        }
    }


    // TODO Migration: will add onOkClickMultiple event for work order find form
    selectWorkOrderFind(selectedRows: WorkOrderFindFormEvent): void {
        $log.info("selectWorkOrderFind");
        if (selectedRows) {
            if (context == WORK_ORDER_FIND_FORM_CONTEXT.TRACEABILITY_MULTIPLE_WORK_ORDER) {
                this.handleTraceabilityMultipleWorkOrders(selectedRows);
            } else {
                this.QEValue = selectedRows.workOrder; // if not multi-select then selectedRows is a work order object; not an array
                this.addQEMRUEntry(this.QEValue);
            }
        }
    }

    clearQEValue(): void {
        this.QEValue = "";
        this.clearScreen();
    }

    selectOperationFind(selectedRow: OperationFindFormEvent): void {
        $log.info("selectOperationFind");
        if (this.operationFindFormSelect == 'GroupCreationBySelectSerial') {
            this.domain.opCodeForGroup = selectedRow[0].operationCode;
            this.validateOpCodeAndFetchStepsListForGroupCreation(this.domain.opCodeForGroup);
        } else if (this.operationFindFormSelect == 'TCC') {
            this.tccData.operationCode = selectedRow[0].operationCode;
        } else {
            this.QEValue = selectedRow[0].operationCode;
        }
        this.addQEMRUEntry(this.QEValue);
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent): void {
        $log.info("partNumberFindFormGridClickOK");
        if (selectedRows && selectedRows.length > 0) {
            this.QEValue = selectedRows[0].partNumber;
            this.addQEMRUEntry(this.QEValue);
        }
    }

    // TODO Migration after find form components are viewed using view child
    openQEFind(): void {
        $log.info("openQEFind");
        // TODO
        let findFormParams = {};
        switch (this.domain.QEChoice) {
            case "SN":
                //
                break;
            case "PN":
                this.formLoaded.partnumber = true;
                this.timeout(() => {
                    openPartNumberFindForm(this);
                }, 100);
                break;
            case "LO":
                findFormParams.appliesTo = [ "APPLIES_TO_ROUTING", "APPLIES_TO_IP" ];
                this.operationFindFormSelect = 'LO';
                this.formLoaded.operation = true;
                this.timeout(() => {
                    angular.element('#OperationFind').modal('show');
                    openOperationFindForm(this, findFormParams);
                }, 100);
                break;
            case "NO":
                findFormParams.appliesTo = [ "APPLIES_TO_ROUTING", "APPLIES_TO_IP" ];
                this.operationFindFormSelect = 'NO';
                this.formLoaded.operation = true;
                this.timeout(() => {
                    angular.element('#OperationFind').modal('show');
                    openOperationFindForm(this, findFormParams);
                }, 100);
                break;
            case "WO":
                this.formLoaded.workorder = true;
                this.timeout(() => {
                    angular.element('#WorkOrderFind').modal('show');
                    openWorkOrderFindForm(this);
                }, 100);
                break;
            default:
                // should never get here.
                break;
        }
    }

    changeQEChoice(): void {
        $log.info("changeQEChoice");
        this.QEValue = "";
        this.updateQEFindPerm();
        this.openQEMRU();
        this.saveSessionVars();
    }

    getSessionVars(): void {
        $log.info("getSessionVars");
        let params: UserSettingsRequestDTO = {
            "loginId": this.userData.loginId
        };
        this.domain.sfSessionVarsPromise = firstValueFrom(this.shopFloorExecutionService.getSFSessionVars(params)).then(data => {
            $log.info('get SFSessionVars: ', data);
            this.domain.QEChoice = 'WO';
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else if (data.ldata) {
                let userPref = JSON.parse(data.ldata);
                if (userPref && typeof userPref === 'object') {
                    if (userPref.QEChoice) {
                        this.domain.QEChoice = userPref.QEChoice;
                    }
                    if (userPref.queryType) {
                        this.domain.setQueryType(userPref.queryType);
                    }
                }
            }
            this.updateQEFindPerm();
            this.openQEMRU();
        });
    }

    updateQEFindPerm(): void {
        switch (this.domain.QEChoice) {
            case "SN":
                this.allowQEFind = false;
                break;
            case "PN":
                if (this.allowQEPartFind) {
                    this.allowQEFind = true;
                } else {
                    this.allowQEFind = false;
                }
                break;
            case "LO":
                this.allowQEFind = true;
                break;
            case "NO":
                this.allowQEFind = true;
                break;
            case "WO":
                this.allowQEFind = true;
                break;
            default:
                this.allowQEFind = false;
                break;
        }
    }

    //get SFE PwAdmin Data
    getPwadmin(): Promise<void> {
        if (this.objectIsEmpty(this.domain.sfePwAdmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.shopFloorExecutionService.getSFEPwAdmin(params))
                .then(data => {
                    $log.info('get sfepwadmin: ', data);
                    if (data.message) {
                        this.showWarningMessageOk(data.message);
                    } else {
                        this.domain.setSfePwadmin(data.sfePwAdmin);
                        this.sfePwadmin = data.sfePwAdmin;
                        if (this.sfePwadmin && this.sfePwadmin.shopFloorManufacturing == "T") {
                            this.completionsVisible = true;
                        }
                    }
                });
        } else {
            this.sfePwadmin = this.domain.sfePwAdmin;
            if (this.sfePwadmin && this.sfePwadmin.shopFloorManufacturing == "T") {
                this.completionsVisible = true;
            }
            return Promise.resolve();
        }
    }

    refreshCurrentData(fromNotification: boolean = false): Promise<void> {
        let promise = this.setSelectedWorkOrderData(this.domain.selectedWorkOrderData, false, this.domain.current.recordIndex, fromNotification);
        this.domain.refreshData = false;
        return promise;
    }

    //get SnSetup Data
    getSnSetup() {
        if (this.objectIsEmpty(this.domain.snSetup)) {
            return this.dataService.getSnSetup()
                .then(data => {
                    $log.info('get snSetup: ', data.data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element("#warningModalParent").modal("show");
                    } else {
                        this.domain.setSnSetup(data.data.snSetup);
                        this.snSetup = data.data.snSetup;
                    }
                });
        } else {
            this.snSetup = this.domain.snSetup;
        }
    }

    performOpStepListUpdate(self, data, selectedWorkOrderData: ShopFloorWorkOrderItem, fromNotification,  reselect, afterCompletion, deferred) {
        let selectedOperationStepsn = ( self.domain.currentOperationInfo && self.domain.currentOperationInfo.woOperationStepRecord && self.domain.currentOperationInfo.woOperationStepRecord.stepSn ) ? self.domain.currentOperationInfo.woOperationStepRecord.stepSn : null;
        $log.info("loadWoOperationsList: ", data);
        self.setOriginalOperationGridData();
        self.domain.opGridResults = [];
        self.setSfeOperationQuickGridData();
        if (data.data.message) {
            self.warningMessage = data.data.message;
            self.openWarningModel();
        } else {
            self.setOriginalOperationGridData(data.data.workOrderOperationsList);
            self.domain.opGridResults = data.data.workOrderOperationsList;
            self.domain.allShopToolsGridData = data.data.sfeToolUsage ? data.data.sfeToolUsage : [];
            self.domain.critReqToolListingData = data.data.requiredToolsList ? data.data.requiredToolsList : [];
            self.setSfeOperationQuickGridData(self.domain.originalOperationGridData ? self.domain.originalOperationGridData : []);
            if (reselect) {
                let alreadySelectedOperation = self.domain.originalOperationGridData.find(x => (x.stepSn == selectedOperationStepsn && x.operationStatus != 'C'));
                if (alreadySelectedOperation) {
                    self.setCurrentOperation(alreadySelectedOperation, self);
                } else {
                    self.setLowestWoOpSelected(self.domain.originalOperationGridData, self);
                }
            }
            self.domain.opMapSource = new DevExpress.data.DataSource({
                "store":    self.domain.originalOperationGridData,
                "paginate": false
            });
            if (reselect) {
                self.domain.opResIndex = self.domain.opGridResults.indexOf(self.domain.currentOperationInfo.woOperationStepRecord);
                $log.info("opResIndex: " + self.domain.opResIndex);
            }
            if (!self.domain.opGridConfig) {
                self.domain.opGridConfig = self.opListGetGridConfig();
            }
            if (!afterCompletion) {
                self.scope.$broadcast('LOAD_OPERATIONS');
            }
            $log.info("broadcast LOAD_OPERATIONS");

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

            if (this.domain.stepOrderChangeNotification) {
                this.refreshSfeOperationQuickGrid();
            }
            // operationListModifiedNotApproved is only populated when work order in change event and only usage was to show warning
            // But as per current requirement only change event warning needs to be shown when in change event mode
            // So the usage of operationListModifiedNotApproved is now obsolete and thats why commenting all the codes
            // edge case that user is refreshing screen waiting for wo to be approved if this is the case keep rows highlighted so they know what was changed
            this.processWorkOrderChangeEventInformationForWorkOrder(selectedWorkOrderData, data.data.stepsThatAreChangedInApprovedChangeEvent, fromNotification);
            this.domain.workOrderActionItemList = data.data.actionItemList;
            this.addRedBorderToShopDataButton();
        }
        if (deferred) {
            deferred.resolve();
        }
        $log.info("loadWoOperationsList resolved");
    }

    refreshMultiClockState() {
        if (this.domain.currentOperationInfo.woOperationStepRecord) {
            this.updateSfeClockStateForCurrentSelectedOperationStep(this.domain.currentOperationInfo.woOperationStepRecord, this);
        }
    }

    //Put in place to check skill level when user navigates to instruction tab or operation tab instead of warning them when they are still on the list tab.
    checkNavigationSkillLevel() {
        if (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.userHasSkill != null && !this.domain.userHasSkill) {
            this.performValidationForSelectedRow(this.domain.currentOperationInfo.woOperationStepRecord, this);
        }
    }

    //Memo text from G_MEMO_TEXT
    loadMemoText(rowData, thisScope) {
        let mtsn = rowData.workOrderNoteMtsn ? rowData.workOrderNoteMtsn : rowData.witnessCommentMtsn ? rowData.witnessCommentMtsn : 0;
        let descriptionMemoReqDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getMemoText(descriptionMemoReqDto)
            .then(data => {
                if (rowData.witnessCommentMtsn > 0) {
                    thisScope.witnessHistComments = data.data.text;
                } else {
                    thisScope.woNotes = data.data.text;
                }
            });
    }
    activeClockOn(thisScope, isEnabled) {
        thisScope.clockOnActive = isEnabled;
    }

    skillLevelValidationCancel() {
        angular.element("#skillLevelModal").modal("hide");
        if (this.opValidateSkillFor == "WITNESS") {
            this.cancelAddWitness();
        }
    }

    cancelClickedFromSkillLevelWarnModal() {
        cancelAttachmentBars([ this.skillLevelResultsAttachSettings ]).then(() => {
            this.timeout(() => {
                if (this.expirationWarningFromMaterialAllocationLoad) {
                    this.okShopDataCollection();
                }
                if (this.materialExpirSupOverrideFlag === true) {
                    this.currentElement.disableStartTime = true;
                }
                if (this.overConsumptionAuthorizationFromTransactionModal && !this.resumeIssuedQuantity) {
                    this.overConsumptionAuthorizationFromTransactionModal = false;
                    let selectedData = getGridInstance(this.tcLowerLevelGridContainer).getSelectedRowsData();
                    selectedData[0].issuedQuantity = this.oldIssuedQuantity;
                } else if (this.overConsumptionAuthorizationFromTransactionModal && this.resumeIssuedQuantity) {
                    this.resumeIssuedQuantity(false);
                }
            }, 0);
        });
    }

    cancelClickedFromWarnModal(): void {
        this.materialExpirSupOverrideFlag = false;
        this.overrideInv = false;
        if (this.expirationWarningFromMaterialAllocationLoad) {
            this.okShopDataCollection();
        }
        if (this.currentElement) {
            this.currentElement.disableStartTime = true;
        }
    }

    openMaterialExpirSupervisorOverrideModal(): void {
        this.errorMessageShow = false;
        this.supervisorLoginId = this.userData.supervisor;
        this.supervisorPassword = "";
        this.overrideComments = "";
        this.supervisorAuthenticateSuccess = false;
        this.skillLevelResultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder = false;
        this.materialExpirSupOverrideFlag = true;
        if (this.userData.samlUser === true) {
            window.localStorage.setItem('modLinkFrom', 'SFE_MAT_ALLOC');
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', 'false');
            window.localStorage.setItem('moduleName', 'SFE_MAT_ALLOC_SUPERVISOR_OVERRIDE');
            if (this.tempInventoryGridData) {
                let tempInventoryItemNumber: string = this.tempInventoryGridData.inventoryItemNumber ?  this.tempInventoryGridData.inventoryItemNumber.toString() : "";
                window.localStorage.setItem('inventoryItemNumberSfeMatAlloc', tempInventoryItemNumber);
            }
            window.open("../saml/login", '_blank');
            showModal("#newuserDetectMessage");
        } else {
            showModal("#supervisorOverride");
            $("#loginIdInput").trigger("focus");
            if (!isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        }
    }

    openSupervisorOverrideModal(): void {
        this.errorMessageShow = false;
        this.supervisorLoginId = this.userData.supervisor;
        this.supervisorPassword = "";
        this.overrideComments = "";
        this.supervisorAuthenticateSuccess = false;
        this.skillLevelResultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder = false;
        this.materialExpirSupOverrideFlag = false;
        hideModal("#skillLevelModal");
        if (this.userData.samlUser === true) {
            // To open SAML login window for supervisor authentication SAML User
            console.log ("Open SSO Login");
            window.localStorage.setItem('modLinkFrom', 'SN');
            window.localStorage.setItem('modLinkPk', this.domain.currentOperationInfo.woOperationStepRecord.stepSn.toString());
            window.localStorage.setItem('supervisorLoginId', this.supervisorLoginId);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', 'true');
            window.localStorage.setItem('overConsumptionAuthorizationFromTransactionModal', 'false');
            window.localStorage.setItem('overConsumptionWarningDetail',  null);
            window.localStorage.setItem('moduleName', 'SFE_SUPERVISOR_OVERRIDE');
            window.open("../saml/login", '_blank');
            showModal("#newuserDetectMessage");
        } else {
            showModal("#supervisorOverride");
            $("#loginIdInput").trigger("focus");
            if (!isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        }
    }

    validateSupervisor(scope = this, validateSuperviseOverride ): void {
        if (scope.supervisorLoginId && scope.supervisorPassword) {
            let params: SupervisorAuthenticateRequestDTO = {
                "loginId":                   scope.supervisorLoginId,
                "password":                  scope.supervisorPassword,
                "validateSuperviseOverride": validateSuperviseOverride
            };
            scope.shopFloorExecutionService.supervisorAuthenticate(params).subscribe(data => {
                if (scope.materialExpirSupOverrideFlag === true) {
                    if (data.message == "INVALID_LOGIN_PASS") {
                        scope.authenticateWarningMessage = scope.vari[0].INVALID_LOGINID_PASSWORD;
                        scope.errorMessageShow = true;
                    } else if (data.message == "CONTACT_SYSTEM_ADMIN") {
                        scope.authenticateWarningMessage = scope.vari[0].CONTACT_SYSTEM_ADMIN;
                        scope.errorMessageShow = true;
                    } else if (data.message == "USER_NOT_AUTH_TO_SKILL_LEVEL_OVERRIDE") {
                        scope.authenticateWarningMessage = scope.vari[0].INVALID_LOGIN_FOR_OVERRIDE;
                        scope.errorMessageShow = true;
                    } else if (data.message === "USER_NOT_AUTH_TO_SUPERVISOR_OVERRIDE") {
                        scope.authenticateWarningMessage = scope.vari[0].USER_NOT_AUTH_TO_SUPERVISOR_OVERRIDE;
                        scope.errorMessageShow = true;
                    } else if (data.message) {
                        scope.authenticateWarningMessage = data.message;
                        scope.errorMessageShow = true;
                    } else {
                        scope.errorMessageShow = false;
                        scope.supervisorAuthenticateSuccess = true;
                        scope.dataSegmentResultsAttachSettings.isViewOnly = false;
                        scope.skillLevelResultsAttachSettings.isViewOnly = false;
                    }
                } else {
                    if (data.message == "INVALID_LOGIN_PASS") {
                        scope.authenticateWarningMessage = scope.vari[0].INVALID_LOGIN_FOR_OVERRIDE;
                        scope.errorMessageShow = true;
                    } else if (data.message == "CONTACT_SYSTEM_ADMIN") {
                        scope.authenticateWarningMessage = scope.vari[0].CONTACT_SYSTEM_ADMIN;
                        scope.errorMessageShow = true;
                    } else if (data.message) {
                        scope.authenticateWarningMessage = data.message;
                        scope.errorMessageShow = true;
                    } else {
                        scope.errorMessageShow = false;
                        scope.supervisorAuthenticateSuccess = true;
                        scope.dataSegmentResultsAttachSettings.isViewOnly = false;
                        scope.skillLevelResultsAttachSettings.isViewOnly = false;
                    }
                }
            });
        } else {
            scope.authenticateWarningMessage = scope.vari[0].INVALID_LOGIN_PASS;
            scope.errorMessageShow = true;
            $("#loginIdInput").trigger("focus");
            if (!isNullOrEmptyString(scope.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        }
    }

    performOverride(): void {
        let self = this;
        if (this.overrideComments && !this.materialExpirSupOverrideFlag) {
            saveAttachmentBars([ this.skillLevelResultsAttachSettings ]).then(() => {
                let params: SkillLevelOverrideDTO = {
                    "modLinkFrom":           "SN",
                    "modLinkPk":             this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                    "overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
                    "whoApproved":           this.supervisorLoginId,
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              this.overrideComments
                };
                this.shopFloorExecutionService.saveSkillOverride(params).subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.showWarningMessageOk(this.warningMessage).then( () => {
                            this.warningClickOk();
                        })
                    } else {
                        if (this.overConsumptionAuthorizationFromTransactionModal) {
                            hideModal("#transactMaterialModal");
                            hideModal("#supervisorOverride");
                            this.overConsumptionAuthorizationFromTransactionModal = false;
                            if (this.resumeIssuedQuantity) {
                                this.resumeIssuedQuantity(true);
                            } else {
                                this.calculateTransaction(this.issuedQuantityValidation);
                            }
                        } else {
                            this.domain.currentOperationInfo.isOperationEditable = true;
                            this.domain.currentOperationInfo.isOperationReadOnly = false;
                            this.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                            this.domain.currentOperationInfo.hasBeenOverridden = true;
                            this.domain.currentOperationInfo.overrideComments = self.overrideComments;
                            this.domain.currentOperationInfo.overrideAttachmentGrp = self.skillLevelResultsAttachSettings.attachmentGrp;
                            this.domain.userHasSkill = true;
                            this.drawRedBorder = false;
                            this.enableDisableSubmenuElementsBasedOnSelectedRow(this.domain.currentOperationInfo.woOperationStepRecord);
                            hideModal("#supervisorOverride");
                            this.warningMessage = this.vari[0].AUTHENTICATION_SUCCESSFUL;
                            this.showWarningMessageOk(this.warningMessage).then( () => {
                                this.warningClickOk();
                            })
                        }
                    }
                });
            });
        } else if (this.overrideComments && this.materialExpirSupOverrideFlag === true) {
            // ! TODO
            saveAttachmentBars([ this.skillLevelResultsAttachSettings ]).then(() => {
                this.shopFloorExecutionService.getCurrentDBTime().subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let params: MaterialExpirSupOverrideDTO = {
                            "modLinkFrom":           "SFE_MAT_ALLOC",
                            "overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
                            "whoApproved":           this.supervisorLoginId,
                            "overriddenFor":         this.userData.loginId,
                            "businessUnit":          this.userData.businessUnit,
                            "comments":              this.overrideComments,
                            "workOrder":             this.domain.selectedWorkOrderData.workOrder,
                            "inventoryItemNumber":   this.tempInventoryGridData.inventoryItemNumber,
                            "dateApproved":          data.currentDate
                        };
                        this.materialExpirSupOverrides.push(params);
                        if (!this.expirationWarningFromMaterialAllocationLoad) {
                            let lData = JSON.parse(this.currentElementRecord.attributes);
                            if (lData.requireInventoryItems === 'T' && this.tempInventoryGridData.preReleaseState === 'T') {
                                let warningMessage = this.vari[0].THE_MATERIAL_ALLOCATED_IS_IN_PRERELEASE_STATE_DO_YOU_WISH_TO_CONTINUE;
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

                        this.drawRedBorder = false;
                        this.materialExpirSupOverrideFlag = false;
                        hideModal("#supervisorOverride");
                        this.continueTransaction();
                    }
                });
            });
        } else {
            this.drawRedBorder = true;
            hideModal("#supervisorOverride");
            this.warningMessage = this.vari[0].SUPPERVISOR_COMMENT_WARNING;
            this.showWarningMessageOk(this.warningMessage).then( () => {
                this.warningClickOk();
            })
        }
    }

    warningClickOk(): void {
        if (this.warningMessage == this.vari[0].SUPPERVISOR_COMMENT_WARNING) {
            showModal("#supervisorOverride")
        } else if (this.warningMessage == this.vari[0].QTY_TO_COMPLETE_CANNOT_BE_BLANK_ZERO) {
            this.showPartialCompleteModal();
        } else if (this.warningMessage && (this.warningMessage.indexOf("cannot be greater than the remaining Work Order") !== -1)) {
            this.showPartialCompleteModal();
        } else if (this.warningMessage == this.vari[0].NO_ROUTING_EXISTS_FOR_WORK_ORDER && this.getQuickQueryEntry() && (this.domain.current.gridData.length == 1)) {
            angular.element('#qeInput').focus(); //! TODO
            this.setQuickQueryEntry(false);
        }
    }

    openSerialNumbersModal(): void {
        this.hasDestroyedSerial = false;
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let params: WorkOrderRequestDTO = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.shopFloorExecutionService.getAssignedSerialNumbersForWorkOrder(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.showWarningMessageOk(this.warningMessage).then( () => {
                        this.warningClickOk();
                    })
                } else {
                    showModal("#serialNumbersModal");
                    this.setFocusToBarcodeInput("barCodeInputSerialModal");
                    if (data.assignedSerialNumberList) {
                        this.serialNumbersGridData = data.assignedSerialNumberList;
                    }
                    this.serialNumbersGridConfig = this.getSerialNumbersGridConfigs();
                }
            });
        } else {
            showModal("#serialNumbersModal");
            this.setFocusToBarcodeInput("barCodeInputSerialModal");
            this.serialNumbersGridData = [];
            this.serialNumbersGridConfig = this.getSerialNumbersGridConfigs();
        }
        this.canCreateConfig = false;
    }

    // Allow user to click & view current Part Hold details
    viewItemMasterControl(): void {
        this.domain.itemMasterControlFindFormComponent.loadComponent().then(element => {
            element.showFindForm(this.partNumber, null, true);
        })
    }

    getSerialNumbersGridConfigs(): TipGridConfig<AssignedSerialNumberForWorkOrderDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.serialNumbersGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getSerialNumbersGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onSelectionChanged = ( e ) => {
            this.canCreateConfig = this.canCreateConfiguration( e.selectedRowsData );
            if (e.selectedRowsData.length > 0) {
                this.productIdentReport.labelOption = "S";
                this.productIdentReport.optionDisabled = false;
            } else {
                this.productIdentReport.labelOption = "Q";
                this.productIdentReport.optionDisabled = true;
            }
        };
        return gridConfig;
    }


    //Show View Clocked Time model
    getViewTimeData(): void {
        this.viewTimeGridConfig = this.getViewTimeGridConfig();
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let params = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.shopFloorExecutionService.getSfeClock(params) //! not In service file
                .then(data => {
                    $log.info('get sfepwadmin: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.showWarningMessageOk(this.warningMessage).then( () => {
                            this.warningClickOk();
                        })
                    } else {
                        showModal("#viewClockedTime");
                        this.setFocusToBarcodeInput("barCodeInputViewTimeModal");
                        if (data.sfeClockList) {
                            this.originalViewTimeGridData = data.sfeClockList;
                        } else {
                            this.originalViewTimeGridData = [];
                        }
                        this.viewTimeGridData = lodash.cloneDeep(this.originalViewTimeGridData);
                        if (this.domain.showCurrentStepOrderOnlySelected) {
                            this.filterTimeGridData();
                        }

                        let dataGrid = this.viewTimeDataGrid.getGridInstance();
                        setTimeout(function () {
                            dataGrid.refresh();
                        }, 300);
                    }
                });
        } else {
            showModal("#viewClockedTime");
            this.setFocusToBarcodeInput("barCodeInputViewTimeModal");
            this.viewTimeGridData = [];
        }
    }

    getViewTimeGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getViewTimeGridColumns(this.vari[0]);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady - getViewTimeGridConfig', e);
            superOnContentReady(e);
            var dataGrid = getGridInstance(self.viewTimeGridContainer);
            if (dataGrid) {
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    this.timeClockedRowData = e.component.getSelectedRowsData(0)[0];
                    // this.domain.setSelectedClockedListRow(self.timeClockedRowData);
                    if (self.timeClockedRowData) {
                        this.setViewTimeHeader(self.timeClockedRowData);
                    } else {
                        self.setViewTimeHeader(self.domain.currentOperationInfo.woOperationStepRecord);
                    }
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                let rowData = e.key;
                // this.domain.currentClockedRecordIndex = this.domain.clockedGridResults.indexOf(e.data);
                // this.domain.selectedClockedListRow = this.domain.clockedGridResults[this.domain.currentClockedRecordIndex];
                // this.domain.setSelectedClockedListRow(rowData);
                // this.changeViewTimeSelectedRow();
                this.setViewTimeHeader(rowData);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.setViewTimeHeader(e.selectedRowKeys.length ? e.selectedRowKeys[0] : this.domain.currentOperationInfo.woOperationStepRecord);
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.height = 670;
        return gridConfig;
    }

    getViewTimeGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'transactType',
                "caption":   lang.TRANSACTION_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'clockInOutTime',
                "dataType":  'datetime',
                "caption":   lang.CLOCK_IN_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'laborType',
                "caption":   lang.LABOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'rejectDocument',
                "caption":   lang.REJECTION_DOC
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "caption":   lang.WORK_SHIFT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "dataType":  'string',
                "caption":   lang.REVISED_BY
            }
        ];
        return columns;
    }

    initiateClockFromGroupManagement() {
        this.initiateMultiClock(true);
    }

    initiateMultiClock(fromGroupManagement) {
        this.clockOnFromGroupManagement = fromGroupManagement;
        this.domain.clockMode = "multiOn";
        this.takeActionOnClockSelection();
    }performMultiClock() {
        $log.info("performMultiClock");
        return runMultiClock(this);
    }

    initiateClockOn() {
        this.domain.clockMode = "on";
        this.takeActionOnClockSelection();
    }

    performClockOn() {
        var self = this;
        this.doExtendChecks = true;
        this.selectCurrentOperation();
        this.checkForTimeLapseWarning().then(() => {
            runClockOn(this.userData.loginId, this.domain, this).then(result => {
                if (result.lessSerialValidationFailed) {
                    return;
                }
                $log.info("performClockOn: ", result);
                let hasOpenNcList = lodash.has(this.domain.currentOperationInfo, 'openNcList');
                if (result.clockedOn) {
                    if (result.userId == self.userData.loginId) {
                        self.getClockState();
                    } else {
                        self.getClockState(result.userId);
                    }
                    this.setWorkOrderToWIPIfStatusIsREL();
                    if (hasOpenNcList) {
                        this.domain.currentOperationInfo.isOperationEditable = true;
                        this.domain.currentOperationInfo.isOperationReadOnly = false;
                        this.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                    }
                } else {
                    if (hasOpenNcList) {
                        this.domain.currentOperationInfo.isOperationEditable = false;
                        this.domain.currentOperationInfo.isOperationReadOnly = false;
                        this.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                    }
                }
            });
        });
    }

    checkIfClockedOntoSelectedOpStep(clockOnRecord) {
        return clockOnRecord && this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord
            && this.domain.currentOperationInfo.woOperationStepRecord.workOrder == clockOnRecord.workOrder && this.domain.currentOperationInfo.woOperationStepRecord.stepOrder == clockOnRecord.stepOrder && this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub == clockOnRecord.stepOrderSub;
    }

    initiateClockOff() {
        this.domain.clockMode = "off";
        this.takeActionOnClockSelection();
    }

    changeViewTimeSelectedRow() {
        let dataGrid = getGridInstance(this.viewTimeGridContainer);
        dataGrid.selectRows(this.domain.selectedClockedListRow, false);
    }

    setViewTimeHeader(data) {
        if (this.isNull(data)) {
            this.ctWoNumber = null;
            this.ctStepOrder = null;
            this.ctSubStepOrder = null;
            this.ctOperationCode = null;
            return;
        }
        this.ctWoNumber = data.workOrder;
        this.ctStepOrder = data.stepOrder;
        this.ctSubStepOrder = data.stepOrderSub;
        this.ctOperationCode = data.operationCode;
    }

    focusSpecificTabOfShopDataModal(shopDataOpenedFromGroupManagement) {
        if (shopDataOpenedFromGroupManagement) {
            angular.element('#mtffresult').trigger('click');
        } else {
            angular.element('#mtffopnote').trigger('click');
        }
    }

    shopData(groupManagementInfo) {
        if (this.domain.customElementsUpdated) {
            this.showSaveCancelChangesWarningMessage();
            return;
        }
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && this.doesUserHaveSkill()) {
            runClockOn( this.userData.loginId, this.domain, this,  !this.objectIsEmpty(groupManagementInfo)).then( result => {
                $log.info("ipCreateSfeClockOnCheck", result.clockedOn);
                if (result.lessSerialValidationFailed) {
                    return;
                }
                if ( result.clockedOn ) {
                    this.getClockState();
                }
                this.initiateShopData(groupManagementInfo);
            });
        } else {
            this.initiateShopData(groupManagementInfo);
        }
    }

    initiateShopData(groupManagementInfo) {
        this.domain.shopDataOpenedFromGroupManagement = !this.objectIsEmpty(groupManagementInfo);
        angular.element("#shopDataModal").modal("show");
        this.domain.shopDataInfo = {};
        if (groupManagementInfo) {
            this.domain.shopDataInfo.stepOrder = groupManagementInfo.stepOrder;
            this.domain.shopDataInfo.stepOrderDesc = groupManagementInfo.stepOrderDesc;
            this.domain.shopDataInfo.stepOrderSub = groupManagementInfo.stepOrderSub;
            this.domain.shopDataInfo.operationCode = groupManagementInfo.operationCode;
            this.domain.shopDataInfo.groupNumber = groupManagementInfo.groupNumber;
        } else {
            this.domain.shopDataInfo.stepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            this.domain.shopDataInfo.stepOrderDesc = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderDesc;
            this.domain.shopDataInfo.stepOrderSub = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
            this.domain.shopDataInfo.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
        }
        setTimeout(() => {
            this.focusSpecificTabOfShopDataModal(this.domain.shopDataOpenedFromGroupManagement);
        }, 1);
        this.showActiveCustomElementValue = true;
        this.setFocusToBarcodeInput("barCodeInputShopDataModal");
        this.loadPartNumberRecord(groupManagementInfo);
        this.customCalcNeedToBeSaved = false;
        this.domain.currentSelectedBatchIndex = 0;
        //Load custom data capture elements
        let promise1 = this.loadCustomElements(groupManagementInfo, this.domain.customElementsAssociatedToTheGroupOp);
        let promise2 = this.loadSnTransHist(groupManagementInfo);
        let promise3 = this.getWorkOrderSerialNumbers(groupManagementInfo);
        Promise.all([ promise1, promise2, promise3 ]).then(data => {
            this.dataCaptureIndex = this.domain.snTransHistSnList.length - 1;
            if (this.domain.workOrderSerializable) {
                this.validateNcWorkFlowHoldStatus(groupManagementInfo, this.domain.workOrderSerialNumbers.map(item => item.serialnum)).then(()=> {
                    this.updateShopDataViewOnlyFlag(false);
                }).catch(()=> {
                    this.updateShopDataViewOnlyFlag(true);
                });
            } else {
                this.updateShopDataViewOnlyFlag(false);
            }
            this.getSavedElementsData(null, groupManagementInfo);
            this.loadUILayout(groupManagementInfo);
            this.loadPieceLevelDataCaptureGrid(groupManagementInfo);
            if (this.domain.workOrderSerializable) {
                this.domain.timeLapseSerializedBatchSelectGridConfig = this.getTimeLapseSerializedBatchSelectGridConfig();
            } else {
                this.domain.timeLapseNonSerializedBatchSelectGridConfig = this.getTimeLapseNonSerializedBatchSelectGridConfig();
            }
        });
        this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig(this);
        this.timeLapseInfoGridDataCollection = this.timeLapseInfoGridDataCollection || {};
        this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
        this.lowerLevelTransactionTypeList = [];
        this.lowerLevelTransactMaterialGridData = [];
        this.domain.isTimeLapseElementInStep = false;
        this.domain.timeLapseElementIndex = null;
        //Load operation notes data
        this.materialExpirViewOverrideGridData = [];
        this.materialExpirViewOverrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this);
        this.filterChange(this);
        this.activateActionItemsTab();
    }

    updateShopDataViewOnlyFlag(viewOnly = false) {
        this.recordIsViewOnly = viewOnly || this.domain.currentOperationInfo.isOperationReadOnly || this.domain.sfeViewOnly || this.domain.readonlyOpSteps
            || this.domain.readonlyGroupOpStep || !this.doesUserHaveSkill();
        this.operationAttachSettings.isViewOnly = this.recordIsViewOnly;
        this.lowerLevelAttachSettings.isViewOnly = this.recordIsViewOnly;
    }

    applyValue () {
        if (this.traceableItemSelected) {
            if (this.traceableItemSelected == 'inventoryItemNumber') {
                let params = {
                    "inventoryItemNumber": this.valueSelected
                };
                this.dataService.findInventoryItemNumberList(params).then(result => result.data).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let inventoryList = data.inventoryList ? data.inventoryList : [];
                        if (inventoryList.length > 0) {
                            let pnList = inventoryList.map(item => item.partNumber);
                            let lotCodeList = inventoryList.map(item => item.lotCode);
                            let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
                            let rows = dataGrid.getSelectedRowsData();
                            for (let row of rows) {
                                if (pnList.indexOf(row.llPartNumber) == -1) {
                                    this.messageDialogBoxService.show(this.getVariMessage('PN_ON_IIN_NOT_MATCH_SELECTED'), this.enums.MESSAGE_DIALOG_BOX.OK);
                                    return;
                                }
                            }
                            let found = false;
                            for (let row of rows) {
                                if (row.lotCode == null || lotCodeList.indexOf(row.lotCode) != -1) {
                                    found = true;
                                    break;
                                }
                            }
                            if (!found) {
                                this.messageDialogBoxService.show(this.getVariMessage('LOT_CODE_ON_IIN_NOT_MATCH_SELECTED'), this.enums.MESSAGE_DIALOG_BOX.OK);
                                return;
                            }
                            this.applyInventoryItemNumber(inventoryList[0]);
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage('CANNOT_FIND_IIN'), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }
                });
            } else {
                this.actuallyApplyValue();
            }
        }
    }

    actuallyApplyValue() {
        this.messageDialogBoxService.show(this.getVariMessage('ABOUT_TO_APPLY_TRACEABLE_ELEMENT_VALUE_TO_ALL_SELECTED'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
                let rows = dataGrid.getSelectedRowsData();
                for (let row of rows) {
                    row[this.traceableItemSelected] = this.valueSelected;
                    row.isModified = true;
                    this.traceabilityEdited = true;
                }
            }
        });
    }

    applyInventoryItemNumber(inventoryItem, fromTransact) {
        for (let row of gridGetSelectedRowsDataAll(this.tcLowerLevelGridContainer)) {
            this.handleLotCodeChange(row, fromTransact ? row.lotCode : inventoryItem.lotCode);
            row.lotCode = fromTransact ? row.lotCode : inventoryItem.lotCode;
            row.inventoryItemNumber = this.selectedInventoryItemNumber;
            row.container = inventoryItem.container;
            row.shelfLifeExpiration = inventoryItem.shelfLifeExpirationDate;
            row.shelfLifeWipExpiration = inventoryItem.shelfLifeWipExpirationDate;
            row.isModified = true;
            this.traceabilityEdited = true;
        }
    }

    applyTraceability(selectedRow) {
        // for (let row of gridGetSelectedRowsDataAll(this.tcLowerLevelGridContainer)) {
        //     // row.inventoryItemNumber = selectedRow.inventoryItemNumber;
        //     row.lotCode = selectedRow.lotNumber;
        //     // row.container = selectedRow.container;
        //     // row.shelfLifeExpirationDate = selectedRow.shelfLifeExpirationDate;
        //     // row.shelfLifeWipExpirationDate = selectedRow.shelfLifeWipExpirationDate;
        //     row.isModified = true;
        //     this.traceabilityEdited = true;
        // }
    }

    loadPieceLevelDataCaptureGrid(groupManagementInfo) {
        this.pieceLevelElementsGridCanEdit = !this.recordIsViewOnly;
        this.showPieceDataHistory = false;
        this.pieceLevelElementsConfigGenericName = 'pieceLevelDataCapture' + (!this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord.operationCode);
        this.pieceLevelGridFirstRender = true;
        this.pieceLevelElementsGridConfig = this.getPieceLevelElementsGridConfig(this);
        let dataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
        if (dataGrid) {
            dataGrid.refresh();
        }
    }

    getSavedPieceLevelData() {
        this.pieceLevelGridDataChanged = true;
        this.getSavedElementsData();
    }

    showPieceLevelDataHistory() {
        this.pieceLevelGridDataChanged = true;
        this.showPieceDataHistory = true;
        this.getPieceLevelHistoryData();
    }

    getPieceLevelElementList() {
        let elementIdList = [];
        if (this.pieceLevelDataCaptureView) {
            for (let key in this.pieceLevelDataCaptureView) {
                if (this.pieceLevelDataCaptureView[key] && this.pieceLevelDataCaptureView[key].elementId) {
                    elementIdList.push(this.pieceLevelDataCaptureView[key].elementId);
                }
            }
        }
        return elementIdList;
    }

    getPieceLevelHistoryData() {
        let elementIdList = this.getPieceLevelElementList();
        return this.getMinStepSn(null).then(minStepSn => {
            if (minStepSn) {
                return this.getSavedCustomDataForAllRevision(minStepSn, elementIdList);
            }
        });
    }

    getSavedCustomDataForAllRevision(stepSn, elementIdList) {
        if (stepSn) {
            let params = {
                "elementId":    elementIdList,
                "moduleSn":     stepSn,
                "businessUnit": this.userData.businessUnit
            };
            return this.shopFloorExecutionService.getSavedCustomDataForAllRevision(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    $log.info('customElementsData', data.customElementsData);
                    if (data.customElementsData) {
                        this.updatePieceLevelHistoryElementsData(data.customElementsData, this.domain.currentSelectedBatch);
                    }
                }
            });
        }
    }

    updatePieceLevelHistoryElementsData (dataFromDb, batchRecord) {
        this.pieceLevelElementsGridData = [];
        let batchNumber = null;
        if (!this.objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
        }
        let pieceDataForCurrentBatch = dataFromDb.filter(item => item.batchNumber == batchNumber);
        let maxRevision = Math.max.apply(Math, pieceDataForCurrentBatch.map(item => item.revision));
        let qty = this.domain.currentSelectedBatch ? this.domain.currentSelectedBatch.quantity : this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty;
        for (let revision = maxRevision; revision >= 1; revision--) {
            let savedData = pieceDataForCurrentBatch.filter(row => row.revision === revision);
            this.updatePieceLevelDataRowsBySavedData(savedData, revision);
        }
        for (let pieceCustomDataIndex = 0; pieceCustomDataIndex < this.pieceLevelDataCaptureView.length; pieceCustomDataIndex++) {
            for (let pieceGridIndex = 0; pieceGridIndex < this.pieceLevelElementsGridData.length; pieceGridIndex++) {
                if (this.pieceLevelDataCaptureView[pieceCustomDataIndex].dataCaptureLevel == 'P') {
                    this.pieceLevelElementsGridData[pieceGridIndex][this.pieceLevelDataCaptureView[pieceCustomDataIndex].elementId] = null;
                }
            }
        }
        this.elementMap = {};
        this.pieceLevelDataCaptureView.forEach((element) => {
            this.elementMap[element.elementId] = element;
        });
        for (let pieceGridIndex = 0; pieceGridIndex < this.pieceLevelElementsGridData.length; pieceGridIndex++) {
            for (let pieceDataIndex = 0; pieceDataIndex < dataFromDb.length; pieceDataIndex++) {
                if (this.pieceLevelElementsGridData[pieceGridIndex].hasOwnProperty(dataFromDb[pieceDataIndex].elementId) && this.pieceLevelElementsGridData[pieceGridIndex].serialNum == dataFromDb[pieceDataIndex].serialNum
                    && dataFromDb[pieceDataIndex].batchNumber == batchNumber  && dataFromDb[pieceDataIndex].revision == this.pieceLevelElementsGridData[pieceGridIndex].revision
                    && this.pieceLevelElementsGridData[pieceGridIndex].pieceSequence == dataFromDb[pieceDataIndex].pieceSequence) {
                    this.pieceLevelElementsGridData[pieceGridIndex].whoModified = dataFromDb[pieceDataIndex].whoModified;
                    this.pieceLevelElementsGridData[pieceGridIndex].dateModified = dataFromDb[pieceDataIndex].dateModified;
                    switch (this.elementMap[dataFromDb[pieceDataIndex].elementId].elementType) {
                        case 'input':
                        case 'dropdown': {
                            this.pieceLevelElementsGridData[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = dataFromDb[pieceDataIndex].textValue;
                            break;
                        }
                        case 'checkbox': {
                            if (dataFromDb[pieceDataIndex].textValue == 'T') {
                                this.pieceLevelElementsGridData[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = true;
                            } else {
                                this.pieceLevelElementsGridData[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = false;
                            }
                            break;
                        }
                        case 'number': {
                            this.pieceLevelElementsGridData[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = dataFromDb[pieceDataIndex].numberValue;
                            break;
                        }
                        case 'date':
                        case 'datetime': {
                            this.pieceLevelElementsGridData[pieceGridIndex][dataFromDb[pieceDataIndex].elementId] = this.frmtDateToDate(dataFromDb[pieceDataIndex].dateValue);
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                }
            }
        }
        if (dataFromDb && dataFromDb.length > 0) {
            for (let pieceDataIndex = 0; pieceDataIndex < dataFromDb.length; pieceDataIndex++) {
                for (let pieceGridIndex = 0; pieceGridIndex < this.pieceLevelElementsGridData.length; pieceGridIndex++) {
                    if (this.pieceLevelElementsGridData[pieceGridIndex].serialNum == dataFromDb[pieceDataIndex].serialNum
                        && dataFromDb[pieceDataIndex].batchNumber == batchNumber
                        && this.pieceLevelElementsGridData[pieceGridIndex].revision == dataFromDb[pieceDataIndex].revision
                        && this.pieceLevelElementsGridData[pieceGridIndex].pieceSequence == dataFromDb[pieceDataIndex].pieceSequence) { //Do this only for operation level elements
                        this.pieceLevelElementsGridData[pieceGridIndex].dataField = dataFromDb[pieceDataIndex].elementId;
                    }
                }
            }
        }
    }

    showCurrentPieceLevelData() {
        this.pieceLevelGridDataChanged = true;
        this.showPieceDataHistory = false;
        this.getSavedElementsData();
    }

    getDataSegmentSupOverrideList(element, isInstructionScreen) {
        let params = {
            'batchPk':         this.domain.currentSelectedBatch.sfeBatchRecordsPk,
            'businessUnit':    this.userData.businessUnit,
            'elementId':       element.elementId,
            'elementRevision': element.revision
        };
        this.materialExpirViewOverrideGridData = [];
        this.shopFloorExecutionService.getDataSegmentOverrideList(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    this.materialExpirViewOverrideGridData = data.dataSegmentSupOverrideList || [];
                    if (isInstructionScreen) {
                        angular.element('#dataSegmentSupOverrideModal').modal('show');
                    } else {
                        angular.element('#materialExpirViewOverrideModal').modal('show');
                    }
                }
            });
    }

    getMaterialExpirViewOverrideList(element) {
        this.materialExpirViewOverrideGridData = [];
        this.viewOverrideAttachSettings.attachmentGrp = 0;
        let params = {
            "modLinkFrom":  "SFE_MAT_ALLOC",
            "matAllocSnsn": this.elementIdSn,
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.getMaterialExpirViewOverrideList(params).then(res => {
            if (res.message) {
                this.messageDialogBoxService.show(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.materialExpirViewOverrideGridData = res.materialExpirSupOverrideList ? res.materialExpirSupOverrideList : [];
                if (this.materialExpirSupOverrides.length > 0) {
                    for (let i = 0; i < this.customElementMaterialAllocation[element.id].length; i++ ) {
                        let overrideInfo = this.materialExpirSupOverrides.find(obj => {
                            return obj.inventoryItemNumber === this.customElementMaterialAllocation[element.id][i].inventoryItemNumber;
                        });
                        this.materialExpirViewOverrideGridData.push(overrideInfo);
                    }
                }
                angular.element('#materialExpirViewOverrideModal').modal('show');
            }
        });
    }

    getMaterialExpirViewOverrideGridConfig(self) {
        if (!self) {
            self = this;
        }
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.shopFloorExecutionService.getMaterialExpirViewOverrideGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady - getMaterialExpirViewOverrideGridConfig');
            let veiwOverrideGridData = e.component.getVisibleRows().map(row => row.data);
            if (veiwOverrideGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if ( e.selectedRowsData &&  e.selectedRowsData.length > 0) {
                this.viewOverrideAttachSettings.attachmentGrp = e.selectedRowsData[0].overrideAttachmentGrp;
                this.currentSelectedViewOverrideRecord = e.selectedRowsData[0];
            } else {
                this.viewOverrideAttachSettings.attachmentGrp = 0;
            }
        };

        return gridConfig;
    }
    
    getPieceLevelElementsGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDefaultColumnsForPieceLevelDataSegments();
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            'editing.allowUpdating': 'vm.gridcanedit',
            'dataSource':            'vm.results'
        };
        gridConfig['stateStoring'] = {
            "enabled":       true,
            "savingTimeout": 5000,
            "type":          'custom',
            "customLoad":    () => {
                return this.dataService.getGridLayout( this.getUser(), this.pieceLevelElementsConfigGenericName, null );
            }
        };
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick ', e);
            if ( e.data && e.rowType == 'data') {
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
                if (this.showPieceDataHistory || !this.showActiveCustomElementValue) {
                    e.cancel = true;
                    return;
                }
                if (e.column && e.column.dataField && e.column.dataField != 'serialNum') {
                    e.cancel = false;
                }
                if (e.column.dataField == 'serialNum' || e.column.dataField == 'whoModified' || e.column.dataField == 'dateModified' ||  e.column.dataField == 'revision') {
                    e.cancel = true;
                } else if (!this.incompleteSerialNumbers.includes(e.data.serialNum)) {
                    if (this.serialNumbersGridData && this.serialNumbersGridData.length > 0) {
                        //serialize workorder
                        e.cancel = true;
                    } else if (!this.serialNumbersGridData || this.serialNumbersGridData.length == 0) {
                        let rowIndex = this.pieceLevelElementsGridData.indexOf(e.data);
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
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady - getPieceLevelElementsGridConfig' );
            if (this.pieceLevelGridFirstRender && this.pieceLevelDataCaptureView && this.pieceLevelDataCaptureView.length > 0) {
                this.pieceLevelGridFirstRender = false;

                //delete dynamic columns from previous setup
                let defaultColumnDataFields = this.getDefaultColumnsForPieceLevelDataSegments().map(column => column.dataField);
                let dynamicColumnsFromPreviousSetup = e.component.getVisibleColumns().filter(column => !defaultColumnDataFields.includes(column.dataField));
                dynamicColumnsFromPreviousSetup.forEach(column => {
                    e.component.deleteColumn(column.dataField);
                });

                //add dynamic column from current piece capture view
                let customDataCaptureView = this.pieceLevelDataCaptureView;
                for ( let i = 0; i < customDataCaptureView.length; i++ ) {
                    if (customDataCaptureView[i].dataCaptureLevel == 'P') {
                        let column = {
                            "alignment":          'center',
                            "dataField":          (customDataCaptureView[i].elementId).toString(),
                            "caption":            customDataCaptureView[i].label,
                            "dataType":           this.getColumnDataTypeByElement(customDataCaptureView[i].elementType),
                            "dropDownListItems":  customDataCaptureView[i].elementType == 'dropdown' ? customDataCaptureView[i].dropdownselection : null,
                            "displaySelectBox":   customDataCaptureView[i].elementType == 'dropdown' ? true : false,
                            "headerCellTemplate": (columnHeader) => {
                                if (!customDataCaptureView[i].isRequired) {
                                    columnHeader.append(customDataCaptureView[i].label);
                                } else {
                                    columnHeader.append(`${customDataCaptureView[i].label}<span class="red-color">*</div>`);
                                }
                            },
                            "calculateCellValue": function ( data ) {
                                let cellField = (customDataCaptureView[i].elementId).toString();
                                if (self.getColumnDataTypeByElement(customDataCaptureView[i].elementType) == "boolean") {
                                    return  data[cellField]  ===  true;
                                }
                                return  data[cellField];
                            }
                        };
                        e.component.addColumn(column);
                    }
                }
            }
            let pieceLevelElementsGridData = e.component.getVisibleRows().map(row => row.data);
            if (pieceLevelElementsGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 || this.pieceLevelGridDataChanged) {
                    this.pieceLevelGridDataChanged = false;
                    e.component.selectRowsByIndexes(0);
                    this.currentSelectedPieceRecord = pieceLevelElementsGridData[0];
                    if (this.currentSelectedPieceRecord  && this.currentSelectedPieceRecord.pieceSequence != null) {
                        this.disableDeletePieceRow = false;
                    } else {
                        this.disableDeletePieceRow = true;
                    }
                } else {
                    e.component.selectRows(this.currentSelectedPieceRecord, false);
                }
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig['customizeColumns'] = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.displaySelectBox == true) {
                    let dropDownListItems = col.dropDownListItems;
                    col.lookup = {
                        "dataSource": function () {
                            var dropDownOptions = {
                                "store": dropDownListItems
                            };
                            return dropDownOptions;
                        },
                    };
                }
            });
        };
        gridConfig['onRowUpdated'] = (e) => {
            this.customeElementDataUpdated();
        };
        return gridConfig;
    }

    addNewPieceData() {
        let maxSequenceList = [];
        if (this.maxSequence == null) {
            for (let i = 0 ; i < this.customElementsDataFromDb.length; i++ ) {
                if (this.customElementsDataFromDb[i].serialNum == this.currentSelectedPieceRecord.serialNum && this.customElementsDataFromDb[i].pieceSequence != null) {
                    maxSequenceList.push(this.customElementsDataFromDb[i].pieceSequence);
                }
            }
            if (maxSequenceList.length > 0) {
                this.maxSequence = Math.max(...maxSequenceList);
            }
        }
        this.maxSequence = (this.maxSequence != null) ? this.maxSequence + 1 : 1;
        // Server will generate new pieceSequence, This pieceSequence is only for refrence
        const newPieceDataRow = {
            "serialNum":         this.currentSelectedPieceRecord.serialNum,
            "pieceSequence":     this.maxSequence,
            "isNewPieceDataRow": true,
        };
        let dataGrid = getGridInstance( this.pieceLevelDataCaptureGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        let rowIndex = this.pieceLevelElementsGridData.indexOf(this.currentSelectedPieceRecord);
        this.pieceLevelElementsGridData.splice(rowIndex + 1, 0, newPieceDataRow);
        this.refreshMapSource();
        this.currentSelectedPieceRecord = newPieceDataRow;
        this.changeSelectedRow();
        this.isCustomElementEdited = true;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
        dataGrid.selectRows(this.currentSelectedPieceRecord, false);
        if (this.currentSelectedPieceRecord && this.currentSelectedPieceRecord.pieceSequence != null) {
            this.disableDeletePieceRow = false;
        } else {
            this.disableDeletePieceRow = true;
        }
    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.pieceLevelElementsGridData.slice(),
            "paginate": false
        });
    }

    openDeletePieceDataModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateCurrentSelectEdPieceLevelData();
                }
            });
    }

    deactivateCurrentSelectEdPieceLevelData() {
        let selectedPieceDataToDeactivate = [];
        selectedPieceDataToDeactivate.push( this.currentSelectedPieceRecord);
        this.deactivatePieceLevelData(selectedPieceDataToDeactivate);
    }

    deactivatePieceLevelData(selectedPieceDataToDeactivated) {
        let elementIdList = [];
        if (this.pieceLevelDataCaptureView) {
            for (let key in this.pieceLevelDataCaptureView) {
                if (this.pieceLevelDataCaptureView[key] && this.pieceLevelDataCaptureView[key].elementId) {
                    elementIdList.push(this.pieceLevelDataCaptureView[key].elementId);
                }
            }
        }
        if (elementIdList != null) {
            let params = {
                "customElementsData": selectedPieceDataToDeactivated,
                "batchNumber":        this.domain.currentSelectedBatch.batchNumber,
                "moduleSn":           this.domain.currentSelectedBatch.snsn,
                "moduleFk":           this.domain.currentOperationInfo.operation.goperationPk,
                "moduleRev":          this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                "elementId":          elementIdList,
                "businessUnit":       this.userData.businessUnit,
                "screenName":         "shopData"
            };

            this.shopFloorExecutionService.deletePieceData(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    if ( this.pieceLevelDataToDelete &&  this.pieceLevelDataToDelete.length > 0) {
                        this.pieceLevelDataToDelete = []; //serial number is scrapped.
                        return;
                    }
                    let dataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
                    let rowIndex = this.pieceLevelElementsGridData.indexOf(this.currentSelectedPieceRecord);
                    this.pieceLevelElementsGridData.splice(rowIndex, 1);
                    this.refreshMapSource();
                    this.currentSelectedPieceRecord = (this.pieceLevelElementsGridData.length > 0 ? this.pieceLevelElementsGridData[0] : null);
                    this.changeSelectedRow();
                }
            });
        }
    }

    getDefaultColumnsForPieceLevelDataSegments() {
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'serialNum',
                "allowReordering": false,
                "caption":         this.vari[0].PIECE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   this.vari[0].REVISED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   this.vari[0].DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   this.vari[0].REVISION,
                "dataType":  'number'
            }
        ];
        return columns;
    }

    getColumnDataTypeByElement(elementType) {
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

    loadSnTransHist(groupManagementInfo) {
        this.domain.snTransHistSnList = [];
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let currentOp = this.domain.currentOperationInfo;
            let params = {
                "workOrder":    !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit,
                "operation":    !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : currentOp.woOperationStepRecord.operationCode,
                "stepOrder":    !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder : currentOp.woOperationStepRecord.stepOrder,
                "subStepOrder": !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.setpOrderSub : currentOp.woOperationStepRecord.stepOrderSub,
                "controlMfg":   !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opControlManufacturing : currentOp.operation.opControlManufacturing
            };
            return this.dataService.getSnTransHistForWoStep(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#warningModalParent").modal("show");
                } else {
                    if (data.data.snTransHist && data.data.snTransHist.length > 0) {
                        this.domain.snTransHistSnList = data.data.snTransHist.map((record) => {
                            return record.snsn;
                        });
                    }
                    this.domain.snTransHistSnList.push(0);
                }
            });
        }
    }

    prevRecordDataCapture(groupManagementInfo, isFromSfeInstruction) {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0) {
            this.domain.currentSelectedBatchIndex -= 1;
            this.setRecordDataCapture(groupManagementInfo, isFromSfeInstruction);
        }
    }

    nextRecordDataCapture(groupManagementInfo, isFromSfeInstruction) {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1)) {
            this.domain.currentSelectedBatchIndex += 1;
            this.setRecordDataCapture(groupManagementInfo, isFromSfeInstruction);
        }
    }

    firstRecordDataCapture(groupManagementInfo, isFromSfeInstruction) {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0 && !this.domain.isNewBatch) {
            this.domain.currentSelectedBatchIndex = 0;
            this.setRecordDataCapture(groupManagementInfo, isFromSfeInstruction);
        }
    }

    lastRecordDataCapture(groupManagementInfo, isFromSfeInstruction) {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1) && !this.domain.isNewBatch) {
            this.domain.currentSelectedBatchIndex = this.domain.batchList.length - 1;
            this.setRecordDataCapture(groupManagementInfo, isFromSfeInstruction);
        }
    }

    setRecordDataCapture(groupManagementInfo, isFromSfeInstruction) {
        saveAttachmentBars(this.getCustomElementAttachmentSettings()).then(() => {
            this.timeout(() => {
                this.domain.currentSelectedBatch = lodash.cloneDeep(this.domain.batchList[this.domain.currentSelectedBatchIndex]);
                this.checkBatchRecordLockStatus(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.isLocked && this.domain.batchLockedByOther) {
                            this.messageDialogBoxService.show(this.domain.batchRecordLockStatusMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (this.notificationService) {
                            this.notificationService.subscribe(this.createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch.sfeBatchRecordsPk, this.userData.businessUnit), this);
                        }
                    }

                    let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);

                    this.recordIsViewOnly = ((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep) && !groupManagementInfo)
                    || this.domain.currentSelectedBatch.status == 'C' || sfeViewOnly || this.domain.batchLockedByOther || !this.doesUserHaveSkill();

                    let promise1;
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        promise1 = this.loadCustomElements(groupManagementInfo, this.domain.customElementDtoList[this.domain.groupManagementWoTabListingSelectedIdx]);
                    } else if (!isFromSfeInstruction) {
                        promise1 = this.loadCustomElements();
                    }

                    this.setCurrentBatchSerialNumbers();
                    this.pieceLevelElementsGridCanEdit = !this.recordIsViewOnly;
                    if (isFromSfeInstruction) {
                        this.scope.$broadcast('BATCH_NUMBER_UPDATE');
                    } else {
                        Promise.all([ promise1 ]).then(data1 => {
                            this.showPieceDataHistory = false;
                            this.updateView(this.customElementsDataFromDb, null, this.domain.currentSelectedBatch, false, groupManagementInfo);
                            if (this.customElementsDataFromDb) {
                                this.updatePieceLevelElementsData(this.customElementsDataFromDb, this.domain.currentSelectedBatch);
                            }
                            this.loadUILayout(groupManagementInfo);
                            this.scope.$broadcast('BATCH_NUMBER_UPDATE');
                        });
                    }
                });
            }, 0);
        });
    }

    allowPrevDataCapture () {
        return (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0 && !this.domain.isNewBatch);
    }

    allowNextDataCapture () {
        return (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1) && !this.domain.isNewBatch);
    }

    fullScreenModal() {
        if (angular.element('#pageContent').hasClass("no-margin")) {
            angular.element("#stickySidebar").show();
            angular.element("#shopFloorUiTop").show();
            angular.element('#pageContent').removeClass("no-margin");
            if (!this.currentStateName.includes("app.shopfloorexecution.sfelist") && !this.currentStateName.includes("app.shopfloorexecution.sfeoperations")) {
                showFirstPane("ShopFloorSplitter");
                setTimeout(function () {
                    importingSplitterPosition("ShopFloorSplitter");
                }, 300);
            }
        } else {
            angular.element("#stickySidebar").hide();
            angular.element("#shopFloorUiTop").hide();
            angular.element('#pageContent').addClass("no-margin");
            hideFirstPane("ShopFloorSplitter");
        }
    }

    getShopDataCollectionGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }

    addTool() { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            if (!this.priorStepOrdersIncomplete()) {
                this.validateAndSaveToolNumberEntry();
            }
        }
    }

    validateAndSaveToolNumberEntry() {
        //Check for duplicate entry for this operation.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData, this.snSetup.gageValidate).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                let str = this.getVariMessage(validation.message);
                this.warningMessage = str.replace("%1%", this.vari[0].TOOL_NUMBER + " " + this.toolNumEntry.toolNum);
                if (validation.askToContinue) {
                    this.modalYesEvent = this.saveToolNumEntered;
                    angular.element('#warningMessYesNo').modal('show');
                } else {
                    angular.element('#sfeWarningMess').modal('show');
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered(this.toolNumEntry, this.shopToolsGridData);
            }
        });
    }

    validateToolNumber(toolNum, toolUsage, gageValidate) {
        var deferred = this.$q.defer();
        let validation = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum);
        });

        if (dupExits) {
            validation.validated = false;
            validation.message = "The Asset Number " + toolNum + ", has already been entered.";
            validation.askToContinue = false;
            validation.toolNumDesc = "";
            deferred.resolve(validation);
        } else {
            this.doToolValidation(toolNum, gageValidate).then(result => {
                deferred.resolve(result);
            });
        }
        return deferred.promise;
    }

    doToolValidation(toolNum, gageValidate) {
        //call server to validate tool and skill.
        return this.dataService.validateToolNumber(toolNum, gageValidate).then(result => {
            return { "validated": result.data.validated, "message": result.data.message, "askToContinue": result.data.askToContinue, "toolNumDesc": result.data.toolNumDesc };
        });
    }

    saveToolNumEntered(toolNumEntry, shopToolsGridData) {
        if (!this.validateLessSerialNumerOnWorkOrder()) {
            return;
        }
        //add tool to grid.
        let newTool = {
            "moduleSn":        0,
            "module":          "SN",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        0,
            "businessUnit":    this.userData.businessUnit,
            "partNumber":      this.domain.selectedWorkOrderData.partNumber,
            "workOrder":       this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operation":       this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":       this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":    this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "gtMasterUsagePk": 0
        };
        $log.info('New Tool entered. ', newTool);
        //Save to database
        return this.saveTool(newTool).then(result => {
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (result.sfeToolUsageDTO) {
                shopToolsGridData.push(result.sfeToolUsageDTO);
                this.reqToolSatisfied();
            }
        }).then(() => {
            //angular.element('#shopToolsGridContainer').dxDataGrid('instance').refresh();
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
            this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
            this.toolNumEntry.toolNumDesc = "";
            this.startOperationIfNotStarted();
        });
    }

    saveTool(sfeToolUsageRec) {
        return this.dataService.sfeSaveTool(sfeToolUsageRec).then(result => result.data);
    }

    deleteTool() {
        self = this;
        let dataGrid = getGridInstance(self.shopToolsGridContainer);
        let rows = dataGrid.getSelectedRowKeys();
        let toolRow = rows[0];
        if (toolRow) {
            this.deleteToolData(toolRow.toolNum, this.shopToolsGridData);
        }
    }

    deleteToolData(toolNum, shopToolsGridData) {
        if (!this.validateLessSerialNumerOnWorkOrder()) {
            return;
        }
        let index = -1;
        for (let i = 0; (i < shopToolsGridData.length) && (index == -1); i++) {
            if (shopToolsGridData[i].toolNum === toolNum) {
                index = i;
            }
        }

        if (index > -1) {
            let params = {
                "toolNum":      shopToolsGridData[index].toolNum,
                "operation":    this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":    this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub": this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.sfeDeleteTool(params).then(result => {
                this.startOperationIfNotStarted();
            }); //Delete from database.
            shopToolsGridData.splice(index, 1); //Delete tool from tool storage array.
            this.reqToolSatisfied();
        }
    }

    clickHideWarning() {
        $log.info('clickHideWarning');
        angular.element('#sfeWarningMess').modal('hide');
        this.doFocus();
    }

    clickHideDomainWarning() {
        $log.info('clickHideWarning');
        angular.element('#sfeWarningMsgWithDomainMessage').modal('hide');
    }

    clickHideWarningYesNo() {
        angular.element('#warningMessYesNo').modal('hide');
        this.toolNumEntry.toolNum = "";
        this.toolNumEntry.toolNumDesc = "";
        this.doFocus();
    }
    modalContinue() {
        angular.element('#warningMessYesNo').modal('hide');
        this.modalYesEvent(this.toolNumEntry, this.shopToolsGridData);
        this.modalYesEvent = null;
        this.doFocus();
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    noRoutingModal(thisScope) {
        thisScope.warningMessage = this.vari[0].NO_ROUTING_EXISTS_FOR_WORK_ORDER;
        angular.element('#warningModalParent').modal('show');
    }

    sideBar() {
        $log.info("sideBar");
        if (document.getElementById("operationQuickView").style.width == "0px") {
            this.showSideBar();
        } else {
            this.hideSideBar();
        }
    }

    showSideBar() {
        $('body').addClass("page-sidebar-closed");
        $('#sideBarMenu').addClass("page-sidebar-menu-closed");
        document.getElementById("operationQuickView").style.width = "";
        //document.getElementById( "shopFloorUi" ).style.marginLeft = "250px";
        showFirstPane('ShopFloorSplitter');
        let dataGrid = getGridInstance(this.domain.sfeOperationQuickGridContainer);
        if (dataGrid && this.domain.currentOperationInfo.woOperationStepRecord) {
            let self = this;
            setTimeout(function () {
                dataGrid.getScrollable().scrollTo(0);
                dataGrid.selectRows(self.domain.currentOperationInfo.woOperationStepRecord.stepSn, false);
                dataGrid.refresh();
            }, 1000);
        }
        saveSplitterPosition('ShopFloorSplitter');
    }

    hideSideBar() {
        hideFirstPane('ShopFloorSplitter');
        document.getElementById("operationQuickView").style.width = "0px";
        document.getElementById("shopFloorUi").style.marginLeft = "0px";
        saveSplitterPosition('ShopFloorSplitter');
    }

    OperationQuickGetGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getOperationQuickGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        // gridConfig['editing'] = {
        //     mode: 'row'
        // }
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        //gridConfig.paging = {
        //  "pageSize": 10
        //};
        gridConfig.height = function() {
            return window.innerHeight / 1.35;
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';

        // gridConfig.scrolling = {
        //     "mode":           'standard',
        //     "preloadEnabled": true
        // };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.keyExpr = 'stepSn';
        // gridConfig['onSelectionChanged'] = (e) => {
        //     $log.info('onSelectionChanged', e);
        // }

        gridConfig.onSelectionChanged = false;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady - OperationQuickGetGridConfig', e);
            if (self.domain.originalOperationGridData.length > 0) {
                superOnContentReady(e);
                let dataGrid = e.component;
                let selectedRow;
                if (self.domain.currentOperationInfo && self.domain.currentOperationInfo.woOperationStepRecord) {
                    if (!this.domain.opQuickGridDoNotSelectRow) {
                        selectedRow = self.domain.currentOperationInfo.woOperationStepRecord;
                        //var keys = e.component.getSelectedRowKeys();
                        dataGrid.selectRows(self.domain.currentOperationInfo.woOperationStepRecord.stepSn, false);
                        //e.component.selectRowsByIndexes(rowIndex);
                        //dataGrid.selectRows(selectedRow, false);
                    } else {
                        this.domain.opQuickGridDoNotSelectRow = false;
                    }
                } else {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentOperationInfo.woOperationStepRecord = lodash.cloneDeep(e.component.getSelectedRowsData(0)[0]);
                }

                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                self.domain.opMapSource.filter(filter ? filter : null);
                self.domain.opMapSource.sort(sortOptions ? sortOptions : null);

                self.domain.opGridResults = self.domain.opMapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.domain.opMapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.opGridResults = items;
                            $log.info("opGridResults: " + self.domain.opGridResults.length);
                            self.domain.opResIndex = self.domain.opGridResults.indexOf(selectedRow);
                            $log.info("domain.opResIndex: " + self.domain.opResIndex);
                        });
                }
                self.domain.opResIndex = self.domain.opGridResults.indexOf(selectedRow);
                $log.info("domain.opResIndex: " + self.domain.opResIndex);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.disableOpStepHeaderButtons(self.domain.originalOperationGridData, e.selectedRowsData);
            if (!this.domain.customElementsUpdated) {
                this.createDefferForSingleQuantity().then((customDataCaptureInstView) =>  {
                    this.triggerAutomaticBatchCreationForSingleQtyWO(customDataCaptureInstView, true);
                });
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.domain.customElementsUpdated) {
                    e.cancel = true;
                    e.component.selectRowsByIndexes(this.domain.opResIndex);
                    this.showSaveCancelChangesWarningMessage();
                } else if (e.rowType == 'data') {
                    $log.info('onRowClick', e);
                    let selectedRow = e.data;
                    this.domain.opResIndex = this.domain.opGridResults.indexOf(selectedRow);
                    this.setCurrentOperation(selectedRow, this);
                    this.changeSelectedOpRow(selectedRow);
                }
            }
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == "data") {
                if (self.domain.stepsToColor) {
                    let index = self.domain.stepsToColor.findIndex(row => (row.stepOrder === e.data.stepOrder && row.stepOrderSub === e.data.stepOrderSub));
                    if (index > -1) {
                        e.rowElement.addClass('tip-light-red-background');
                    }
                }
                if (self.domain.selectedWorkOrderData && self.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED'
                && self.domain.selectedWorkOrderData.holdStepOrder == e.data.stepOrder && self.domain.selectedWorkOrderData.holdStepOrderSub == e.data.stepOrderSub) {
                    e.rowElement.addClass('tip-yellow-background');
                }
                if (self.domain.stepsToColorGroups) {
                    let index = self.domain.stepsToColorGroups.findIndex(row => (row.stepOrder === e.data.stepOrder && row.stepOrderSub === e.data.stepOrderSub));
                    if (index > -1) {
                        e.rowElement.addClass('tip-red-background');
                    }
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (this.domain.preventOpStepSelectionChangeDueToLinkedNCInProgress) {
                e.event.stopImmediatePropagation();
                let message = this.getVariMessage("PLEASE_COMPLETE_THE_NONCONFORMANCE_PROCESS_BY_HITTING_DONE_BUTTON");
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        };

        //gridConfig['selection'] = false;
        // gridConfig['onRowClick'] = (e) => {
        //     $log.info('onRowClick', e);
        // }
        // gridConfig['onRowRemoving'] = (e) => {
        //     $log.info('onRowRemoving', e);
        // }
        // gridConfig['onInitNewRow'] = (e) => {
        //     $log.info('onInitNewRow', e);
        // }
        gridConfig.stateStoring = initGridStateStoring(self.Scope, self.domain.sfeOperationQuickGridContainer, self.domain.sfeOperationQuickListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.domain.sfeOperationQuickGridContainer, self.domain.sfeOperationQuickListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    createDefferForSingleQuantity() {
        this.domain.customInstViewNBatchInfoDeferredForSingleQtyWo = this.$q.defer();
        return this.domain.customInstViewNBatchInfoDeferredForSingleQtyWo.promise;
    }

    getOperationQuickGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang.OPERATION_STATUS,
                "cellTemplate": function (container, options) {
                    if (options.data.ncFlagCount > 0) {
                        container.addClass('tip-red-background');
                    } else if (options.data.ncClosedFlagCount > 0) {
                        container.addClass('tip-purple-background');
                    } else if (options.data.operationStatus == "W") {
                        if (options.data.launchExternalType == "P") {
                            container.addClass('tip-light-gray-background');
                        } else {
                            container.addClass('tip-light-blue-background');
                        }
                    } else if (options.data.operationStatus == "C") {
                        container.addClass('tip-green-background');
                    } else if (options.data.operationStatus == "S" && (options.data.openFailchainNcCount > 0)) {
                        container.addClass('tip-orange-background');
                    } else if (options.data.operationStatus == "S") {
                        container.addClass('tip-yellow-background');
                    }
                    //container[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
                    if (options.data.operationStatus  && options.data.operationStatus == "W") {
                        if (options.data.launchExternalType == "P") {
                            container[0].innerText = lang.PARENT_OPERATION;
                        } else {
                            container[0].innerText = lang.WAITING;
                        }
                    } else if (options.data.operationStatus  && options.data.operationStatus == "S") {
                        container[0].innerText = lang.STARTED;
                    } else if (options.data.operationStatus  && options.data.operationStatus == "C") {
                        container[0].innerText = lang.COMPLETED;
                    } else if (options.data.operationStatus  && options.data.operationStatus == "A") {
                        container[0].innerText = lang.ALTERNATE;
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE,
                "visible":   false
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'altOperation',
            //     "caption":   lang.OPERATION_METHOD,
            //     "visible":   false
            // },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang.MFG_COMPLETION_QTY,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.ACCEPTED_QTY,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.SCRAPPED_QTY,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang.NCR_QTY,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang.TOTAL_QTY,
                "visible":   false
            },
            {
                "alignment":          'center',
                "dataField":          'reqToolUsage',
                "caption":            lang.REQUIRE_TOOL_NUMBER_ENTRY,
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reqToolUsage == 'T' || data.reqToolUsage == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'minToolsRequired',
                "caption":   lang.MINIMUM_NUMBER_OF_TOOL_REQUIRED,
                "visible":   false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "visible":            false,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "visible":   false,
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "visible":   false,
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "visible":   false,
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "visible":   false,
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "visible":   false,
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "visible":   false,
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment":          'center',
                "dataField":          'preventIfPriorIncomplete',
                "caption":            lang.PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE,
                "allowEditing":       false,
                "dataType":           'boolean',
                "width":              190,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventIfPriorIncomplete == 'T' || data.preventIfPriorIncomplete == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'alternateGrp',
                "caption":   lang.ALTERNATE_GROUP
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR_ASSIGNED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalRunHours',
                "caption":      lang.TOTAL_RUN_HOURS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'mfgPercentageCmplt',
                "caption":      lang.MFG_PERCENTAGE_COMPLETE,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    reqToolSatisfiedValid(toolUsageData, critRequiredToolsData, operationCodeList) {
        this.normalizeAllReqAssetValid(critRequiredToolsData);
        if (operationCodeList.length > 0 && toolUsageData.length > 0 && critRequiredToolsData.length > 0) {
            operationCodeList.forEach(item => {
                let filteredToolUsageData = toolUsageData.filter(item2 => {
                    return ( item.operationCode === item2.operation )
                    && ( item.partNumber === item2.partNumber )
                    && ( item.stepOrder === item2.stepOrder )
                    && ( item.stepOrderSub === item2.stepOrderSub );
                });
                let filteredCritRequiredToolsData = critRequiredToolsData.filter(item2 => {
                    return (item.operationCode === item2.operationCode) && (item.opcodeRevision === item2.revision) && (item.businessUnit === item2.businessUnit);
                });
                this.compareToolNumAndAssetNumValid(filteredToolUsageData, filteredCritRequiredToolsData);
            });
        }
    }

    cancelDataSegmentOverride() {
        cancelAttachmentBars([ this.dataSegmentResultsAttachSettings ]).then(() => {
            this.timeout(() => {
                angular.element("#supervisorOverrideForDataSegment").modal("hide");
                this.resetSupervisorModalValues();
                this.resolveSingleStepCompletionPromise(false);
            }, 0);
        });
    }

    performDataSegmentOverride() {
        if (this.overrideComments) {
            saveAttachmentBars([ this.dataSegmentResultsAttachSettings ]).then(() => {
                let customElement = this.elementToOverride.customElement;
                let batchRecord = this.elementToOverride.batchRecord;
                let params = {
                    "batchPk":               batchRecord.sfeBatchRecordsPk,
                    "overrideAttachmentGrp": this.dataSegmentResultsAttachSettings.attachmentGrp,
                    "whoApproved":           this.supervisorLoginId,
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              this.overrideComments,
                    "elementId":             customElement.elementId,
                    "elementRevision":       customElement.revision
                };

                this.shopFloorExecutionService.overrideDataSegment(params)
                    .then(data => {
                        if (data.message) {
                            this.warningMessage = data.message;
                            angular.element('#sfeWarningMess').modal('show');
                        }  else {
                            angular.element("#supervisorOverrideForDataSegment").modal("hide");
                            this.resetSupervisorModalValues();
                            this.showNextDataSegmentWarning();
                        }
                    });
            });
        } else {
            this.drawRedBorder = true;
        }
    }

    resetSupervisorModalValues() {
        this.supervisorLoginId = null;
        this.supervisorPassword = null;
        this.overrideComments = null;
        this.dataSegmentResultsAttachSettings.attachmentGrp = null;
        this.skillLevelResultsAttachSettings.attachmentGrp = null;
        this.supervisorAuthenticateSuccess = false;
        this.dataSegmentResultsAttachSettings.isViewOnly = true;
        this.skillLevelResultsAttachSettings.isViewOnly = true;
        this.drawRedBorder = false;
    }

    // Serialized completion
    manageAssignedUnassignedSerials(arrayFrom, arrayTo, selectedOpts) {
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

    validateSnCompletionRight(selectedOpts) {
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
            this.warningMessage = warningLines.join('\n');
            angular.element('#sfeWarningMess').modal('show');
            return false;
        } else {
            return true;
        }
    }

    doesSerialHaveScrapStatus(serial) {
        return  lodash.get(this, 'domain.scrapStatusBySerial', {})[serial];
    }

    snCompletionRight() {
        var selectedOpts = $('#unassignedSerial option:selected');
        if (this.enableCustomDataCapture || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk == this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.domain.batchLockedByOther) {
                    this.domain.isBatchRecordEdited = true;
                }
            });
        }
        let serialNumbers = [];
        for (let i = 0; i < selectedOpts.length; i++) {
            serialNumbers.push(selectedOpts[i].value);
        }
        if (this.validateSnCompletionRight(serialNumbers)) {
            this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
        }
    }

    snCompletionRightAll() {
        var selectedOpts = $('#unassignedSerial option:enabled');
        if (this.enableCustomDataCapture || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk == this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.domain.batchLockedByOther) {
                    this.domain.isBatchRecordEdited = true;
                }
            });
        }
        let serialNumbers = [];
        for (let i = 0; i < selectedOpts.length; i++) {
            serialNumbers.push(selectedOpts[i].value);
        }
        if (this.validateSnCompletionRight(serialNumbers)) {
            this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
        }
    }

    snCompletionRightAllBeforeLoadingModal() {
        // similar method as above, but instead of JQuery using logic since ui is not loaded yet
        let serialNumbers = lodash.get(this, 'domain.serialNumbers', [])
            .filter(serial => !this.doesSerialHaveScrapStatus(serial));
        let selectedOpts = serialNumbers.map(row => ({ "value": row })); // mocking
        if (this.validateSnCompletionRight(serialNumbers)) {
            this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
            if (this.enableCustomDataCapture || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
                this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                    if (this.domain.lockedBatchPk == this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.domain.batchLockedByOther) {
                        this.domain.isBatchRecordEdited = true;
                    }
                });
            }
        }
    }

    snCompletionLeft() {
        var selectedOpts = $('#assignedSerial option:selected');
        if (this.enableCustomDataCapture || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk == this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.domain.batchLockedByOther) {
                    this.domain.isBatchRecordEdited = true;
                }
            });
        }
        this.manageAssignedUnassignedSerials(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts);
    }

    snCompletionLeftAll() {
        var selectedOpts = $('#assignedSerial option');
        if (this.enableCustomDataCapture || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk == this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.domain.batchLockedByOther) {
                    this.domain.isBatchRecordEdited = true;
                }
            });
        }
        this.manageAssignedUnassignedSerials(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts);
    }

    storeTempSNsForPartialCompleteModal() {
        this.domain.tempSerialNumbers = lodash.cloneDeep(this.domain.serialNumbers);
        this.domain.tempAssignedSerialNumbers = lodash.cloneDeep(this.domain.assignedSerialNumbers);
    }

    callAllocateSerialNumbers() {
        if (this.domain.isFromPartialComplete) {
            this.domain.isSerializedPartialComplete = true;
            let selectedOpts = $('#assignedSerial option');
            this.domain.selectedOps = [];
            if (selectedOpts && selectedOpts.length > 0) {
                for (let i = 0; i < selectedOpts.length; i++) {
                    this.domain.selectedOps.push(selectedOpts[i].value);
                }
            }
            this.storeTempSNsForPartialCompleteModal();
            this.allocateSerialNumbers();
        } else {
            this.allocateSerialNumbers();
        }
    }

    allocateSerialNumbers() {
        this.domain.isAllocateSerialModalOpenFromAddButton = false;
        this.serialNumClickOk = this.domain.serialNumbersClickOK;
        if (this.domain.selectedGroupManagementWoTabListingRow) {
            this.serialNumClickOk(this.domain.selectedGroupManagementWoTabListingRow);
        } else {
            this.serialNumClickOk();
        }
    }

    allocateSerialNumbersCompletions() {
        var selectedOpts = $('#assignedSerial option');
        let serialNumberList = [];
        if (selectedOpts && selectedOpts.length > 0) {
            for (let i = 0; i < selectedOpts.length; i++) {
                serialNumberList.push(selectedOpts[i].value);
            }
        }
        if (serialNumberList.length > 0) {
            this.completionQty = serialNumberList.length;
            this.completionSerialNumbersValidation(serialNumberList);
        }
    }

    notWitnessedWarnContinue() {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.updateCompletionQuantities(this.domain.tempCompleteWitnessSerials, false, this.domain.completeGroupRow);
        }
        this.updateCompletionQuantities(this.domain.tempCompleteWitnessSerials);
    }

    notWitnesWarnNotContinue() {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.checkForGroupCompletionDeferResolve(groupManagementInfo, "failed");
        }
        this.resolveSingleStepCompletionPromise(false);
    }

    inputSerial() {
        var found = false;
        var selectedOpts = $('#assignedSerial option');
        for (var i = 0; i < selectedOpts.length; i++) {
            if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                found = true;
                if (this.validateSnCompletionRight([ selectedOpts[i].value ])) {
                    this.manageAssignedUnassignedSerialsInput(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts[i]);
                    $('#inputAssignedSerial').val("");
                }
            }
        }
        if (found == false) {
            selectedOpts = $('#unassignedSerial option');
            // console.log($('#inputAssignedSerial').val());
            for (i = 0; i < selectedOpts.length; i++) {
                if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                    found = true;
                    if (this.validateSnCompletionRight([ selectedOpts[i].value ])) {
                        this.manageAssignedUnassignedSerialsInput(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts[i]);
                        $('#inputAssignedSerial').val("");
                    }
                }
            }
        }
    }

    manageAssignedUnassignedSerialsInput(arrayFrom, arrayTo, selectedOpts) {
        if (selectedOpts) {
            let elementIndex = arrayFrom.indexOf(selectedOpts.value);
            if (elementIndex > -1) {
                arrayTo.push(arrayFrom[elementIndex]);
                arrayFrom.splice(elementIndex, 1);
            }
        }
    }

    checkUpdatePctCompleteChng() {
        let self = this;
        if (this.openQty > 0 && this.updatePctCmplt == 100) {
            let warnMessage = this.getVariMessage("YOU_HAVE_SET_PCT_COMPLETE_TO_100_DO_YOU_WISH_TO_COMPLETE_REMAINING_OPEN_QTY");
            this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (self.domain.workOrderSerializable) {
                        let serialNumbers = lodash.get(self, 'domain.serialNumbers', []);
                        if (!serialNumbers || !serialNumbers.length) {
                            serialNumbers = lodash.get(self, 'domain.notCompletedSerials', []);
                        }
                        serialNumbers =  serialNumbers.filter(serial => !self.doesSerialHaveScrapStatus(serial));
                        self.selectSerialModalClickOk(null, serialNumbers);
                        self.hideCompletePartialModal();
                    } else {
                        self.completionQty = self.openQty;
                    }
                } else {
                    self.updatePctCmplt = null;
                }
            });
        }
    }

    clickYes() {
        this.warningModalClickYes();
    }

    serialValidateYesClick() {
        //Proceed
        angular.element("#serialValidationYesNoModal").modal("hide");
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.checkForDispositions(this.domain.serialsForExtendCheck, this.domain.completeGroupRow);
        } else {
            this.checkForDispositions(this.domain.serialsForExtendCheck);
        }
    }

    serialValidateNoClick() {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.checkForGroupCompletionDeferResolve(this.domain.completeGroupRow, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED);
        }
        this.resolveSingleStepCompletionPromise(false);
    }

    notWitnessedQuantityWarnModalClickCancel() {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.checkForGroupCompletionDeferResolve(this.domain.completeGroupRow, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED);
        }
        this.resolveSingleStepCompletionPromise(false);
    }

    notWitnessedQuantityWarnModalClickOk() {
        if (this.domain.fromGroupManagement && this.domain.completeGroupRow) {
            this.updateCompletionQuantities(null, false, this.domain.completeGroupRow);
        } else {
            this.updateCompletionQuantities();
        }
    }

    // Work Order Navigation
    allowPrev() {
        return (this.domain.current.recordIndex > 0);
    }

    allowNext() {
        return (this.domain.current.gridResults && this.domain.current.recordIndex < (this.domain.current.gridResults.length - 1));
    }

    navigateSfeRecord(indexMove) {
        if (this.domain.current.gridResults) {
            let index = 0;
            if (indexMove == 0) {
                index = 0;
            } else if (indexMove >= this.domain.current.gridResults.length - 1) {
                index = this.domain.current.gridResults.length - 1;
            } else {
                index = this.domain.current.recordIndex + indexMove;
            }
            let rowData = this.domain.current.gridResults[index];
            this.setSelectedWorkOrderData(rowData, this, false, index);
        }
    }

    firstRecord() {
        this.navigateSfeRecord(0);
    }

    prevRecord() {
        this.navigateSfeRecord(-1);
    }

    nextRecord() {
        this.navigateSfeRecord(1);
    }

    lastRecord() {
        this.navigateSfeRecord(this.domain.current.gridResults.length);
    }

    // WO Operation Navigation
    allowPrevOp() {
        return (this.domain.opResIndex > 0);
    }

    allowNextOp() {
        return (this.domain.opGridResults && this.domain.opResIndex != -1 && this.domain.opResIndex < (this.domain.opGridResults.length - 1));
    }

    navigateOperations(indexMove) {
        if (this.domain.opGridResults && this.domain.opGridResults.length > 0) {
            let index = 0;
            if (indexMove == 0) {
                index = 0;
            } else if (indexMove >= this.domain.opGridResults.length - 1) {
                index = this.domain.opGridResults.length - 1;
            } else {
                index = this.domain.opResIndex + indexMove;
            }
            this.domain.opResIndex = index;
            let rowData = this.domain.opGridResults[this.domain.opResIndex];
            this.setCurrentOperation(rowData, this);
            this.changeSelectedOpRow(rowData);
        }
    }

    moveToFirstOperation() {
        this.navigateOperations(0);
    }

    movePrevOperation() {
        this.navigateOperations(-1);
    }

    moveNextOperation() {
        this.navigateOperations(1);
    }

    moveToLastOperation() {
        this.navigateOperations(this.domain.opGridResults.length);
    }

    // Legend Modal
    openLegendModal() {
        angular.element("#legendModal").modal("show");
    }

    addWitness() {
        this.witnessQuantity = 0;
        this.witnessLoginId = "";
        this.witnessCommentAttachSettings.attachmentGrp = 0;
        this.witnessCommentAttachSettings.isViewOnly = true;
        this.witnessComments = "";
        this.witnessAuthenticated = false;
        this.witnessHistCommentAttachSettings.attachmentGrp = 0;
        this.witnessHistCommentAttachSettings.isViewOnly = true;
        this.witnessHistComments = "";
        this.forceSelectFirstRow = true;
        angular.element("#witnessModal").modal("show");
        $("#witnessLoginId").trigger("focus");
        this.witnessHistConfig = this.getWitnessHistConfig();
    }

    disableWitness() {
        return !this.domain.selectedWorkOrderData ||
            !this.domain.selectedWorkOrderData.workOrder ||
            ( this.domain.currentOperationInfo &&
              this.domain.currentOperationInfo.woOperationStepRecord && (
                this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == 'N' ||
              this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == 'null')) ||
            this.sfeViewOnly;
    }

    checkWitnessLogin() {
        if (this.witnessLoginId == this.userData.loginId) {
            angular.element("#witnessSameUserPrevModal").modal("show");
        }
    }

    getCurrentOperationInfoOperationValue(value) {
        let operationValue = this.domain.currentOperationInfo && this.domain.currentOperationInfo.operation && this.domain.currentOperationInfo.operation[value] ? this.domain.currentOperationInfo.operation[value] : "";

        return operationValue;
    }

    authWitnessLogin(scope = this) {
        let self = scope;
        self.witnessSerialSet = false; //used to determine how witness serial assign is used.
        self.ssoAuth = false;
        //TODO sso logic
        if (self.ssoAuth) {
            //TODO when ssoAuth is done, just add in here
        } else if (self.isNullOrEmptyString(self.witnessLoginId) || self.isNullOrEmptyString(self.witnessPassword) ) {
            self.warningMessage = self.vari[0].INVALID_LOGIN_PASS;
            self.focusId = 'witnessLoginId';
            angular.element('#sfeWarningMess').modal('show');
        } else {
            let approvalGroup = self.getCurrentOperationInfoOperationValue('approvalGroup');
            let params = {
                "loginId":       self.witnessLoginId,
                "password":      self.witnessPassword, //TODO encrypt somehow?
                "businessUnit":  self.userData.businessUnit,
                "approvalGroup": approvalGroup,
            };
            self.dataService.supervisorAuthenticate(params).then(data => {
                if (data.data.message) {
                    if (data.data.message == "INVALID_LOGIN_PASS") {
                        self.warningMessage = self.vari[0].INVALID_LOGIN_PASS;
                    } else if (data.data.message == "CONTACT_SYSTEM_ADMIN") {
                        self.warningMessage = self.vari[0].CONTACT_SYSTEM_ADMIN;
                    } else if (data.data.message == 'LOGIN_ID_NOT_ASSOCIATED_WITH_AUTHORIZED_APPROVAL_GROUP') {
                        self.warningMessage = self.vari[0].LOGIN_ID_NOT_ASSOCIATED_WITH_AUTHORIZED_APPROVAL_GROUP;
                        self.focusId = 'witnessLoginId';
                    } else if (data.data.message) {
                        self.warningMessage = self.getVariMessage(data.data.message);
                    }
                    self.focusId = 'witnessLoginId';
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    self.witnessAuthenticated = true;
                    self.witnessCommentAttachSettings.isViewOnly = false;
                    self.getWitnessTransQuantity();
                    self.doExtendChecks = false;
                    self.loadSnWitnessedList();
                }
            });
        }
    }

    isWitnessClockStateCurrentOp() {//compare witness clockState to current Operation
        let self = this;
        return (self.domain.selectedWorkOrderData
            && self.witnessClockState.workOrder == self.domain.selectedWorkOrderData.workOrder
            && self.witnessClockState.operationCode == self.domain.currentOperationInfo.woOperationStepRecord.operationCode
            && self.witnessClockState.stepOrder == self.domain.currentOperationInfo.woOperationStepRecord.stepOrder
            && self.witnessClockState.stepOrderSub == self.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub);
    }

    clearSameWitnessLogin() {
        angular.element('#witnessSameUserPrevModal').modal("hide");
        this.witnessLoginId = "";
        this.witnessPassword = "";
        angular.element('#witnessLoginId').focus();
    }

    cancelAddWitness() {
        cancelAttachmentBars([ this.witnessCommentAttachSettings ]).then(() => {
            this.timeout(() => {
                angular.element('#witnessModal').modal("hide");
                this.nonWitnessSerialNumbers = [];
                this.witnessSerialNumbers = [];
                this.witnessAuthenticated = false;
                this.witnessLoginId = "";
                this.witnessPassword = "";
                this.setFocusToBarcodeInput("barCodeInput");
            }, 0);
        });
    }

    clockOffWitness() {
        let self = this;
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T"
                && this.witnessClockState && this.witnessClockState.transactType == 'I' && this.isWitnessClockStateCurrentOp()) {
            runClockOff(this.witnessLoginId, this.domain, this).then(result => {
                if (result.loggedOff) {
                    self.getClockState(self.witnessLoginId);
                }
            });
        }
    }

    validateAndCompleteAddWitness() {
        if (this.witnessComments == "") {
            this.warningMessage = this.vari[0].WARN_ENTER_WITNESS_COMMENT;
            angular.element('#witnessCommentRequiredModal').modal("show");
        } else {
            saveAttachmentBars([ this.witnessCommentAttachSettings ]).then(() => {
                this.timeout(() => {
                    this.validateWitnessSkillLevel();
                }, 0);
            });
        }
    }

    loadSnWitnessedList() {
        let currentOp = this.domain.currentOperationInfo;

        if (this.witnessSerialSet) {//if this form was loaded before during this current window and auth
            this.loadWitnessSNForm();
        } else {
            this.witnessSerialNumbers = [];
            this.nonWitnessSerialNumbers = [];
            this.cancelledSerialNumbers = [];
            let params = {
                "workOrder":     this.domain.selectedWorkOrderData.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "operationCode": currentOp.woOperationStepRecord.operationCode,
                "stepOrder":     currentOp.woOperationStepRecord.stepOrder,
                "stepOrderSub":  currentOp.woOperationStepRecord.stepOrderSub,
                "witnessId":     this.witnessLoginId
            };
            this.dataService.getOpNonWitnessedSn(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#genericWarningModal').modal('show');
                } else {
                    this.nonWitnessSerialNumbers = data.data.serialList;
                    this.loadWitnessSNForm();
                }
            });
        }
    }
    genericWarningModalClose() {
        this.warningMessage = "";
    }

    loadWitnessSNForm() {
        if ((this.domain.selectedWorkOrderData.woSerialCount > 0) &&
            ((this.nonWitnessSerialNumbers && this.nonWitnessSerialNumbers.length > 0) ||
                (this.witnessSerialNumbers && this.witnessSerialNumbers.length > 0))) {
            if (this.originalWitnessedList.length == 0 && this.originalNonWitnessedList == 0) {
                this.originalNonWitnessedList = lodash.cloneDeep(this.nonWitnessSerialNumbers);
                this.originalWitnessedList = lodash.cloneDeep(this.witnessSerialNumbers);
            }
            this.tempWitnessedList = lodash.cloneDeep(this.witnessSerialNumbers);
            this.tempNonWitnessedList = lodash.cloneDeep(this.nonWitnessSerialNumbers);

            if (this.nonWitnessSerialNumbers.length == 1 && this.witnessSerialNumbers.length == 0) {
                this.witnessSerialNumbers.push(this.nonWitnessSerialNumbers[0]);
                this.nonWitnessSerialNumbers = [];
            }

            angular.element("#witnessSerialModal").modal("show");
        }
    }

    witnessSnCompletionRight() {
        var selectedOpts = $('#witnessUnassignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.nonWitnessSerialNumbers, this.witnessSerialNumbers, selectedOpts);
    }

    witnessSnCompletionRightAll() {
        var selectedOpts = $('#witnessUnassignedSerial option');
        this.manageAssignedUnassignedSerials(this.nonWitnessSerialNumbers, this.witnessSerialNumbers, selectedOpts);
    }

    witnessSnCompletionLeft() {
        var selectedOpts = $('#witnessAssignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.witnessSerialNumbers, this.nonWitnessSerialNumbers, selectedOpts);
    }

    witnessSnCompletionLeftAll() {
        var selectedOpts = $('#witnessAssignedSerial option');
        this.manageAssignedUnassignedSerials(this.witnessSerialNumbers, this.nonWitnessSerialNumbers, selectedOpts);
    }

    witnessInputSerial() {
        var found = false;
        var selectedOpts = $('#witnessAssignedSerial option');
        for (var i = 0; i < selectedOpts.length; i++) {
            if (selectedOpts[i].value == $('#witnessInputSerial').val()) {
                found = true;
                this.manageAssignedUnassignedSerialsInput(this.witnessSerialNumbers, this.nonWitnessSerialNumbers, selectedOpts[i]);
                $('#witnessInputSerial').val('');
            }
        }
        if (found == false) {
            selectedOpts = $('#witnessUnassignedSerial option');
            for (i = 0; i < selectedOpts.length; i++) {
                if (selectedOpts[i].value == $('#witnessInputSerial').val()) {
                    found = true;
                    this.manageAssignedUnassignedSerialsInput(this.nonWitnessSerialNumbers, this.witnessSerialNumbers, selectedOpts[i]);
                    $('#witnessInputSerial').val('');
                }
            }
        }
    }

    cancelWitnessTransChange() {
        this.witnessSerialNumbers = lodash.cloneDeep(this.tempWitnessedList);
        this.nonWitnessSerialNumbers = lodash.cloneDeep(this.tempNonWitnessedList);
    }

    tempSaveWitnessTransList() {
        this.witnessSerialSet = true;
        this.witnessQuantity = witnessAssignedSerial.length;
    }

    completeAddWitness() {
        let currentOp = this.domain.currentOperationInfo;
        let params = {
            "workOrder":       this.domain.selectedWorkOrderData.workOrder,
            "partNumber":      this.domain.selectedWorkOrderData.partNumber,
            "businessUnit":    this.userData.businessUnit,
            "operationCode":   currentOp.woOperationStepRecord.operationCode,
            "stepOrder":       currentOp.woOperationStepRecord.stepOrder,
            "stepOrderSub":    currentOp.woOperationStepRecord.stepOrderSub,
            "operationStatus": currentOp.woOperationStepRecord.operationStatus,
            "routeRev":        currentOp.woOperationStepRecord.routeRev,
            "serialNums":      this.witnessSerialNumbers ? this.witnessSerialNumbers : null,
            "quantity":        this.witnessQuantity,
            "witnessId":       this.witnessLoginId,
            "witnessComments": this.witnessComments,
            "attachmentGroup": this.witnessCommentAttachSettings.attachmentGrp,
            "whoModifiedStep": this.userData.loginId
        };
        this.dataService.saveSFEWitnessData(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.messsage;
                this.openWarningModel();
            }

            this.witnessLoginId = "";
            this.witnessPassword = "";
            this.witnessSerialSet = false;

            if (data.data.operationStatusChanged && data.data.changedOperationStatus) {
                this.domain.currentOperationInfo.woOperationStepRecord.operationStatus = data.data.changedOperationStatus;
            }
        });
        angular.element('#witnessModal').modal("hide");
        this.setFocusToBarcodeInput("barCodeInput");
    }

    validateWitnessSkillLevel() {
        if (this.domain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'S') {
            let params = {
                "operationCode":      this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "loginid":            this.userData.loginId,
                "workOrder":          this.domain.selectedWorkOrderData.workOrder,
                "stepOrder":          this.domain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrder.toString() : "",
                "stepOrderSub":       this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub.toString() : "",
                "stepSn":             this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                "planNumber":         lodash.get(this.domain, "selectedWorkOrderData.planNumber", null),
                "planRevision":       lodash.get(this.domain, "selectedWorkOrderData.planRevision", null),
                "goperationHistPk":   this.domain.currentOperationInfo.woOperationStepRecord.goperationHistPk
            };
            this.shopFloorExecutionService.validateUserSkillLevelForOperation().then(data => {
                this.witnessSkillLevelList = [];
                if (data.message) {
                    this.warningMessage = data.message;
                    this.openWarningModel();
                    return false;
                } else if (!data.hasSkills) {
                    this.warningMessage = this.vari[0].USER_DOESNOT_HAVE_SKILL_LEVEL_FOR_OPERATION;
                    this.witnessSkillLevelList = data.userRequiredSkillLevelAccessInfo;
                    this.openSkillLevelModal(data, this, 'WITNESS');
                } else {
                    this.completeAddWitness();
                }
            });
        } else {
            this.completeAddWitness();
        }
    }

    checkWitnessQuantity() {
        // this.getWitnessTransQuantity();
        if (this.witnessQuantity < 0) {
            this.witnessQuantity = 0;
        } else if (this.witnessQuantity > (this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty - this.witnessCompleteQuantity)) {
            this.witnessQuantity = (this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty - this.witnessCompleteQuantity);
        }
    }

    getWitnessTransQuantityWithLoginIdDetails() {
        let params = this.getWitnessTransListParams();

        this.shopFloorExecutionService.getOpWitnessTransListWithLoginIdDetails(params).then(data => {
            this.witnessHistGridData = data.hasWitnessedList;
        });
    }

    saveInitCustomElementDataFrmGroupMangement() {
        if (!(this.isCustomElementEdited || this.customCalcNeedToBeSaved)) {
            this.saveInitCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow);
            return;
        }
        let elementsToSave = this.domain.customElementDtoList[this.domain.groupManagementWoTabListingSelectedIdx][this.domain.showSpecInstIdx].elements;
        let elementIds = elementsToSave.map(record => record.elementId);
        this.groupManagementSameSegmentIdxes = [];
        let sameElementNames = [];

        //Finding same elements in other batches
        for (let i = 0; i < this.domain.customElementDtoList.length; i++) {
            let stepAndElementsPair = [];
            let elems = [];
            if (this.domain.customElementDtoList[i].length > 0) {
                let j = 0;
                this.domain.customElementDtoList[i].forEach(customData => {
                    if (i != this.domain.groupManagementWoTabListingSelectedIdx || (i == this.domain.groupManagementWoTabListingSelectedIdx
                    && j != this.domain.showSpecInstIdx) && customData.elements && customData.elements )
                        elems = elems.concat(customData.elements);
                });
            }

            if (elems && elems.length > 0 && this.domain.groupManagementWoGridData[i].batchNumber) {
                let elemIds = [];
                for (let j = 0; j < elems.length; j++) {
                    if (elementIds.includes(elems[j].elementId)) {
                        elemIds.push(elems[j].elementId);
                        if (!sameElementNames.includes(elems[j].label)) {
                            sameElementNames.push(elems[j].label);
                        }
                    }
                }
                if (elemIds.length > 0) {
                    stepAndElementsPair.push(i);
                    stepAndElementsPair.push(elemIds);
                    this.groupManagementSameSegmentIdxes.push(stepAndElementsPair);
                }
            }
        }
        if (this.groupManagementSameSegmentIdxes.length > 0) {
            let sameElems = sameElementNames.join(',');
            let msg = this.getVariMessage('OTHER_STEPS_WITHIN_GROUP_HAS_SAME_DATA_SEGMENT_DO_YOU_WISH_TO_APPLY_SAME_VALUE_TO_ALL_STEPS');
            msg = msg.replace('%1%', sameElems);
            this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveOtherStepsWithSameElement();
                } else {
                    this.saveInitCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow);
                }
            });
        } else {
            this.saveInitCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow);
        }
    }

    prepareGroupRecordParam(groupManagementWoGridRow) {
        let groupRecord = {
            "sfeWorkOrderGroupsPk": groupManagementWoGridRow.sfeWorkOrderGroupsPk,
            "groupNumber":          groupManagementWoGridRow.groupNumber,
            "batchNumber":          groupManagementWoGridRow.batchNumber,
            "groupStatus":          groupManagementWoGridRow.groupStatus,
            "businessUnit":         groupManagementWoGridRow.businessUnit,
            "revision":             groupManagementWoGridRow.revision,
            "snsn":                 groupManagementWoGridRow.minStepSn,
            "startLoginId":         groupManagementWoGridRow.startLoginId,
            "stopLoginId":          groupManagementWoGridRow.stopLoginId,
            "startDateTime":        groupManagementWoGridRow.startDateTime,
            "stopDateTime":         groupManagementWoGridRow.stopDateTime,
            "groupQuantity":        groupManagementWoGridRow.groupQuantity,
            "groupNoteMtsn":        groupManagementWoGridRow.groupNoteMtsn,
            "groupNoteAttachGrp":   groupManagementWoGridRow.groupNoteAttachGrp,
            "serialNum":            groupManagementWoGridRow.serialNum
        };
        return groupRecord;
    }

    async saveOtherStepsWithSameElement() {
        let requestDtos = [];
        let batchPks = [];
        let groupsToUpdate = [];
        for (let i = 0; i < this.groupManagementSameSegmentIdxes.length; i++) {
            let rowIndex = this.groupManagementSameSegmentIdxes[i][0];
            let groupManagementWoGridRow = this.domain.groupManagementWoGridData[rowIndex];
            batchPks.push(groupManagementWoGridRow.sfeBatchRecordsPk);
            await this.saveInitCustomElementsData(groupManagementWoGridRow, this.groupManagementSameSegmentIdxes[i][1]).then(() => {
                requestDtos.push(this.prepareCustomElemetSaveParam(this.dataToSave, groupManagementWoGridRow, false));
                let groupRecord = this.prepareGroupRecordParam(groupManagementWoGridRow);
                groupsToUpdate.push(groupRecord);
            });
        }
        let saveElemsInBatchParam = {
            "requestDtos":    requestDtos,
            "businessUnit":   this.userData.businessUnit,
            "groupsToUpdate": groupsToUpdate
        };
        this.dataService.saveCustomElementsInBatches(saveElemsInBatchParam).then(data => {
            if (data.data.message) {
                let msg = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.data.success) {
                if (data.data.updatedGroups && data.data.updatedGroups.length > 0) {
                    data.data.updatedGroups.forEach(group => {
                        let correspondingRow = this.domain.groupManagementWoGridData.find(row => row.sfeWorkOrderGroupsPk == group.sfeWorkOrderGroupsPk);
                        correspondingRow.revision = group.revision;
                        correspondingRow.groupQuantity = group.groupQuantity;
                    });
                }
                let params = {
                    "batchRecordPks": batchPks,
                    "businessUnit":   this.userData.businessUnit
                };
                //Need to show updated batch information on the grid
                this.dataService.getBatchRecordsByPks(params).then(data=> {
                    if (data.data.message) {
                        let msg = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.data.batchRecords && data.data.batchRecords.length > 0) {
                        let batchRecords = data.data.batchRecords;
                        batchRecords.forEach(batch => {
                            let groupMangementWoGridRow = this.domain.groupManagementWoGridData.find(record => record.stepSn == batch.snsn
                                && record.batchNumber == batch.batchNumber
                                && record.businessUnit == batch.businessUnit);
                            groupMangementWoGridRow.batchRevision = batch.revision;
                            groupMangementWoGridRow.quantity = batch.quantity;
                            groupMangementWoGridRow.status = batch.status;
                        });
                    }
                });
                this.saveInitCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow);
            }
        });
    }

    prepareCustomElemetSaveParam(dataToSave, groupManagementInfo, saveBatchOnly) {
        //This params is for applying data segment changes to all same segments within the batch
        let params = {
            "customElementsData": dataToSave,
            "moduleSn":           groupManagementInfo.minStepSn,
            "loginId":            this.userData.loginId,
            "workOrder":          groupManagementInfo.workOrder,
            "operationCode":      groupManagementInfo.operationCode,
            "stepOrder":          groupManagementInfo.stepOrder,
            "businessUnit":       this.userData.businessUnit,
            "moduleFk":           groupManagementInfo.gOperationP,
            "moduleRev":          groupManagementInfo.opcodeRevision,
            "customDataEdited":   saveBatchOnly ? !saveBatchOnly : (this.isCustomElementEdited || this.customCalcNeedToBeSaved),
            "screenName":         "specificInstructions"
        };
        let batchRecordDTO = {};
        batchRecordDTO.serialNumbersAssociatedToBatch = groupManagementInfo.serialNumbersAssociatedToBatch;
        batchRecordDTO.isNewBatch = false;
        batchRecordDTO.batchReocord = {
            "sfeBatchRecordsPk": groupManagementInfo.sfeBatchRecordsPk,
            "batchNumber":       groupManagementInfo.batchNumber,
            "revision":          groupManagementInfo.batchRevision,
            "quantity":          groupManagementInfo.quantity,
            "status":            groupManagementInfo.status,
            "businessUnit":      groupManagementInfo.businessUnit,
            "snsn":              groupManagementInfo.minStepSn
        };
        params.batchRecordDTO = batchRecordDTO;
        return params;
    }

    getCustomElementAttachmentSettings () {
        return this.customDataCaptureView.filter(element => element.attachmentSettings).map(element => element.attachmentSettings);
    }

    saveInitCustomElementsData(groupManagementInfo, specificElemSet) {
        let deferred = this.$q.defer();
        saveAttachmentBars(this.getCustomElementAttachmentSettings()).then(() => {
            this.timeout(() => {
                let dataToSaveOperationLevel = this.createCustomElemenetDataDto(specificElemSet, !this.objectIsEmpty(groupManagementInfo));
                //Prepare elements for next data collection
                let customElementSource = this.objectIsEmpty(groupManagementInfo) ? this.customDataCaptureView : this.customDataCaptureInstView;
                customElementSource.forEach(record => record.addedToCustomDTO = false);
                if (this.objectIsEmpty(groupManagementInfo)) {
                    let dataToSaveOperationPieceLevel = this.createPieceLeveCustomElemenetDataDto(specificElemSet);
                    this.dataToSave = dataToSaveOperationLevel.concat(dataToSaveOperationPieceLevel);
                } else {
                    this.dataToSave = dataToSaveOperationLevel;
                }
                if (this.objectIsEmpty(groupManagementInfo) && this.domain.shopDataOpenedFromGroupManagement) {
                    //If shop data opened from group management modal, then groupManagementInfo needs to be passed to validation
                    groupManagementInfo = lodash.cloneDeep(this.domain.selectedGroupManagementWoTabListingRow);
                }
                // this.validateCustomElementsDataIndex = 0;
                // this.validateCustomElementsDataGroupManagementInfo = groupManagementInfo;
                // this.validateCustomElementsDataSpecificElementSet = specificElemSet;
                this.validateCustomElementsData(this.dataToSave, groupManagementInfo, specificElemSet);
                deferred.resolve();
            }, 0);
        });
        return deferred.promise;
    }

    validateCustomElementsData(dataToSave, groupManagementInfo, specificElemSet) {
        var pieceLevelDataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
        if (pieceLevelDataGrid) {
            pieceLevelDataGrid.saveEditData().then(() => {
                this.actuallyValidateCustomElementsData(dataToSave, groupManagementInfo, specificElemSet);
            });
        } else {
            this.actuallyValidateCustomElementsData(dataToSave, groupManagementInfo, specificElemSet);
        }
    }

    actuallyValidateCustomElementsData(dataToSave, groupManagementInfo, specificElemSet) {
        let failed = false;
        let customElementSource = this.objectIsEmpty(groupManagementInfo) ? this.customDataCaptureView : this.customDataCaptureInstView;
        //for (let i = this.validateCustomElementsDataIndex; i <= dataToSave.length - 1; i++) {
        this.customeDatawarningMessage = "";
        for (var i = 0; i <= dataToSave.length - 1; i++) {
            if ( (dataToSave[i].numberValue || dataToSave[i].numberValue == 0) && ((dataToSave[i].numberValue > dataToSave[i].numMaxValue) || (dataToSave[i].numberValue < dataToSave[i].numMinValue))) {
                if (this.elementMap && this.elementMap[dataToSave[i].elementId]) {
                    let range = dataToSave[i].numMinValue + " to " + dataToSave[i].numMaxValue;
                    this.customeDatawarningMessage += this.elementMap[dataToSave[i].elementId].label + "(" + dataToSave[i].serialNum + ") : " + this.vari[0].RECORD_VALUE_OUTSIDE_MIN_MAX_RANGE_YES_NO.replace('%1%', dataToSave[i].numberValue) + "\n";
                    this.customeDatawarningMessage = this.customeDatawarningMessage.replace('%2%', range);
                    //this.validateCustomElementsDataIndex = i;
                    failed = true;
                }
            }
        }
        if (failed) {
            this.domain.groupManagementInfoForSaveCustomData = groupManagementInfo;
            this.customeDatawarningMessage += this.vari[0].DO_YOU_WISH_TO_CONTINUE;
            angular.element('#customeDataWarningMessYesNo').modal('show');
            return;
        }

        if (this.editedCustomDataCalcId != null && this.editCustomDataRow[this.editedCustomDataCalcId]) {
            let customCalcElement = customElementSource.find(x => x.id == this.editedCustomDataCalcId);
            if (!specificElemSet || specificElemSet.length == 0) {
                this.saveCustomDataChanges(customCalcElement, groupManagementInfo);
            } else {
                this.saveCustomDataChanges(customCalcElement);
            }
            return;
        }

        failed = failed || !this.doBatchValidation(groupManagementInfo);

        if (!failed) {
            this.validateAllRecordAssetNumberElementData(customElementSource).done(() => {
                if (!specificElemSet || specificElemSet.length == 0) {
                    this.saveCustomElementsDataFromShopDataModal(this.dataToSave, groupManagementInfo, this.domain.shopDataOpenedFromGroupManagement);
                }
            });
        }
    }

    customedataModalContinue() {
        hideModal('#customeDataWarningMessYesNo');
        this.saveCustomElementsDataFromShopDataModal(this.dataToSave, this.domain.groupManagementInfoForSaveCustomData, this.domain.shopDataOpenedFromGroupManagement);
        //this.validateCustomElementsDataIndex++;
        //this.validateCustomElementsData(this.dataToSave, this.validateCustomElementsDataGroupManagementInfo, this.validateCustomElementsDataSpecificElementSet);
    }

    saveCustomElementsDataFromShopDataModal(dataToSave, groupManagementInfo, fromShopDataInsideGroupManagement) {
        if (fromShopDataInsideGroupManagement) {
            this.messageDialogBoxService.show(this.getVariMessage("DATA_RECORDED_SHALL_BE_APPLIED_TO_ALL_DATA_SEGMENT_BATCH_RECORDS_FOR_ALL_SERIAL_NUMBERS_IN_THE_GROUP"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response =>{
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.applyCustomDataChangesFromShopDataToAllBatchesInAGroup(dataToSave, groupManagementInfo, this.domain.groupManagementWoGridData);
                }
            });
        } else {
            this.saveCustomElementsData(dataToSave, groupManagementInfo);
        }
    }

    applyCustomDataChangesFromShopDataToAllBatchesInAGroup(dataToSave, groupManagementInfo, groupRecordDtos) {
        let params = this.prepareParamsForApplyingCustomDataChangesToAllBatchInAGroup(dataToSave, groupManagementInfo, groupRecordDtos);
        this.shopFloorExecutionService.applyCustomDataChangesFromShopDataToAllBatchesInAGroup(params).subscribe(data => {
            this.performAfterSaveActionsForCustomElementsSaveFromShopData(data, dataToSave, groupManagementInfo);
        });
    }

    prepareParamsForApplyingCustomDataChangesToAllBatchInAGroup(dataToSave, groupManagementInfo, groupRecordDtos) {
        let params = {
            "customElementsData":    dataToSave,
            "loginId":               this.userData.loginId,
            "operationCode":         groupManagementInfo.operationCode,
            "businessUnit":          this.userData.businessUnit,
            "gOperationPk":          groupManagementInfo.gOperationPk,
            "customDataEdited":      this.isCustomElementEdited || this.customCalcNeedToBeSaved,
            "workOrderSerializable": this.domain.workOrderSerializable,
            "groupRecordDtos":       groupRecordDtos,
            "screenName":            "shopData"
        };
        this.populateTimeLapseInfoForCustomElementSaveParam(params);
        return params;
    }

    populateTimeLapseInfoForCustomElementSaveParam(params) {
        if (this.domain.isTimeLapseElementInStep)  {
            params.operationTimeLapseDataPk = this.customDataCaptureView[this.domain.timeLapseElementIndex].dateTimeRow.operationTimeLapseDataPk;
            params.opCollectionBatchNumber = this.customDataCaptureView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber;
        }
    }

    saveCustomElementsData(dataToSave: SnCustomElementDataDTO[], groupManagementInfo?: OperationStepBatchDTO) {
        this.getMinStepSn(groupManagementInfo).then(minStepSn => {
            if (minStepSn) {
                let batchRecordsDTO = {};
                batchRecordsDTO.serialNumbersAssociatedToBatch = this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber];
                batchRecordsDTO.isNewBatch = this.domain.isNewBatch;
                this.domain.currentSelectedBatch.snsn = minStepSn;
                batchRecordsDTO.batchReocord = this.domain.currentSelectedBatch;
                this.populateTimeLapseInfoForCustomElementSaveParam(batchRecordsDTO);
                let groupRecord = null;
                if (this.domain.isNewBatch && groupManagementInfo) {
                    groupManagementInfo.batchNumber = this.domain.currentSelectedBatch.batchNumber;
                    groupManagementInfo.groupQuantity = this.domain.currentSelectedBatch.quantity;
                    groupRecord = this.prepareGroupRecordParam(groupManagementInfo);
                }
                let params: CustomElementSaveRequestDto = {
                    "customElementsData":    dataToSave,
                    "moduleSn":              minStepSn,
                    "loginId":               this.userData.loginId,
                    "workOrder":             !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
                    "operationCode":         !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                    "stepOrder":             !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder : this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                    "businessUnit":          this.userData.businessUnit,
                    "moduleFk":              !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.gOperationPk : this.domain.currentOperationInfo.operation.goperationPk,
                    "moduleRev":             !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opcodeRevision : this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                    "customDataEdited":      this.isCustomElementEdited || this.customCalcNeedToBeSaved,
                    "workOrderSerializable": this.domain.workOrderSerializable,
                    "batchRecordDTO":        batchRecordsDTO,
                    "groupRecord":           groupRecord,
                    "screenName":            this.objectIsEmpty(groupManagementInfo) ? "shopData" : "specificInstructions"
                };
                this.shopFloorExecutionService.saveCustomElementDataForSn(params).subscribe(data => {
                    this.performAfterSaveActionsForCustomElementsSaveFromShopData(data, dataToSave, groupManagementInfo);
                });
            }
        });
    }

    performAfterSaveActionsForCustomElementsSaveFromShopData(saveResponse: CustomElementSaveResponseDTO, customElementsDataToSave: SnCustomElementDataDTO[], groupManagementInfo?: OperationStepBatchDTO) {
        this.domain.groupManagementInfoForSaveCustomData = null;
        let message = saveResponse.message;
        if (message) {
            this.showWarningMessageOk(message);
        } else {
            this.domain.customElementsUpdated = false;
            if (this.pieceLevelDataToDelete && this.pieceLevelDataToDelete.length > 0) {
                this.deactivatePieceLevelData(this.pieceLevelDataToDelete);
            }
            this.initSaveMaterialAllocationCustomData(customElementsDataToSave, lodash.cloneDeep(this.customElementMaterialAllocation), lodash.cloneDeep(this.deletedMaterialAllocation), groupManagementInfo).then( () => {
                if (this.domain.isNewBatch) {
                    this.domain.currentSelectedBatchIndex = this.newBatchIndex;
                }
                if (!this.objectIsEmpty(groupManagementInfo)) {
                    this.updateAndRefreshGroupManagementInfoAfterCustomDataSave(groupManagementInfo, this.domain.shopDataOpenedFromGroupManagement);
                } else {
                    this.updateCustomElementAndAssociatedFlagsAfterCustomElementSave();
                }
            });
        }
    }

    updateCustomElementAndAssociatedFlagsAfterCustomElementSave() {
        this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
        this.refreshCustomElementsAfterChangesBeingSaved();
        this.isCustomElementEdited = false;
        this.customCalcNeedToBeSaved = false;
        this.domain.isBatchRecordEdited = false;
        this.materialExpirSupOverrides = [];
        // possible new batch recrods send batch update.
        this.domain.batchInfoFetchedAfterSaving = true;
        this.scope.$broadcast('OPERATION_CHANGED', { "doNotResetBatch": true });
    }

    updateAndRefreshGroupManagementInfoAfterCustomDataSave(groupManagementInfo, shopDataOpenedFromGroupManagement) {
        this.isCustomElementEdited = false;
        this.customCalcNeedToBeSaved = false;
        this.domain.isBatchRecordEdited = false;
        this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
        if (this.domain.isNewBatch ) {
            groupManagementInfo.groupQuantity = this.domain.currentSelectedBatch.quantity;
            groupManagementInfo.revision = groupManagementInfo.revision + 1;
            groupManagementInfo.batchNumber = this.domain.currentSelectedBatch.batchNumber;
            if (this.domain.showGroupOperationList) {
                let affectedRow = this.domain.infoWORoute.gridData.find(record => record.workOrder == groupManagementInfo.workOrder && record.operationCode == groupManagementInfo.operationCode && record.stepOrder == groupManagementInfo.stepOrder && record.stepOrderSub == groupManagementInfo.stepOrderSub);
                if (affectedRow) {
                    affectedRow.availableQuantity -= groupManagementInfo.groupQuantity;
                }
            }
        }
        this.startOperationIfNotStarted(groupManagementInfo).then(() => {
            this.setGroupManagementListingRows(groupManagementInfo);
            this.domain.showGroupManagementFooter = false;
            if (shopDataOpenedFromGroupManagement) {
                this.refreshCustomElementsAfterChangesBeingSaved(groupManagementInfo, this.domain.customElementsAssociatedToTheGroupOp);
            } else {
                this.goToGroupManagementWorkOrderTab(true);
            }
        });
    }

    refreshCustomElementsAfterChangesBeingSaved(groupManagementInfo, customElementData) {
        this.getBatchInfo(groupManagementInfo).then( ()=> {
            if (!this.preventReload) {
                this.loadCustomElements(groupManagementInfo, customElementData).then(()=>{
                    this.updateDataSegmentsAccordingToBatchQuantity();
                    this.startOperationIfNotStarted(groupManagementInfo);
                    this.getSavedElementsData(null, groupManagementInfo).then(() => {
                        this.loadUILayout(groupManagementInfo);
                    });
                });
            } else {
                this.getSavedElementsData(null, groupManagementInfo);
            }
        });
    }

    cancelChangesFromGroupManagement() {
        this.setGroupManagementListingRows(this.domain.selectedGroupManagementWoTabListingRow);
        this.domain.showGroupManagementFooter = false;
        this.cancelCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow, this.domain.customElementDtoList[this.domain.groupManagementWoTabListingSelectedIdx]);
        this.goToGroupManagementWorkOrderTab(true);
    }

    cancelRecordTraceability() {
        cancelAttachmentBars([ this.lowerLevelAttachSettings ]).then(() => {
            this.timeout(() => {
                this.issuedQuantityMap.clear();
                this.traceabilityEdited = false;
                this.recordTraceabilityIsApplyClicked = false;
                this.getTcLowerLevelListForMassDataEntry();
            }, 0);
        });
    }

    okShopDataCollection() {
        //checking whether any custom data calculation segment has unsaved changes
        this.expirationWarningFromMaterialAllocationLoad = false;
        if (this.unsavedChangesInDataCollectionTab() || this.isOperationNotesEdited) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element('#sfeWarningMess').modal('show');
        } else {
            angular.element("#shopDataModal").modal("hide");
            this.setFocusToBarcodeInput("barCodeInput");
            if (this.domain.shopDataOpenedFromGroupManagement) {
                this.clickGroupManagementWorkOrderTab();
                this.domain.shopDataOpenedFromGroupManagement = false;
            }
        }
    }

    unsavedChangesInDataCollectionTab() {
        let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement ? this.domain.selectedGroupManagementWoTabListingRow : null;
        if (this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo)) {
            return false;
        }
        let customDataEdited = false;
        for (let key in this.editCustomDataRow) {
            if (this.editCustomDataRow[key]) {
                customDataEdited = true;
            }
        }
        return !this.objectIsEmpty(this.domain.currentSelectedBatch) && (this.isCustomElementEdited || customDataEdited || this.domain.isBatchRecordEdited);
        // return this.traceabilityEdited || (!this.objectIsEmpty(this.domain.currentSelectedBatch) && (this.isCustomElementEdited || customDataEdited || this.domain.isBatchRecordEdited));
    }

    //For piece level
    createPieceLeveCustomElemenetDataDto(specificElemSet) {
        let customElementDataDTO = [];
        //For each element id, loop through serial num and get the value
        for (let elementId in this.elementMap) {
            if (specificElemSet && specificElemSet.length > 0
                && !specificElemSet.includes(Number(elementId))) {
                continue;
            }
            this.pieceLevelElementsGridData.forEach((rowData) => {
                let data = {};
                data.elementId = elementId;
                data.guiElementsFk = this.elementMap[elementId].guiElementsPk;
                data.serialNum = rowData.serialNum;
                if (rowData.pieceSequence != null) {
                    data.pieceSequence = rowData.pieceSequence;
                }
                if (rowData.isNewPieceDataRow != null) {
                    data.isNewPieceDataRow = rowData.isNewPieceDataRow;
                }
                switch (this.elementMap[elementId].elementType) {
                    case 'input':
                    case 'dropdown': {
                        data.textValue = rowData[elementId];
                        break;
                    }
                    case 'checkbox': {
                        data.textValue = rowData[elementId] == true ? 'T' : 'F';
                        break;
                    }
                    case 'number': {
                        data.numberValue = (rowData[elementId] != null) ? Number(rowData[elementId]) : rowData[elementId];
                        data.numMaxValue = this.elementMap[elementId].tempNumMaxValue;//TODO- Need this for validation
                        data.numMinValue = this.elementMap[elementId].tempNumMinValue;//TODO
                        break;
                    }
                    case 'date':
                    case 'datetime': {
                        data.dateValue = rowData[elementId] ? this.frmtDateDetailedToDate(rowData[elementId], true) : null;
                        break;
                    }
                    default: {
                        break;
                    }
                }
                data.screenName = "shopData";
                customElementDataDTO.push(data);
            });
        }
        return customElementDataDTO;
    }

    //For operation level
    createCustomElemenetDataDto(specificElemSet, fromGroupManagement) {
        let customElementDataDTO = [];
        let customElementSource = fromGroupManagement ? this.customDataCaptureInstView : this.customDataCaptureView;
        if (this.customElementData) {
            for (var key1 in this.customElementData) {
                if (key1.includes('ev2') && (!this.customElementData[key1.replace('ev2', '')] && this.customElementData[key1.replace('ev2', '')] != 0)) {
                    let newKey = key1.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key1.includes('ev3') && (!this.customElementData[key1.replace('ev3', '')] && this.customElementData[key1.replace('ev3', '')] != 0)) {
                    let newKey = key1.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
                if (key1.includes('oven') && (!this.customElementData[key1.replace('oven', '')] && this.customElementData[key1.replace('oven', '')] != 0)) {
                    let newKey = key1.replace('oven', '');
                    this.customElementData[newKey] = "";
                }
            }
            for (let key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3') && !key.includes('oven')) {
                    let data = {};
                    let fullKey = null;
                    let elemSearchId = null;
                    if (key.indexOf("groupNo") !== -1) {
                        //recordAsset element, custom key
                        fullKey = JSON.parse(key);
                        data.elementId = fullKey.elementId;
                    } else {
                        data.elementId = key;
                    }
                    if (specificElemSet && specificElemSet.length > 0
                        && !specificElemSet.includes(Number(data.elementId))) {
                        continue;
                    }
                    elemSearchId = data.elementId;
                    let elements = customElementSource.filter(o => o.elementId == elemSearchId && !o.addedToCustomDTO);
                    elements[0].addedToCustomDTO = true;
                    let element = elements[0];
                    data.guiElementsFk = element.guiElementsPk;
                    switch (element.elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup': {
                            data.textValue = this.customElementData[key];
                            break;
                        }
                        case 'textarea':
                        case 'attachmentbarWithTextarea': {
                            data.memoText = this.customElementData[key];
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (element.attachmentSettings && element.attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        }
                        case 'number': {
                            data.numberValue = Number(this.customElementData[key]);
                            data.numMaxValue = element.tempNumMaxValue;
                            data.numMinValue = element.tempNumMinValue;
                            break;
                        }
                        case 'spcDataEntry': {
                            let fields = {
                                "showSpcDataEntryGrid": element.showSpcDataEntryGrid,
                                "spcDataEntryList":     element.spcDataEntryList
                            };
                            data.memoText = JSON.stringify(fields);
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            break;
                        }
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                        case 'timeLapseEvent': {
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate(this.customElementData[key], true) : null;
                            break;
                        }
                        case 'timeControlled': {//TODO
                            data.startTime = this.customElementData[key + 'ev2'] ? this.frmtDateDetailedToDate(this.customElementData[key + 'ev2'], true) : null;
                            data.endTime = this.customElementData[key + 'ev3'] ? this.frmtDateDetailedToDate(this.customElementData[key + 'ev3'], true) : null;
                            data.elapsedTime = this.customElementData[key];
                            data.textValue = this.customElementData[key + 'oven'];
                            break;
                        }
                        case 'customDataCalculation': {
                            if (this.savedCustomDataCalcElementId && element.elementId == this.savedCustomDataCalcElementId) {
                                data.numberValue = this.customElementData[key];
                            } else {
                                data = null;
                            }
                            break;
                        }
                        case 'recordAsset': {
                            elements[0].addedToCustomDTO = false;
                            if (element.assetInputType === 'undefined') {
                                data.textValue = this.customElementData[key];
                            } else if (!this.isNullOrEmpty(fullKey)) {
                                let recordAssetCustData = {
                                    "groupNo":    fullKey.groupNo,
                                    "assetValue": this.customElementData[key]
                                };
                                let alreadyAddedToCustomDto = customElementDataDTO.filter(record => record.elementId == fullKey.elementId);
                                if (!alreadyAddedToCustomDto || alreadyAddedToCustomDto.length == 0) {
                                    data.screenName = "shopData";
                                    data.recordAssetData = [];
                                    data.recordAssetData.push(recordAssetCustData);
                                    customElementDataDTO.push(data);
                                } else {
                                    let correspondingElem = customElementDataDTO.find(record => record.elementId == fullKey.elementId);
                                    if (correspondingElem) {
                                        correspondingElem.recordAssetData.push(recordAssetCustData);
                                    }
                                }
                            }
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                    if (data) {
                        data.screenName = fromGroupManagement ? "specificInstructions" : "shopData";
                        if (element.elementType != "recordAsset" || element.assetInputType === 'undefined') {
                            customElementDataDTO.push(data);
                        }
                    }
                }
            }
        }
        $log.info('customElementDataDTO', customElementDataDTO);
        return customElementDataDTO;
    }

    materialAllocationModalClickOk() {
        let dataGrid = getGridInstance(this.promptInvItemNumberGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            // this.currentElementRecord.invItemNumberGridData = this.currentElementRecord.invItemNumberGridData ? this.currentElementRecord.invItemNumberGridData : [];
            let materialRecord = this.customElementMaterialAllocation[this.currentElementRecord.id];
            this.customElementMaterialAllocation[this.currentElementRecord.id] = materialRecord ? materialRecord : [];
            materialRecord = this.customElementMaterialAllocation[this.currentElementRecord.id];
            // selectedRows.forEach(row => {
            //     if (this.currentElementRecord.invItemNumberGridData.findIndex(record => record.imMaterialAllocationPk == row.imMaterialAllocationPk) == -1) {
            //         this.currentElementRecord.invItemNumberGridData.push(row);
            //     }
            // });
            let curDate;
            this.dataService.getCurrentDBTime().then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    curDate = data.data.currentDate;
                    selectedRows.forEach(row => {
                        if (materialRecord.findIndex(record => record.imMaterialAllocationPk == row.imMaterialAllocationPk) == -1) {
                            let warningMessage = "";
                            let flag = false;

                            if (!this.isNullOrEmpty(row.shelfLifeExpirationDate) && new Date(curDate) > new Date(row.shelfLifeExpirationDate)) {
                                warningMessage = this.vari[0].ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                                flag = true;
                            } else if (!this.isNullOrEmpty(row.shelfLifeWipExpirationDate) && new Date(curDate) > new Date(row.shelfLifeWipExpirationDate)) {
                                warningMessage = this.vari[0].ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                                flag = true;
                            } else if (!this.isNullOrEmpty(row.roomTemperatureExpirationDate) && new Date(curDate) > new Date(row.roomTemperatureExpirationDate)) {
                                warningMessage = this.vari[0].ONE_OR_MORE_INVENTORY_ITEM_NUMBER_ROOM_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                                flag = true;
                            }
                            if (flag) {
                                this.tempInventoryGridData = row;
                                if (this.userData.samlUser != true) {
                                    setTimeout(() => {
                                        openMaterialExpirationWarningMessages(this, warningMessage, [ row ]);
                                    }, 0);
                                } else {
                                    this.openMaterialExpirationWarningMessageForSAMLUser(warningMessage, [ row ]);
                                }
                            } else {
                                let lData = JSON.parse(this.currentElementRecord.attributes);
                                if (lData.requireInventoryItems === 'T' && row.preReleaseState === 'T') {
                                    warningMessage = this.vari[0].THE_MATERIAL_ALLOCATED_IS_IN_PRERELEASE_STATE_DO_YOU_WISH_TO_CONTINUE;
                                    warningMessage = warningMessage.replace('%1%', '\n\nInventory Item Number: ' + row.inventoryItemNumber + '\n' +
                                                                    'Part Number: ' + row.partNumber + '\n' +
                                                                    'Inventory Status: ' + row.inventoryStatus);
                                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                        .then(response => {
                                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                                materialRecord.push(row);
                                                this.customeElementDataUpdated();
                                            }
                                        });
                                } else {
                                    materialRecord.push(row);
                                    this.customeElementDataUpdated();
                                }
                            }
                        }
                    });
                }
            });
        }
    }

    initSaveMaterialAllocationCustomData(dataToSave: SnCustomElementDataDTO[], customElementMaterialAllocation, deletedMaterialAllocationList, groupManagementInfo) {
        let deferred = this.$q.defer();
        if (dataToSave) {
            let promises = dataToSave.map(data => {
                if (data.elementId && customElementMaterialAllocation[data.elementId]) {
                    data.ovenAutoclave = data.textValue;
                    if (data.startTime && !data.endTime) {
                        return this.saveMaterialAllocationListForDataSegment(data, customElementMaterialAllocation, deletedMaterialAllocationList);
                    } else if (data.startTime && data.endTime) {
                        this.cureMaterialAllocationRecords(data, customElementMaterialAllocation, deletedMaterialAllocationList);
                    } else {
                        return new Promise((resolve, reject) => {
                            resolve();
                        });
                    }
                } else {
                    return new Promise((resolve, reject) => {
                        resolve();
                    });
                }
            });
            Promise.all(promises).then(data => {
                this.getSavedElementsData(null, groupManagementInfo).then(() => {
                    this.loadUILayout(groupManagementInfo);
                    deferred.resolve();
                });
            });
        } else {
            deferred.resolve();
        }
        return deferred.promise;
    }

    processSaveMaterialAllocationRequest(element: SfeTipQaUiElement, customElementMaterialAllocation, deletedMaterialAllocationList) {
        let uniquePk = [];
        let materialAllocationList = customElementMaterialAllocation ? customElementMaterialAllocation[element.elementId] ? customElementMaterialAllocation[element.elementId] : [] : [];
        let deletedMaterialAllocation = deletedMaterialAllocationList ? deletedMaterialAllocationList[element.elementId] ?  deletedMaterialAllocationList[element.elementId] : null :  null;
        if (deletedMaterialAllocation && deletedMaterialAllocation.length) {
            let imMaterialAllocationPkSet = new Set();
            materialAllocationList.forEach( row => {
                imMaterialAllocationPkSet.add(row.imMaterialAllocationPk);
            });
            deletedMaterialAllocation.forEach(row => {
                if (!imMaterialAllocationPkSet.has(row.imMaterialAllocationPk)) {
                    uniquePk.push(row);
                    imMaterialAllocationPkSet.add(row.imMaterialAllocationPk);
                }
            });
        }
        materialAllocationList.forEach(item => {
            item.shelfLifeExpirationDate = item.shelfLifeExpirationDate ? dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeExpirationDate) : item.shelfLifeExpirationDate;
            item.shelfLifeWipExpirationDate = item.shelfLifeWipExpirationDate ? dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeWipExpirationDate) : item.shelfLifeWipExpirationDate;
        });
        uniquePk.forEach(item => {
            item.shelfLifeExpirationDate = item.shelfLifeExpirationDate ? dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeExpirationDate) : item.shelfLifeExpirationDate;
            item.shelfLifeWipExpirationDate = item.shelfLifeWipExpirationDate ? dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeWipExpirationDate) : item.shelfLifeWipExpirationDate;
        });
        return {
            materialAllocationList,
            "deletedList": uniquePk
        };
    }

    saveMaterialAllocationListForDataSegment(element, customElementMaterialAllocation, deletedMaterialAllocationList): Promise<void> {
        let processedDto: any = this.processSaveMaterialAllocationRequest(element, customElementMaterialAllocation, deletedMaterialAllocationList);
        let params: CureMaterialAllocationRecordRequestDTO = {
            ...processedDto,
            "ovenAutoclave":             element.ovenAutoclave,
            "elementId":                 this.elementIdSn,
            "businessUnit":              this.userData.businessUnit,
            "materialExpirSupOverrides": this.materialExpirSupOverrides
        };
        return firstValueFrom(this.shopFloorExecutionService.saveMaterialAllocationListForDataSegment(params))
            .then(data => {
                if (data.message) {
                    // TODO:
                } else {
                    this.deletedMaterialAllocation[element.id] = [];
                }
            });
    }

    materialAllocationModalClickCancel(): void {
        if (this.fromStartTimeStamp) {
            this.currentElementRecord.dataSource[this.currentElementRecord.bindValue2] = "";
            this.updateTimeDurationFields(this.currentElementRecord);
        }
    }

    cureMaterialAllocationRecords(element, customElementMaterialAllocation, deletedMaterialAllocationList): void {
        let processedDto = this.processSaveMaterialAllocationRequest(element, customElementMaterialAllocation, deletedMaterialAllocationList);
        let params = {
            ...processedDto,
            "ovenAutoclave":             element.ovenAutoclave,
            "elementId":                 this.elementIdSn,
            "businessUnit":              this.userData.businessUnit,
            "materialExpirSupOverrides": this.materialExpirSupOverrides
        };
        this.shopFloorExecutionService.sfeCureMaterialAllocationRecord(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    this.customElementMaterialAllocation[element.elementId] = [];
                }
            });
    }

    canAddDataSegmentInvRecord(element) {
        if (element.dataSource && !this.objectIsEmpty(this.domain.currentSelectedBatch) && this.domain.currentSelectedBatch.batchNumber ) {
            return element.dataSource[element.bindValue2] && this.domain.partNumberRecordWithExtention && this.domain.partNumberRecordWithExtention.cureType == 'Multiple Cure';
        } else {
            return false;
        }
    }

    canDeleteDataSegmentInvRecord(element) {
        let dataGrid = getGridInstance(this.invItemNumberGridContainer + element.elementId);
        if (dataGrid) {
            let selectedRow = dataGrid.getSelectedRowsData();
            return (selectedRow && selectedRow.length && this.domain.partNumberRecordWithExtention && this.domain.partNumberRecordWithExtention.cureType == 'Multiple Cure') &&
                !this.objectIsEmpty(this.domain.currentSelectedBatch) && this.domain.currentSelectedBatch.batchNumber;
        }
        return false;
    }

    deleteDataSegmentInvRecord(element) {
        let dataGrid = getGridInstance(this.invItemNumberGridContainer + element.elementId);
        let selectedRow = dataGrid.getSelectedRowsData()[0];
        if (!this.deletedMaterialAllocation[element.id] || this.deletedMaterialAllocation[element.id].length == 0) {
            this.deletedMaterialAllocation[element.id] = [];
        }
        this.deletedMaterialAllocation[element.id].push(lodash.cloneDeep(selectedRow));
        if (this.promptInvItemNumberGridData.findIndex(row => row.imMaterialAllocationPk == selectedRow.imMaterialAllocationPk) == -1) {
            this.promptInvItemNumberGridData.push(selectedRow);
        }
        // element.invItemNumberGridData = element.invItemNumberGridData.filter(row => row.elementId != selectedRow.elementId);
        this.customElementMaterialAllocation[element.elementId] = this.customElementMaterialAllocation[element.elementId].filter(row => row.elementId != selectedRow.elementId);
        this.customeElementDataUpdated();
    }

    getListInvItemNumberGridConfig(self) {
        if (!self) {
            self = this;
        }
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.shopFloorExecutionService.getInvItemNumberGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady - getListInvItemNumberGridConfig');
            let invItemNumberGridData = e.component.getVisibleRows().map(row => row.data);
            if (invItemNumberGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                } else {
                    e.component.selectRows(this.currentInvItemNumberSelectedRecord, false);
                }
            }
        };
        return gridConfig;
    }


    loadPartNumberRecord(groupManagementInfo) {
        let partNumber = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.partNumber : this.domain.selectedWorkOrderData.partNumber;
        if (!this.isNullOrEmpty(partNumber)) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.shopFloorExecutionService.getItemMaster(params))
                .then(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMessageTcDetail').modal('show');
                    } else {
                        this.domain.partNumberRecordWithExtention = data.itemMaster;
                    }
                });
        }
    }

    submitDataEvent(element) {
        return this.getSpcSetup().then(success => {
            if (!success) {
                let params = {
                    "spcSession": {
                        "workOrder":     this.domain.selectedWorkOrderData.workOrder,
                        "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                        "partNumber":    this.domain.selectedWorkOrderData.partNumber,
                        // partRevision: this.domain.selectedWorkOrderData.partRevision,
                        "machine":       'FROSFE',
                        "businessUnit":  this.userData.businessUnit,
                        // modLinkSn: modLinkSn,
                        "modLinkFrom":   'SFE',
                        "workCenter":    this.domain.selectedWorkOrderData.workCenter
                    },
                    "businessUnit": this.userData.businessUnit,
                    "isNew":        true
                };
                this.shopFloorExecutionService.saveOrUpdateSpcSession(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.openWarningModel();
                    } else {
                        let params1 = {
                            "sessionSn":    data.spcSession.sessionSn,
                            "critSn":       element.spcCritSn,
                            "measure":      element.measure,
                            "endSubgroup":  element.samplesLeft <= 1,
                            "businessUnit": this.userData.businessUnit
                        };
                        this.shopFloorExecutionService.registerSpcNumResult(param1).then(data1 => {
                            if (data1.message) {
                                this.warningMessage = this.vari[0][data1.message] ? this.vari[0][data1.message] : data1.message;
                                this.openWarningModel();
                            } else {
                                if (data1.wecoResult) {
                                    let rulesViolated = [];
                                    if (data1.wecoResult.xbar1OutsideZoneA === 'T' || data1.wecoResult.range1OutsideZoneA === 'T') {
                                        rulesViolated.push(this.vari[0].A_SINGLE_POINT_FALLS_OUTSIDE_THE_3_SIGMA_LIMIT);
                                    }
                                    if (data1.wecoResult.xbar2Of3SuccInZoneA === 'T' || data1.wecoResult.range2Of3SuccInZoneA === 'T') {
                                        rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_A_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                    }
                                    if (data1.wecoResult.xbar4Of5SuccInZoneB === 'T' || data1.wecoResult.range4Of5SuccInZoneB === 'T') {
                                        rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_B_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                    }
                                    if (data1.wecoResult.xbar8SuccInZoneC === 'T' || data1.wecoResult.range8SuccInZoneC === 'T') {
                                        rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                    }
                                    if (data.wecoResult.xbar9SuccInZoneC === 'T' || data.wecoResult.range9SuccInZoneC === 'T') {
                                        rulesViolated.push(this.vari[0].NINE_SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                    }
                                    if (data1.wecoResult.xbar6ConsTrend === 'T' || data1.wecoResult.range6ConsTrend === 'T') {
                                        rulesViolated.push(this.vari[0].SIX_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                    }
                                    if (data1.wecoResult.xbar14ConsAlt === 'T' || data1.wecoResult.range14ConsAlt === 'T') {
                                        rulesViolated.push(this.vari[0].FOURTEEN_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                    }
                                    if (data1.wecoResult.xbar8ConsNotInZoneC === 'T' || data1.wecoResult.range8ConsNotInZoneC === 'T') {
                                        rulesViolated.push(this.vari[0].MORE_CONSECUTIVE_POINTS_OCCURRING_ON_EITHER_SIDE_OF_THE_CENTER_LINE_AND_DO_NOT_ENTER_ZONE_C);
                                    }
                                    if (data1.wecoResult.xbar15ConsInZoneC === 'T' || data1.wecoResult.range15ConsInZoneC === 'T') {
                                        rulesViolated.push(this.vari[0].MORE_CONSECUTIVE_POINTS_OCCURRING_IN_THE_ZONE_C);
                                    }
                                    let rulesViolatedMessage;
                                    if (rulesViolated.length > 0) {
                                        let rulesViolatedText = rulesViolated.join(', ');
                                        if (this.spcSetup.sendShopViolationEmail === 'T' && this.spcSetup.shopEmailRecipient) {
                                            let params_ = {
                                                "loginid":      this.spcSetup.shopEmailRecipient,
                                                "businessUnit": this.userData.businessUnit
                                            };
                                            this.dataService.getLoginIdQueryResult(params_).then(result => result.data).then(data_ => {
                                                if (data_.message) {
                                                    this.warningMessage = data_.message;
                                                    this.openWarningModel();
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
                                                            rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER
                                                                .replace('%1%', rulesViolatedText)
                                                                .replace('%2%', this.spcSetup.shopEmailRecipient)
                                                                .replace('%3%', name);
                                                        } else {
                                                            rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.shopEmailRecipient);
                                                        }
                                                    } else {
                                                        rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.shopEmailRecipient);
                                                    }
                                                    this.warningMessage = rulesViolatedMessage;
                                                    this.openWarningModel();
                                                }
                                            });
                                        } else {
                                            rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION.replace('%1%', rulesViolatedText);
                                            this.warningMessage = rulesViolatedMessage;
                                            this.openWarningModel();
                                        }
                                    }
                                } else {
                                    this.warningMessage = this.vari[0].SPC_NO_CRITERIA;
                                    this.openWarningModel();
                                }
                                element.samplesLeft--;
                            }
                        });
                    }
                });
            }
        });
    }

    openZoomMemoFindForm(element) {
        if (this.witnessAuthenticated) {
            this.zoomElement = element;
            angular.element("#zoomMemo").modal("show");
            openZoomMemoForm(this);
        }
    }

    saveOperationNotesAttachments(attachmentGrp) {
        this.domain.currentOperationInfo.woOperationStepRecord.stepOrderAttachmentGrp = attachmentGrp;
        this.isOperationNotesEdited = true;
    }

    operationNotesUpdated() {
        this.isOperationNotesEdited = true;
    }

    cancelOperationData () {
        cancelAttachmentBars([ this.operationAttachSettings ]).then(() => {
            this.timeout(() => {
                this.restorePreviousAttachMentsOnOperationNoteChangeCancel();
                let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement ? this.domain.selectedGroupManagementWoTabListingRow : null;
                this.getOperationNotesData(groupManagementInfo);
            }, 0);
        });
    }

    restorePreviousAttachMentsOnOperationNoteChangeCancel() {
        let operationStepObj = this.domain.shopDataOpenedFromGroupManagement ? lodash.get(this, "domain.selectedGroupManagementWoTabListingRow", null)
            : lodash.get(this, "domain.currentOperationInfo.woOperationStepRecord", null);

        if (!this.objectIsEmpty(operationStepObj)) {
            operationStepObj.stepOrderAttachmentGrp = this.domain.savedAttachmentGroupForCurrentOpStep;
        }
    }

    saveOperationData() {
        saveAttachmentBars([ this.operationAttachSettings ]).then(() => {
            let operationStepObj = this.domain.shopDataOpenedFromGroupManagement ? this.domain.selectedGroupManagementWoTabListingRow : this.domain.currentOperationInfo.woOperationStepRecord;
            let request = {
                "stepSn":                 operationStepObj.stepSn,
                "text":                   this.domain.operationNotes.text,
                "stepOrderAttachmentGrp": operationStepObj.stepOrderAttachmentGrp,
                "businessUnit":           this.userData.businessUnit
            };
            this.shopFloorExecutionService.updateOperationNotes(request)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        self.$state.go('error', { "data": data.message });
                    } else {
                        this.domain.operationNotes = data;
                        this.domain.setSfeOperationNotesData(data);
                        let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement ? this.domain.selectedGroupManagementWoTabListingRow : null;
                        let failedOpList = this.getIncompleteOperationsList(groupManagementInfo, true);
                        if (!(failedOpList && failedOpList.length > 0)) {
                            this.startOperationIfNotStarted(groupManagementInfo);
                        }
                        this.domain.savedAttachmentGroupForCurrentOpStep = operationStepObj.stepOrderAttachmentGrp;
                        this.isOperationNotesEdited = false;
                        this.addRedBorderToShopDataButton();
                    }
                });
        });
    }

    getTcLowerLevelListForMassDataEntry() {
        let self = this;
        let deferred = this.$q.defer();
        let params = {
            "businessUnit":            this.userData.businessUnit,
            "workOrder":               this.domain.selectedWorkOrderData.workOrder,
            "lowerLevelElementIdList": this.lowerLevelCustomElementIds
        };
        this.tcDetailService.filterTraceableConfiguration(params).then(data => {
            $log.info("getTcLowerLevelList: ", data);
            let message = data.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#sfeWarningMess').modal('show');
            } else {
                this.tcModifiedLowerLevelList = [];
                this.tcLowerLevelList = [];
                this.mapSource = {};
                this.newData = {};
                this.tcDetailService.updateTcDetailData(data.itemList, this);
                this.addCustomElementDataToLowerLevelRecords();
                this.addCustomElementColumnsToLowerLevelGrid();

                for (let item of data.itemList) {
                    this.snUpperLevelMap.set(item.snUpperLevel.ulsn, item.snUpperLevel.ulRev);
                }
                if (this.openingRecordTraceabilityModal) {
                    if (!this.isOperationalizedBom) {
                        this.showCurrentOperationSelected = false;
                    } else {
                        this.showCurrentOperationSelected = true;
                    }
                    this.openingRecordTraceabilityModal = false;
                }
                if (this.tcMultipleWorkOrders && this.tcMultipleWorkOrders.length > 0) {
                    this.loadOpenTraceableConfigurationsForWorkOrders(this.tcMultipleWorkOrders)
                        .then(() => this.handleUpdatedTcLowerLevelList());
                } else {
                    this.handleUpdatedTcLowerLevelList();
                }
                return deferred.resolve([]);
            }
        });
        return deferred.promise;
    }

    handleUpdatedTcLowerLevelList() {
        let self = this;
        this.updateTotalIssuedQuantities();

        self.filterChange(self);
        self.tcGridLoaded = true;
        this.sortTraceableGrid();
        let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
        dataGrid.refresh();
        dataGrid.repaint();

        setTimeout(() => {
            if (this.oldSelectedLower) {
                let visibleLowerList = dataGrid.getVisibleRows().map(row => row.data);
                let index = visibleLowerList.findIndex(row => row.snLowerLevelPk == this.oldSelectedLower.snLowerLevelPk);
                if (index != -1) {
                    dataGrid.selectRowsByIndexes(index);
                }
            }
            self.loadLowerLevelCommentAttachments(dataGrid.getSelectedRowsData()[0]);
        }, 100);
    }

    checkIfTraceableInformationIsSame(lowerRecordA, lowerRecordB) {
        let proipertiesToCheck = [ "lotCode",
            //"llSerialNumber",
            "inventoryItemNumber", ];
        let equal = true;
        proipertiesToCheck.forEach(key => equal = equal && this.areTwoStringEqualAfterDenull(lowerRecordA[key], lowerRecordB[key]));
        return equal;
    }

    areTwoStringEqualAfterDenull(strA, strB) {
        return strA == strB || (this.isNullOrEmptyString(strA) && this.isNullOrEmptyString(strB));
    }

    shouldTreatInventoryAsSingleItem(record) {
        return record.traceByInventoryItemNumber == "T" && record.treatInventoryAsSingleItem == "T";
    }

    checkIfSelectedLowerLevelReocrdsAreAllowedToBeSelected(selectedRows, selectedRowKeys) {
        let allowedSelectedRows = [];
        let deniedSelectedRowsKeys = [];
        if (!this.objectIsEmpty(selectedRows)) {
            let firstRow = selectedRows[0];
            if (this.shouldTreatInventoryAsSingleItem(firstRow)) {
                allowedSelectedRows.push(firstRow);
                deniedSelectedRowsKeys = selectedRowKeys.slice(1);
            } else {
                selectedRows.forEach((row, index) => {
                    if (row.llPartNumber == firstRow.llPartNumber
                        && !this.shouldTreatInventoryAsSingleItem(row)
                        && this.checkIfTraceableInformationIsSame(row, firstRow)) {
                        allowedSelectedRows.push(row);
                    } else {
                        deniedSelectedRowsKeys.push(selectedRowKeys[index]);
                    }
                });
            }
        }
        return {
            allowedSelectedRows,
            deniedSelectedRowsKeys
        };
    }

    getLowerLevelGridConfig(userCanEdit, isSerialized, sendWoMaterialTransactToOracle) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getLowerLevelGridColumns(self, userCanEdit, isSerialized, sendWoMaterialTransactToOracle);
        gridConfig.columnAutoWidth = true;
        gridConfig.keyExpr = "id";
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': 'vm.gridcanedit'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.height = 600;

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
            if (e.currentDeselectedRowKeys[0]) {
                e.component.byKey(e.currentDeselectedRowKeys[0]).then(row => {
                    this.targetRow = row;
                    saveAttachmentBars([ this.lowerLevelAttachSettings ]).then(() => {
                        this.targetRow = null;
                        this.timeout(() => {
                            self.handleOnSelectionChanged(e);
                        }, 0);
                    });
                });
            } else {
                self.handleOnSelectionChanged(e);
            }
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady - getLowerLevelGridConfig', e);
            superOnContentReady(e);
            if (e.selectedRowsData && e.selectedRowsData.length == 0) {
                e.component.selectRowsByIndexes( 0 );
            }
            let row = this.getSelectedRow();
            this.currentLowerRecord = row;

            let filters = e.component.getCombinedFilter(true);
            if (this.tcGridLoaded && (this.isNullOrUndefined(filters) || filters.length == 0)) {
                // TWJ-8497 - By default the "Traceable/Bulk Items Only" switch default to the 'On' position and until the user chooses to turn it off, the switch shall not change
                //this.tiOnly = true;
                this.showTcmItemsOnly = false;
                this.showOpenQuantityOnly = false;
                this.showCurrentOperationSelected = false;
            }
        };
        gridConfig.onEditingStart = (e) => {
            if (e.data.isConfigComplete === 'T') {
                e.cancel = true;
            } else if (e.column && e.column.dataField === "issuedQuantity" && e.data.suppressMatAllocToHost === "F" && self.userData.businessUnitObj.materialTransaction == 'T') {
                e.cancel = true;
            }
            if (self.traceabilityEdited == true && !angular.equals(e.data, this.currentLowerRecord)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'llSerialNumber' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'lotCode' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'heatCode' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'dateCode' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'traceCode' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'inventoryItemNumber' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'container' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'shelfLifeExpiration' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField == 'shelfLifeWipExpiration' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'inventoryItemNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.inventoryItemNumber) {
                            container.append(`${options.data.inventoryItemNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        } else {
                            if (options.data.businessUnit == self.userData.businessUnit && !self.sendWoMaterialTransactToOracle) {
                                container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openItemNumberFindForm('${options.rowIndex}')"></i>`)(self.scope));
                            }
                            if (options.data.traceByInventoryItemNumber === 'T') {
                                container.addClass('tip-required-traceability-blue-background');
                            }
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.inventoryItemNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.sendWoMaterialTransactToOracle) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openItemNumberFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            this.tcDetailService.onEditorPreparing(e);

            if (e.parentType == 'dataRow') {
                if (e.dataField == 'llSerialNumber') {
                    e.editorElement.addClass("uppercase");
                    e.editorOptions.onValueChanged = (args) => {
                        let value = args.value ? args.value.toUpperCase() : '';
                        this.handleLlSerialNumberChange(e.row.data, value);
                        e.row.data.llSerialNumber = value;
                        e.row.data.isModified = true;
                        this.traceabilityEdited = true;
                    };
                } else if (e.dataField == 'lotCode') {
                    e.editorElement.addClass("uppercase");
                    e.editorOptions.onValueChanged = (args) => {
                        let value = args.value ? args.value.toUpperCase() : '';
                        this.handleLotCodeChange(e.row.data, value);
                        e.row.data.lotCode = value;
                        e.row.data.isModified = true;
                        this.traceabilityEdited = true;
                    };
                } else if (e.dataField == 'dateCode') {
                    e.editorElement.addClass("uppercase");
                } else if (e.dataField == 'heatCode') {
                    e.editorElement.addClass("uppercase");
                } else if (e.dataField == 'receiverNumber') {
                    e.editorElement.addClass("uppercase");
                    e.editorOptions.onValueChanged = (args) => {
                        let value = args.value ? args.value.toUpperCase() : '';
                        e.row.data.receiverNumber = value;
                        this.evaluateReceiver(e.row.data);
                    };
                    e.editorOptions.onFocusOut = (args) => {
                        if (this.lowerRecordReturned) {
                            this.evaluateReceiver(e.row.data);
                        }
                    };
                } else if (e.dataField == 'softwareCscName') {
                    e.editorElement.addClass("uppercase");
                } else if (e.dataField == 'softwareVersion') {
                    e.editorElement.addClass("uppercase");
                }
            }
        };
        gridConfig.onRowInserting = (e) => {
            if (e.data.llSerialNumber) {
                e.data.llSerialNumber = e.data.llSerialNumber ? e.data.llSerialNumber.toUpperCase() : null;
            }
            if (e.data.lotCode) {
                e.data.lotCode = e.data.lotCode ? e.data.lotCode.toUpperCase() : null;
            }
            if (e.data.dateCode) {
                e.data.dateCode = e.data.dateCode ? e.data.dateCode.toUpperCase() : null;
            }
            if (e.data.heatCode) {
                e.data.heatCode = e.data.heatCode ? e.data.heatCode.toUpperCase() : null;
            }
            if (e.data.receiverNumber) {
                e.data.receiverNumber = e.data.receiverNumber ? e.data.receiverNumber.toUpperCase() : null;
            }
            if (e.data.softwareCscName) {
                e.data.softwareCscName = e.data.softwareCscName ? e.data.softwareCscName.toUpperCase() : null;
            }
            if (e.data.softwareVersion) {
                e.data.softwareVersion = e.data.softwareVersion ? e.data.softwareVersion.toUpperCase() : null;
            }
        };
        gridConfig.onEditorPrepared = (e) => {
            this.tcDetailService.onEditorPrepared(e);
            // if (e.parentType == 'dataRow' && e.row.isSelected) {
            //     e.rowElement.css('background', 'blue');
            // }
        };
        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            // if (this.newData && this.newData.rowId && this.newData.data && angular.equals(this.newData.rowId, e.oldData.id) && angular.equals(this.newData.data, e.newData)) {
            //     e.cancel = true;
            // } else {
            let tempData = lodash.cloneDeep(e.oldData);
            let keys = Object.keys(e.newData);
            for (let i = 0; i < keys.length; i++) {
                tempData[keys[i]] = e.newData[keys[i]];
            }
            if (!angular.equals(tempData, this.currentLowerRecord)) {
                // for (let column of gridConfig.columns) {
                //     if (column.allowEditing) {
                //         if (column.dataField === 'stepOrder') {
                //             let stepOrder = e.newData.stepOrder;
                //             if (stepOrder === undefined) {
                //                 stepOrder = e.oldData.stepOrder;
                //             }
                //             let stepOrderSub = e.newData.stepOrderSub;
                //             if (stepOrderSub === undefined) {
                //                 stepOrderSub = e.oldData.stepOrderSub;
                //             }
                //             if ((stepOrder || stepOrder === 0) && !stepOrderSub && stepOrderSub !== 0) {
                //                 e.newData.stepOrderSub = 1;
                //             } else if (!stepOrder && stepOrder !== 0) {
                //                 e.newData.stepOrderSub = null;
                //             }
                //         } else if ((!column.dataType || column.dataType === 'string') && column.dataField !== 'buildComment' && column.dataField !== 'whoConfirmed' && column.dataField !== 'whoQaConfirmed' && column.dataField !== 'llPartPlanner' && column.dataField !== 'rawUid' && column.dataField !== 'concatenatedUid') {
                //             if (e.newData[column.dataField]) {
                //                 e.newData[column.dataField] = lodash.upperCase(e.newData[column.dataField]);
                //             }
                //         }
                //     }
                // }
                if (tempData.issuedQuantity != e.oldData.issuedQuantity) {
                    if (!this.issuedQuantityMap.has(e.oldData.id)) {
                        this.issuedQuantityMap.set(e.oldData.id, {
                            "oldIssuedQuantity": e.oldData.issuedQuantity,
                            "lowerRecord":       this.currentLowerRecord
                        });
                    }
                }

                // if (this.tcDetailService.needValidations(e, this.snSetupObj)) {
                // if (ok) {
                this.newData.data = lodash.cloneDeep(e.newData);
                this.newData.rowId = lodash.cloneDeep(e.oldData.id);
                this.tcDetailService.rowUpdating(e, this);
                this.traceabilityEdited = true;
                this.performSnUpperLevelRevValidation();
                // } else {
                //     if ( !e.oldData.isInserted ) {
                //         e.oldData.isModified = true;
                //         this.traceabilityEdited = true;
                //     }
                // }
            }
            // }

            if (e.newData.llSerialNumber) {
                e.newData.llSerialNumber = e.newData.llSerialNumber ? e.newData.llSerialNumber.toUpperCase() : null;
            }
            if (e.newData.lotCode) {
                e.newData.lotCode = e.newData.lotCode ? e.newData.lotCode.toUpperCase() : null;
            }
            if (e.newData.dateCode) {
                e.newData.dateCode = e.newData.dateCode ? e.newData.dateCode.toUpperCase() : null;
            }
            if (e.newData.heatCode) {
                e.newData.heatCode = e.newData.heatCode ? e.newData.heatCode.toUpperCase() : null;
            }
            if (e.newData.receiverNumber) {
                e.newData.receiverNumber = e.newData.receiverNumber ? e.newData.receiverNumber.toUpperCase() : null;
            }
            if (e.newData.softwareCscName) {
                e.newData.softwareCscName = e.newData.softwareCscName ? e.newData.softwareCscName.toUpperCase() : null;
            }
            if (e.newData.softwareVersion) {
                e.newData.softwareVersion = e.newData.softwareVersion ? e.newData.softwareVersion.toUpperCase() : null;
            }
        };
        gridConfig.onRowUpdated = (e) => {
            let rowdata = {};
            e.component.byKey( e.key ).then( result => {
                rowdata = result;
                let promise1 = this.$q.resolve([]);
                let promise2 = this.$q.resolve([]);
                let promise3 = this.$q.resolve([]);
                if (!this.skipDupRowValidation) {
                    if ((rowdata.llSerialNumber) && (rowdata.llSerialNumber.trim())) { //JPC 8/2/16 ID#32909
                        promise1 = this.tcDetailService.checkDoubles(rowdata).then(rtn => {
                            this.tcDetailService.checkDupCount(rtn, rowdata, this);
                        });
                    }
                }
                if (this.llSerialNumberChanged) {
                    promise2 = this.tcDetailService.checkSnChars(rowdata, this.oldLlSerialNumber, this).then(() => {
                        e.component.refresh();
                        e.component.repaint();
                    });
                    this.llSerialNumberChanged = false;
                }
                if (this.llPartNumberChanged) {
                    promise3 = this.tcDetailService.updateTraceByFields(rowdata).then(() => {
                        e.component.refresh();
                        e.component.repaint();
                    });
                    this.llPartNumberChanged = false;
                }
                Promise.all([ promise1, promise2, promise3 ]).then(() => {
                    rowdata.isModified = true;
                    this.traceabilityEdited = true;
                });
            } );
        };

        // gridConfig.onRowRemoved = ( e ) => {
        //     this.traceabilityEdited = true;
        //     e.component.refresh();
        // };

        // gridConfig.onCellPrepared = (options) => {
        //     if (options.row && options.row.data && options.column.dataField == 'shelfLifeExpiration') {
        //         if (options.row.data.traceByShelfLife == 'T') {
        //             options.cellElement.addClass('tip-required-traceability-blue-background');
        //         }
        //     }
        // };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.tcDetailService.onRowClick(e);
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.column && !self.isNullOrEmptyString(e.column.dataField)) {
                if (self.traceabilityEdited == false && !e.component.hasEditData()) {
                    let index = e.component.getVisibleRows().map(x => x.data).indexOf(e.data);
                    e.component.selectRowsByIndexes(index, false);
                } else {
                    e.cancel = true;
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    handleOnSelectionChanged (e) {
        if (e.selectedRowsData.length > 0) {
            this.lowerLevelRowsSelected = true;
            const { allowedSelectedRows, deniedSelectedRowsKeys } = this.checkIfSelectedLowerLevelReocrdsAreAllowedToBeSelected(e.selectedRowsData, e.selectedRowKeys);
            e.component.deselectRows(deniedSelectedRowsKeys);
            let row = allowedSelectedRows[0];
            if (row) {
                this.loadLowerLevelCommentAttachments(row);
                this.configurationComplete = row.isConfigComplete === 'T';
            }
            this.currentLowerRecord = row;
        } else {
            this.lowerLevelRowsSelected = false;
        }
    }

    // openReceiverFindModalFromGrid(idx) {
    //     let datagrid = getGridInstance(this.tcLowerLevelGridContainer);
    //     let key = datagrid.getKeyByRowIndex(idx);
    //     if (!key) {
    //         return;
    //     }
    //     if (self.traceabilityEdited == true && !angular.equals(key, this.currentLowerRecord)) {
    //         return;
    //     }
    //     datagrid.selectRows(key, false);
    //     this.receiverFindFromLowerLevelGrid = true;
    //     this.findFormLoaded.receiver = true;
    //     this.itemKey = key;
    //     angular.element("#receiverQuery").modal("show");
    //     this.$timeout(() => {
    //         openReceiverFindForm(this);
    //     }, 0);
    // }

    // receiverFindFormGridClickOK(selectedRow) {
    //     if (selectedRow && selectedRow.receiverNum) {
    //         if (this.receiverFindFromLowerLevelGrid) {
    //             let old = this.itemKey.receiverNumber;
    //             if ( old != selectedRow.receiverNumber ) {
    //                 this.itemKey.receiverNumber = selectedRow.receiverNum;
    //                 this.itemKey.isModified = true;
    //                 this.receiverFindFromLowerLevelGrid = false;
    //                 this.traceabilityEdited = true;
    //                 this.abortRefresh = true;
    //                 this.evaluateReceiver();
    //             }
    //         }
    //     }
    // }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.tcLowerLevelGridContainer);
        return rows[0];
    }

    refreshTcGrid() {
        this.timeout( () => {
            let tcllGrid = getGridInstance(this.tcLowerLevelGridContainer);
            if (tcllGrid) {
                tcllGrid.columnOption("ulSerialNumber", "visible", this.isSerialized);
                tcllGrid.columnOption("ulLotCode", "visible", !this.isSerialized);
                if (this.abortRefresh) {
                    this.abortRefresh = false;
                } else {
                    tcllGrid.refresh();
                }
            }
        }, 0);
    }

    clickRecordTraceability () {
        this.traceabilityEdited = false;
        this.recordTraceabilityIsApplyClicked = false;
        this.scope.$digest();
    }

    clickYesTracability () {
        let selectedRowData = this.getSelectedRow();

        if ( this.warningMessageYesNo.includes( this.vari[0].HEAT_CODE ) ) {
            selectedRowData.validateHeatCode = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].DATE_CODE ) ) {
            selectedRowData.validateDateCode = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].TRACE_CODE ) ) {
            selectedRowData.validateTraceCode = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].LOT_CODE ) ) {
            selectedRowData.validateLotCode = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].WORK_ORDER ) ) {
            selectedRowData.validateWorkOrder = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].SERIAL_NUMBER ) ) {
            selectedRowData.validateSerialNumber = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].PART_NUMBER ) ) {
            selectedRowData.validatePartNumber = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].RECEIVER_NUMBER ) ) {
            selectedRowData.validateReceiverNumber = false;
        }
    }

    clickNoTracability () {
        let selectedRowData = this.getSelectedRow();

        if ( this.warningMessageYesNo.includes( this.vari[0].HEAT_CODE ) ) {
            selectedRowData.heatCode = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].DATE_CODE ) ) {
            selectedRowData.dateCode = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].TRACE_CODE ) ) {
            selectedRowData.traceCode = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].LOT_CODE ) ) {
            this.handleLotCodeChange(selectedRowData, '');
            selectedRowData.lotCode = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].WORK_ORDER ) ) {
            selectedRowData.workOrder = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].SERIAL_NUMBER ) ) {
            this.handleLlSerialNumberChange(selectedRowData, '');
            selectedRowData.llSerialNumber = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].PART_NUMBER ) ) {
            selectedRowData.llPartNumber = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].RECEIVER_NUMBER ) ) {
            selectedRowData.receiverNumber = "";
            this.clearTraceability(selectedRowData, true);
        }
    }

    clickApplyChanges(fromTransactMaterial) {
        this.prepareIssuedQuantityChanges().then(success => {
            if (!success) {
                return;
            }
            this.applyIssuedQuantityChanges().then(() => {
                let snUpperLevelRevisionMismatch = false;
                for (let row of this.tcLowerLevelList) {
                    if (this.snUpperLevelMap.has(row.llUlsn) && this.snUpperLevelMap.get(row.llUlsn) != row.ulRev) {
                        snUpperLevelRevisionMismatch = true;
                        break;
                    }
                }
                if (snUpperLevelRevisionMismatch) {
                    this.messageDialogBoxService.show(this.getVariMessage("CONFIG_HAS_BEEN_UPDATED_WARN"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }

                for (let row of this.tcLowerLevelList) {
                    row.validateSerialNumber = row.traceBySerialNumber == 'T';
                }
                this.tcDetailService.validateChanges(false, this).then(result => { //mob 7/15/16 #32909
                    if (result) {
                        this.recordTraceabilityIsApplyClicked = false;
                        if (!this.massDataEntry) {
                            $log.info("clickApplyChanges");
                            this.tcOldLowerLevelList = this.tcLowerLevelList.slice(0);
                            this.tcModifiedLowerLevelList = [];
                            for (let row of this.tcLowerLevelList) {
                                let lowerLevelRow = this.tcDetailService.convertRow(row, row.isDeleted, row.isModified, row.isInserted);
                                lowerLevelRow.customElementDataMap = this.getUpdatedCustomElementData(row);
                                this.tcModifiedLowerLevelList.push(lowerLevelRow);
                            }
                        }
                        this.updateRows(fromTransactMaterial);
                        this.traceabilityEdited = false;
                        this.recordTraceabilityIsApplyClicked = false;
                        this.domain.tcLowerLevelDataChanged = true;
                        this.startOperationIfNotStarted();
                        this.issuedQuantityMap.clear();
                    }
                });
                // else{
                //      this.warningMessage = "An error occured while saving changes.";
                //      angular.element('#sfeWarningMess').modal('show');
                // }
            });
        });
    }

    

}
