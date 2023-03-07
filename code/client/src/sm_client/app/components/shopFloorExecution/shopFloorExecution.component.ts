import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ShopFloorExecutionCommonController, TRANSPARENT_IMAGE } from './shopFloorExecutionCommon.controller';
import { NotificationService } from '../../common/notification/notification.svc';
import tcDetailService from '../traceableConfiguration/tcDetail/tcDetail.svc';
import { ShopFloorExecutionService } from "./shopFloorExecution.service";
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, ITEM_MASTER_HOLD, MESSAGE_DIALOG_BOX } from "../common/enums-angular";
import $log from 'hlog';
import { openTabFunction, showModal } from '../../utils/htmlComponentUtils';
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
import { ShopFloorWorkOrderItem, ShopFloorWorkOrderStep } from './shopFloorExecution.types';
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
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import ItemMasterControl from '../codeMaintenance/itemMaster/itemMasterControl/itemMasterControl.controller';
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
    skillLevelInfoGridData: any[] = [];
    serialNumbersGridData: any[] = [];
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
    allowSupervisorOverride: boolean = true;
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
    opValidateSkillFor: string = "";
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
    isValidationNeededOnStepSelectionChanged: boolean = true;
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
    customDataCaptureInstView: TipQaUiElement[];
    stepOrderChangeNotification: boolean;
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
    timeLapseWarningResponseData: TimeLapseWarningDataResponseDTO;
    currentTimeLapseWarneBatchIndex: number;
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
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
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
                        if (data.stepOrderChangeNotification) {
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
                                this.stepOrderChangeNotification = true;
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

    setQuickQueryEntry(val: boolean): void {
        this.domain.quickQueryEntry = val;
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

    getClockState(alternateId?: string, specificStepData?: any): Promise<void> {
        if (alternateId) {
            let params: SFEClockRequestDTO = {
                "loginId":      alternateId,
                "businessUnit": this.userData.businessUnit
            };
            this.domain.clockStatePromise = firstValueFrom(this.shopFloorExecutionService.getSfeClockState(params)).then(data => {
                $log.info('getClockState: ', data);
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    this.witnessClockState = data.clock;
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
            }
            this.domain.clockStatePromise = this.actuallyGetSfeClockState(params);
        }
        return this.domain.clockStatePromise;
    }

    actuallyGetSfeClockState(params: SFEClockRequestDTO): Promise<void> {
        return firstValueFrom(this.shopFloorExecutionService.getSfeClockState(params)).then(data => {
            $log.info('getClockState: ', data);
            if (data.message) {
                this.showWarningMessageOk(data.message);
            } else {
                let sfeClockState = data.clock;
                if (sfeClockState && sfeClockState.transactType == 'O') {
                    this.domain.assignedSerialNumbers = [];
                    this.clockOnActive = false;
                }
                if (sfeClockState && sfeClockState.transactType == 'I') {
                    this.clockOnActive = true;
                }
            }
        });
    }

    setWorkOrderToWIPIfStatusIsREL(groupManagementInfo?: any): void {
        let workOrderData = this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData : groupManagementInfo;
        let wipParams: GetWorkOrderOperationStepsForMassUpdateRequestDTO = {
            "workOrder":    workOrderData.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.changeWorkOrderStatusToWIPIfRel(wipParams).then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (workOrderData.workOrderStatus == 'REL') {
                        workOrderData.workOrderStatus = 'WIP';
                    }
                }
            });
    }

    qeQueryBegin(fromDashboard: boolean = false, dashboardParams: any = {}): void {
        $log.info("qeQueryBegin");

        if (this.domain.customElementsUpdated || this.domain.isBatchRecordEdited) {
            this.showSaveCancelChangesWarningMessage();
            return;
        }
        this.setQuickQueryEntry(true);
        this.domain.selectedWorkOrderData = {};
        this.domain.clearRevisionChangeWarningData();
        this.QEValue = this.getQEValueForQuery(fromDashboard, dashboardParams);
        this.domain.current.showRouteOperations = fromDashboard ? true : this.domain.current.showRouteOperations;
        //clearing originalOperationGridData list to fix a bug.
        //operations list would not clear when selecting a query with no operations
        this.setOriginalOperationGridData();
        if (this.QEValue || fromDashboard) {
            // add item to the MRU list
            this.addQEMRUEntry(this.QEValue);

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
            let op = "2";
            let curType = this.domain.getQueryType();
            switch (this.domain.QEChoice) {
                case "SN":
                    params.queryType = "SFE_WO";
                    tempCondition.columnValue = 178;
                    tempCondition.operationValue = op;
                    tempCondition.criteriaValue = [ this.QEValue ];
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
                    tempCondition.criteriaValue = [ this.QEValue ];
                    if (curType !== "SFE_WO") {
                        this.domain.setQueryType("SFE_WO");
                        this.saveSessionVars();
                    }
                    break;
                case "LO":
                    params.queryType = "SFE_TI";
                    tempCondition.columnValue = 195;
                    tempCondition.operationValue = op;
                    tempCondition.criteriaValue = [ this.QEValue ];
                    if (curType !== "SFE_TI") {
                        this.domain.setQueryType("SFE_TI");
                        this.saveSessionVars();
                    }
                    break;
                case "NO":
                    params.queryType = "SFE_TI";
                    tempCondition.columnValue = 198;
                    tempCondition.operationValue = op;
                    tempCondition.criteriaValue = [ this.QEValue ];
                    if (curType !== "SFE_TI") {
                        this.domain.setQueryType("SFE_TI");
                        this.saveSessionVars();
                    }
                    break;
                case "WO":
                    params.queryType = "SFE_WO";
                    tempCondition.columnValue = 165;
                    tempCondition.operationValue = op;
                    tempCondition.criteriaValue = [ this.QEValue ];
                    if (curType !== "SFE_WO") {
                        this.domain.setQueryType("SFE_WO");
                        this.saveSessionVars();
                    }
                    break;
                case 'PLN':
                    params.queryType = 'SFE_WO';
                    tempCondition.columnValue = 832;
                    tempCondition.operationValue = op;
                    tempCondition.criteriaValue = [ this.QEValue ];
                    if ('SFE_WO' !== curType) {
                        this.domain.setQueryType('SFE_WO');
                        this.saveSessionVars();
                    } break;

                case 'PLR':
                    params.queryType = 'SFE_WO';
                    tempCondition.columnValue = 833;
                    tempCondition.operationValue = op;
                    tempCondition.criteriaValue = [ this.QEValue ];
                    if ('SFE_WO' !== curType) {
                        this.domain.setQueryType('SFE_WO');
                        this.saveSessionVars();
                    }
                    break;
                case 'LC':
                    params.queryType = 'SFE_WO';
                    tempCondition.columnValue = 892;
                    tempCondition.operationValue = op;
                    tempCondition.criteriaValue = [ this.QEValue ];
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
                default:
                    return;
            }
            let q = {
                "conditions": crit
            };
            //Add other modules with Active status here &&
            params.conditions = JSON.stringify(q);
            this.domain.listQuery.loadFunction(params);
            $('#sfe_list').trigger('click');
        } else {
            if (this.domain.current.lastQuery) {
                // sfeList.refreshData
                this.domain.listQuery.refreshFunction();
                $('#sfe_list').trigger('click');
            }
        }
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
                default:
                    break;
            }
        }
    }

    disableOpStepHeaderButtons(listOfOperationStep: any, selectedRowList: any): void {
        this.domain.readonlyOpSteps = false;
        this.domain.readonlyGroupOpStep = false;
        if (!selectedRowList || !selectedRowList[0]) {
            return;
        }
        let selectedRow = selectedRowList[0];

        this.domain.readonlyOpSteps = this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED' && (this.domain.selectedWorkOrderData.holdStepOrder < selectedRow.stepOrder
            || (this.domain.selectedWorkOrderData.holdStepOrder == selectedRow.stepOrder && this.domain.selectedWorkOrderData.holdStepOrderSub <= selectedRow.stepOrderSub));

        this.domain.readonlyGroupOpStep = (this.domain.stepsToDisable && this.domain.stepsToDisable.includes(selectedRow.stepSn));

        if (this.isNull(selectedRow.alternateGrp) || selectedRow.operationStatus == 'C' || selectedRow.operationStatus == 'S' || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep) {
            return;
        }
        listOfOperationStep.forEach( (opStep) => {
            if (opStep.alternateGrp == selectedRow.alternateGrp &&
                (opStep.operationStatus == 'C' || opStep.operationStatus == 'S')
                && opStep.stepOrder != selectedRow.stepOrder) {
                this.domain.readonlyOpSteps = true;
            }
        });
    }

    opListGetGridConfig(): TipGridConfig<ShopFloorWorkOrderStep> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.opGridController); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getOpListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };

        gridConfig.scrolling.columnRenderingMode = 'virtual';

        gridConfig.height = function() {
            return window.innerHeight / 1.35;
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.keyExpr = 'stepSn';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady - opListGetGridConfig', e);
            superOnContentReady(e);
            if (this.domain.originalOperationGridData.length > 0) {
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
            $log.info('onSelectionChanged', e);
            this.domain.isMultipleOperationStepSelected = e.selectedRowsData.length > 1;
            if (e.selectedRowKeys.length == 1 && e.selectedRowKeys[0] != lodash.get(this, "domain.currentOperationInfo.woOperationStepRecord.stepSn", null)) {
                this.setCurrentOperation( e.selectedRowsData[0], this);
                this.disableOpStepHeaderButtons(this.domain.originalOperationGridData, e.selectedRowsData);
            }
            let warningMessage;
            if (!this.isValidationNeededOnStepSelectionChanged) {
                this.isValidationNeededOnStepSelectionChanged = true;
            } else if (this.domain.isMultipleOperationStepSelected && (warningMessage = this.getWarningMessageForInvalidStepSelection(e.selectedRowsData)) != "") {
                this.isValidationNeededOnStepSelectionChanged = false;
                let selectedOrDeselectedStep;
                if (e.currentDeselectedRowKeys.length) {
                    selectedOrDeselectedStep = this.domain.originalOperationGridData.find(step => step.stepSn == e.currentDeselectedRowKeys[0]);
                    e.component.selectRows(e.currentDeselectedRowKeys, true);
                } else if (e.currentSelectedRowKeys.length) {
                    selectedOrDeselectedStep = this.domain.originalOperationGridData.find(step => step.stepSn == e.currentSelectedRowKeys[0]);
                    e.component.deselectRows(e.currentSelectedRowKeys);
                }
                this.showWarningForInvalidStepSelection(selectedOrDeselectedStep, warningMessage);
            }
            // self.domain.clear();
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };
        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == "data") {
                if (this.domain.stepsToColor) {
                    let index = this.domain.stepsToColor.findIndex(row => (row.stepOrder === e.data.stepOrder && row.stepOrderSub === e.data.stepOrderSub));
                    if (index > -1) {
                        e.rowElement.classList.add('tip-light-red-background');
                    }
                }
                if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED'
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
        gridConfig.stateStoring = this.domain.opGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.domain.opGridHelper.getToolBarConfig(gridConfig.columns);
        
        return gridConfig;
    }

    changeSelectedOpRow(selectedRow: ShopFloorWorkOrderStep) {
        $log.info("changeSelectedOpRow enter");
        if (this.domain.originalOperationGridData) {
            // TODO Migration: use grid instance
            let dataGrid = getGridInstance(this.domain.opGridController);
            if (dataGrid) {
                var keys = dataGrid.getSelectedRowKeys();
                //Select only if currently not selected
                if ( keys && keys[0] && selectedRow.stepSn == keys[0]) {
                    //Do nothing
                } else {
                    dataGrid.selectRows(selectedRow.stepSn, false);
                }
                // this.initiatePlanRevisionChangeWarning(this.domain.selectedWorkOrderData, selectedRow);
            }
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

    saveSessionVars(): void {
        let QEChoice = this.domain.QEChoice;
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
        $log.info("SessionVars save obj:", params);
        this.shopFloorExecutionService.saveSFSessionVars(params).subscribe(result => {
            if (result.message) {
                this.showWarningMessageOk(result.message);
            }
        });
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

    isCurrentSelectedWorkOrderInProcessOfChangeEvent(workOrderData?) {
        if (this.objectIsEmpty(workOrderData)) {
            workOrderData = lodash.get(this, "domain.selectedWorkOrderData", null);
        }
        return workOrderData && workOrderData.planApprovalStatus != "APPROVED";
    }

    getChangeEventNumberForFetchingSpecInst(workOrderData) {
        if (this.objectIsEmpty(workOrderData)) {
            workOrderData = lodash.get(this, "domain.selectedWorkOrderData", null);
        }
        let changeEventNum = lodash.get(workOrderData, "changeEventNum", 0);
        return this.isCurrentSelectedWorkOrderInProcessOfChangeEvent(workOrderData) ? changeEventNum - 1 : changeEventNum;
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
            self.allShopToolsGridData = data.data.sfeToolUsage ? data.data.sfeToolUsage : [];
            self.critReqToolListingData = data.data.requiredToolsList ? data.data.requiredToolsList : [];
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

            if (this.stepOrderChangeNotification) {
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

    populateStepsToColorForGroups() {
        if (this.domain.completeGroupListingData && this.domain.completeGroupListingData.length > 0) {
            let self = this;
            let listFilteredByWO = self.domain.completeGroupListingData.filter(function (wo) {
                return ((!self.domain.selectedWorkOrderData.workOrder || wo.workOrder == self.domain.selectedWorkOrderData.workOrder) && wo.groupStatus == "O");
            });
            let mappedOpListGroupedNotCompleted = listFilteredByWO.map(row => ({ "stepOrder": row.stepOrder, "stepOrderSub": row.stepOrderSub }));
            self.domain.stepsToColorGroups.push(...mappedOpListGroupedNotCompleted);
            for (let i = 0; i < listFilteredByWO.length; i++) {
                self.domain.stepsToDisable.push(listFilteredByWO[i].stepSn);
            }
            self.refreshSfeOperationQuickGrid();
        }
    }

    openWarningModel() {
        angular.element("#warningModalParent").modal("show");
    }

    setLowestWoOpSelected(operationsList, thisScope) {
        $log.info("setLowestWoOpSelected enter");
        let self = thisScope;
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
            self.setSfeOperationQuickGridData(self.domain.originalOperationGridData);
            self.setCurrentOperation(rowToBeSelected, self);
        } else if (self.$state.current.name.includes('app.shopfloorexecution.sfetraceableconfiguration')) {
            self.$state.go('app.shopfloorexecution.sfelist');
        }
    }

    refreshMultiClockState() {
        if (this.domain.currentOperationInfo.woOperationStepRecord) {
            this.updateSfeClockStateForCurrentSelectedOperationStep(this.domain.currentOperationInfo.woOperationStepRecord, this);
        }
    }

    updateSfeClockStateForCurrentSelectedOperationStep(currentSelectedRow, self) {
        if (currentSelectedRow) {
            let params =  {};
            params.loginId = self.userData.loginId;
            params.businessUnit = self.userData.businessUnit;
            params.workOrder = currentSelectedRow.workOrder;
            params.operationCode = currentSelectedRow.operationCode;
            params.stepOrder = currentSelectedRow.stepOrder ? currentSelectedRow.stepOrder : 0;
            params.stepOrderSub = currentSelectedRow.stepOrderSub ? currentSelectedRow.stepOrderSub : 0;

            self.dataService.getSfeClockState(params).then(data => {
                $log.info('getClockState: ', data);
                if (data.data.message) {
                    self.domain.sfeClockState = null;
                    self.warningMessage = data.data.message;
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    self.domain.sfeClockState = data.data.clock;
                }
            });
        }
    }

    async setCurrentOperation(selectedRow, self) {
        $log.info("setCurrentOperation enter");
        let changedRecord = false;
        if (self.domain.currentOperationInfo.woOperationStepRecord) {
            if (self.domain.currentOperationInfo.woOperationStepRecord.gworkOrderOperStepsPk != selectedRow.gworkOrderOperStepsPk) {
                changedRecord = true;
            }
        } else {
            changedRecord = true;
        }
        self.updateSfeClockStateForCurrentSelectedOperationStep(selectedRow, self);
        self.domain.currentOperationInfo = {};
        self.domain.currentOperationInfo.isOperationEditable = false;
        self.domain.currentOperationInfo.isOperationReadOnly = false;
        self.domain.currentOperationInfo.isOperationNotesReadOnly = false;
        self.domain.currentOperationInfo.hasBeenOverridden = false;
        self.domain.currentOperationInfo.operation = {};
        self.domain.currentOperationInfo.woOperationStepRecord = selectedRow;
        if (!this.domain.completingMultipleSteps) {
            self.getWorkOrderSerialNumbers(null, true);
            if (!self.domain.fromSfeInstruction) {
                self.getOperationNotesData();
            }
        }
        self.domain.eligibleForPerformingReverse = false;
        self.domain.setSfeInstructionData(null);
        self.domain.opChngEventBroadcastedFromOpSelChange = false;

        this.initiatePlanRevisionChangeWarning(this.domain.selectedWorkOrderData, this.domain.currentOperationInfo.woOperationStepRecord);

        let dataGrid = getGridInstance(this.domain.sfeOperationQuickGridContainer);
        dataGrid.selectRows(this.domain.currentOperationInfo.woOperationStepRecord.stepSn, false);
        this.setFocusToBarcodeInput("barCodeInput");

        if (this.domain.fromSfeInstruction && !this.domain.opChngEventBroadcastedFromOpSelChange) {
            this.scope.$broadcast('OPERATION_CHANGED');
            this.domain.opChngEventBroadcastedFromOpSelChange = true;
        }
        this.dataService.setCurrentOperationInfo(this.domain.currentOperationInfo);

        return self.performValidationForSelectedRow(selectedRow, self).then(hasSkill => {
            //Per new requirment we need to check for prior operation completion by serial number
            // if(hasSkill) {
            //     if(this.priorStepOrdersIncomplete()) {
            //         self.sfeViewOnly = true;
            //         self.domain.sfeViewOnly = self.sfeViewOnly;
            //     } else {
            //         self.sfeViewOnly = self.hasViewOnlyAccess();
            //         self.domain.sfeViewOnly = self.sfeViewOnly;
            //     }
            // }
            if (changedRecord) {
                let currentName = self.$state.current.name;
                if (!currentName.includes('sfelist') &&
                    !currentName.includes('sfeoperations') &&
                    !currentName.includes('sfeinstructions') &&
                    !currentName.includes('sfetraceableconfiguration') &&
                    !currentName.includes('sfeorderstatus') &&
                    !currentName.includes('sfetransactions')) {
                    //38416: As per JMW take user to instruction screen
                    self.$state.go('app.shopfloorexecution.sfeinstructions');
                    // if (selectedRow.launchExternalType == 'I') {
                    //     self.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectlist');
                    // } else if (selectedRow.launchExternalType == 'N') {
                    //     self.$state.go('app.shopfloorexecution.sfenonconformance.sfenclist');
                    // } else if (selectedRow.launchExternalType == 'S') {
                    //     self.$state.go('app.shopfloorexecution.sfetestinspect.sfetestinspectlist');
                    // }
                }
            }
            return hasSkill;
        });
    }

    enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow, parentScope) {
        $log.info("enableDisableSubmenuElementsBasedOnSelectedRow");
        let self = parentScope;

        if (!angular.equals(selectedRow, {})) {
            let isNotAlt = (selectedRow.launchExternalType == "N");
            let isNotCls = (selectedRow.operationStatus != "C");

            self.enableCompletion(self, isNotAlt && isNotCls && self.domain.canInitiateOp && self.canCompleteOp
                && self.domain.woIsActive);
            self.enableClockOn(self, isNotAlt && isNotCls && self.domain.canInitiateOp && self.domain.woIsActive);
            self.enableShopData(self, self.domain.canInitiateOp && self.domain.woIsActive);
            self.enableSerialNumbers(self, self.domain.woIsActive);
            self.enableViewTime(self);
            switch ( selectedRow.launchExternalType ) {
                case "S":
                case "I":
                    self.completionsVisible = false;
                    break;
                case "N":
                default:
                    self.completionsVisible = (self.domain.sfePwAdmin && self.domain.sfePwAdmin.shopFloorManufacturing == 'T');
                    break;
            }
        }
    }

    performValidationForSelectedRow(selectedRow, parentScope, fromSfeList) {
        $log.info("performValidationForSelectedRow");
        let self = parentScope;
        let self1 = this;
        return self.validateUserSkillLevel(selectedRow, null).then(data => {
            if (this.isNullOrEmpty(data.message)) {
                self.domain.disableReverseFunction = data.disableReverseButton;
                self.domain.eligibleForPerformingReverse = data.eligibleForPerformingReverse;
                self.domain.currentOperationInfo.operation = data.operationRecord;
                if ((self.domain.currentOperationInfo.hasBeenOverridden && self.domain.currentOperationInfo.woOperationStepRecord.stepOrder == selectedRow.stepOrder && self.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub == selectedRow.stepOrderSub && self.domain.currentOperationInfo.woOperationStepRecord.operationCode == selectedRow.operationCode) || data.hasSkills) {
                    //process
                    self.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow, self);
                    self.domain.currentOperationInfo.isOperationEditable = (selectedRow.operationStatus != "C" && self.domain.selectedWorkOrderData.rstatus != "I" && !self.checkWorkOrderNotOpen(self.domain.selectedWorkOrderData));
                    self.domain.currentOperationInfo.isOperationReadOnly = (selectedRow.operationStatus == "C" || self.domain.selectedWorkOrderData.rstatus == "I" || self.checkWorkOrderNotOpen(self.domain.selectedWorkOrderData)
                        || selectedRow.isStepReversedFromComplete == "T");
                    self.domain.currentOperationInfo.isOperationNotesReadOnly = selectedRow.operationStatus == "C" || self.domain.selectedWorkOrderData.rstatus == "I"
                        || self.checkWorkOrderNotOpen(self.domain.selectedWorkOrderData);
                    if (!self.domain.opChngEventBroadcastedFromOpSelChange) {
                        self1.scope.$broadcast('OPERATION_CHANGED');
                        self.domain.opChngEventBroadcastedFromOpSelChange = true;
                    }
                    $log.info("setCurrentOperation exit");
                    return true;
                } else {
                    self.domain.currentOperationInfo.hasBeenOverridden = false;
                    self.warningMessage = self.vari[0].USER_DOESNOT_HAVE_SKILL_LEVEL_FOR_OPERATION; //Override functionality here will be chnaged in different task
                    self.domain.currentOperationInfo.isOperationEditable = false;
                    self.domain.currentOperationInfo.isOperationReadOnly = false;
                    self.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                    self.domain.userHasSkill = false;
                    self.disableSubMenu(self, true);
                    if (!self.$state.current.name.includes('sfelist')) {
                        if (this.userData.samlUser != true) {
                            self.openSkillLevelModal(data, self, 'USER', fromSfeList);
                        } else if (this.userData.samlUser === true && (!this.materialExpirSupOverrideFlag || this.materialExpirSupOverrideFlag === false)) {
                            // check skill already override for current user by supervisor
                            console.log("Check skill level");
                            this.skillLevelOverrideListData = [];
                            let params = {
                                "modLinkFrom":   "SN",
                                "modLinkPk":     this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                                "overriddenFor": this.userData.loginId,
                                "businessUnit":  this.userData.businessUnit,
                            };
                            this.dataService.checkSkillOverride(params).then(skillData => {
                                if (skillData.data.message) {
                                    self.warningMessage = this.vari[0][skillData.data.message] ? this.vari[0][skillData.data.message] : skillData.data.message;
                                    angular.element("#warningModalParent").modal("show");
                                } else {
                                    this.skillLevelOverrideListData = skillData.data.gSkillLevelOverrideList;
                                    if (this.skillLevelOverrideListData && this.skillLevelOverrideListData.length > 0) {
                                        // After authenticate
                                        let overrideComments;
                                        if (this.skillLevelOverrideListData[0].overrideMtsn) {
                                            let params1 = {
                                                "moduleType":   "G",
                                                "rStatus":      "A",
                                                "mtsn":         this.skillLevelOverrideListData[0].overrideMtsn,
                                                "businessUnit": this.skillLevelOverrideListData[0].businessUnit
                                            };
                                            this.dataService.getMemoText(params1).then(data => {
                                                overrideComments = data.data.text;
                                            });
                                        }
                                        this.timeout(() => {
                                            self.domain.currentOperationInfo.isOperationEditable = true;
                                            self.domain.currentOperationInfo.isOperationReadOnly = false;
                                            self.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                                            self.domain.currentOperationInfo.hasBeenOverridden = true;
                                            self.domain.currentOperationInfo.overrideComments = overrideComments;
                                            self.domain.currentOperationInfo.overrideAttachmentGrp = this.skillLevelOverrideListData[0].overrideAttachmentGrp;
                                            self.domain.userHasSkill = true;
                                            this.enableDisableSubmenuElementsBasedOnSelectedRow(this.domain.currentOperationInfo.woOperationStepRecord, this);
                                        }, 300);
                                    } else {
                                        console.log("Open Modal");
                                        self.openSkillLevelModal(data, self, 'USER', fromSfeList);
                                    }
                                }
                            });
                        }
                    }
                    if (!self.domain.opChngEventBroadcastedFromOpSelChange) {
                        self1.scope.$broadcast('OPERATION_CHANGED');
                        self.domain.opChngEventBroadcastedFromOpSelChange = true;
                    }
                    $log.info("setCurrentOperation exit");
                    return false;
                }
            }
            //moved because returns were causing this to never be reached
            // self.scope.$broadcast( 'OPERATION_CHANGED' );
            // $log.info( "setCurrentOperation exit" );
        });
    }

    validateUserSkillLevel(selectedOperationRow, groupManagementInfo) {
        let userSkillLevelValidationParams = this.prepareParamsForValidatingUSerSkillLevelForOperation(selectedOperationRow, groupManagementInfo);
        return this.shopFloorExecutionService.validateUserSkillLevelForOperation(userSkillLevelValidationParams).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.userHasSkill = true;
            }
            return data;
        });
    }

    prepareParamsForValidatingUSerSkillLevelForOperation(selectedOperationRow, groupManagementInfo) {
        let selectedWorkOrderData;
        let operationPk;

        if (!this.objectIsEmpty(groupManagementInfo)) {
            selectedOperationRow = lodash.cloneDeep(groupManagementInfo);
            selectedWorkOrderData = lodash.cloneDeep(groupManagementInfo);
            operationPk = selectedOperationRow.gOperationPk;
        } else {
            selectedWorkOrderData = lodash.get(this, "domain.selectedWorkOrderData", {});
            operationPk = selectedOperationRow.goperationPk;
        }

        let userSkillLevelValidationParams = {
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

    openSkillLevelModal(data, thisScope, validFor, fromSfeList) {
        thisScope.skillLevelWarning = this.vari[0].USER_DOESNOT_HAVE_SKILL_LEVEL_FOR_OPERATION;
        thisScope.skillLevelWarning = thisScope.skillLevelWarning.replace("%1%", data.operationRecord.operationCode);
        if (fromSfeList) {
            angular.element("#skillLevelModalSfeList").modal("show");
        } else {
            angular.element("#skillLevelModal").modal("show");
        }
        thisScope.skillLevelInfoGridData = [];
        this.opValidateSkillFor = validFor;
        this.allowSupervisorOverride = true;
        for (let skillLevelAccessInfo = 0; skillLevelAccessInfo < data.userRequiredSkillLevelAccessInfo.length ; skillLevelAccessInfo++) {
            if (data.userRequiredSkillLevelAccessInfo[skillLevelAccessInfo].allowSupervisorOverride == 'F') {
                this.allowSupervisorOverride = false;
                break;
            }
        }
        if (data.userRequiredSkillLevelAccessInfo) {
            thisScope.skillLevelInfoGridData = data.userRequiredSkillLevelAccessInfo;
        }
        thisScope.skillLevelInfoGridConfig = this.getSkillLevelGridConfigs();
    }

    getSkillLevelGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSkillLevelInfoGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        return gridConfig;
    }

    getSkillLevelInfoGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   lang.SKILL_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'skillCurrent',
                "caption":   lang.SKILL_CURRENT
            },
            {
                "alignment": 'center',
                "dataField": 'hasSkillObtained',
                "caption":   lang.OBTAINED
            },
            {
                "alignment": 'center',
                "dataField": 'hasSkillExpired',
                "caption":   lang.EXPIRED
            },
            {
                "alignment": 'center',
                "dataField": 'dateExpired',
                "dataType":  'date',
                "caption":   lang.DATE_EXPIRED
            }
        ];
        return columns;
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

    cancelClickedFromWarnModal() {
        this.materialAllocationList = {};
        this.materialExpirSupOverrideFlag = false;
        this.overrideInv = false;
        if (this.expirationWarningFromMaterialAllocationLoad) {
            this.okShopDataCollection();
        }
        if (this.currentElement) {
            this.currentElement.disableStartTime = true;
        }
    }

    openMaterialExpirSupervisorOverrideModal() {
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
            window.localStorage.setItem('validateSuperviseOverride', false);
            window.localStorage.setItem('moduleName', 'SFE_MAT_ALLOC_SUPERVISOR_OVERRIDE');
            if (this.tempInventoryGridData) {
                window.localStorage.setItem('inventoryItemNumberSfeMatAlloc', this.tempInventoryGridData.inventoryItemNumber);
            }
            window.open("../saml/login", '_blank');
            $('#newuserDetectMessage').modal('show');
        } else {
            angular.element("#supervisorOverride").modal("show");
            $("#loginIdInput").trigger("focus");
            if (!this.isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        }
    }

    openSupervisorOverrideModal() {
        this.errorMessageShow = false;
        this.supervisorLoginId = this.userData.supervisor;
        this.supervisorPassword = "";
        this.overrideComments = "";
        this.supervisorAuthenticateSuccess = false;
        this.skillLevelResultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder = false;
        this.materialExpirSupOverrideFlag = false;
        angular.element("#skillLevelModal").modal("hide");
        if (this.userData.samlUser === true) {
            // To open SAML login window for supervisor authentication SAML User
            console.log ("Open SSO Login");
            window.localStorage.setItem('modLinkFrom', 'SN');
            window.localStorage.setItem('modLinkPk', this.domain.currentOperationInfo.woOperationStepRecord.stepSn);
            window.localStorage.setItem('supervisorLoginId', this.supervisorLoginId);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', true);
            window.localStorage.setItem('overConsumptionAuthorizationFromTransactionModal', false);
            window.localStorage.setItem('overConsumptionWarningDetail',  null);
            window.localStorage.setItem('moduleName', 'SFE_SUPERVISOR_OVERRIDE');
            window.open("../saml/login", '_blank');
            $('#newuserDetectMessage').modal('show');
        } else {
            angular.element("#supervisorOverride").modal("show");
            $("#loginIdInput").trigger("focus");
            if (!this.isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        }
    }

    validateSupervisor(scope = this, validateSuperviseOverride ) {
        if (scope.supervisorLoginId && scope.supervisorPassword) {
            let params = {
                "loginId":                   scope.supervisorLoginId,
                "password":                  scope.supervisorPassword,
                "validateSuperviseOverride": validateSuperviseOverride
            };
            scope.dataService.supervisorAuthenticate(params).then(data => {
                if (scope.materialExpirSupOverrideFlag === true) {
                    if (data.data.message == "INVALID_LOGIN_PASS") {
                        scope.authenticateWarningMessage = scope.vari[0].INVALID_LOGINID_PASSWORD;
                        scope.errorMessageShow = true;
                    } else if (data.data.message == "CONTACT_SYSTEM_ADMIN") {
                        scope.authenticateWarningMessage = scope.vari[0].CONTACT_SYSTEM_ADMIN;
                        scope.errorMessageShow = true;
                    } else if (data.data.message == "USER_NOT_AUTH_TO_SKILL_LEVEL_OVERRIDE") {
                        scope.authenticateWarningMessage = scope.vari[0].INVALID_LOGIN_FOR_OVERRIDE;
                        scope.errorMessageShow = true;
                    } else if (data.data.message === "USER_NOT_AUTH_TO_SUPERVISOR_OVERRIDE") {
                        scope.authenticateWarningMessage = scope.vari[0].USER_NOT_AUTH_TO_SUPERVISOR_OVERRIDE;
                        scope.errorMessageShow = true;
                    } else if (data.data.message) {
                        scope.authenticateWarningMessage = data.data.message;
                        scope.errorMessageShow = true;
                    } else {
                        scope.errorMessageShow = false;
                        scope.supervisorAuthenticateSuccess = true;
                        scope.dataSegmentResultsAttachSettings.isViewOnly = false;
                        scope.skillLevelResultsAttachSettings.isViewOnly = false;
                    }
                } else {
                    if (data.data.message == "INVALID_LOGIN_PASS") {
                        scope.authenticateWarningMessage = scope.vari[0].INVALID_LOGIN_FOR_OVERRIDE;
                        scope.errorMessageShow = true;
                    } else if (data.data.message == "CONTACT_SYSTEM_ADMIN") {
                        scope.authenticateWarningMessage = scope.vari[0].CONTACT_SYSTEM_ADMIN;
                        scope.errorMessageShow = true;
                    } else if (data.data.message) {
                        scope.authenticateWarningMessage = data.data.message;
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
            if (!scope.isNullOrEmptyString(scope.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        }
    }

    performOverride() {
        let self = this;
        if (this.overrideComments && (!this.materialExpirSupOverrideFlag || this.materialExpirSupOverrideFlag === false)) {
            saveAttachmentBars([ this.skillLevelResultsAttachSettings ]).then(() => {
                let params = {
                    "modLinkFrom":           "SN",
                    "modLinkPk":             this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                    "overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
                    "whoApproved":           this.supervisorLoginId,
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              this.overrideComments
                };
                this.dataService.saveSkillOverride(params).then(data => {
                    if (data.data.message) {
                        self.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element("#warningModalParent").modal("show");
                    } else {
                        if (this.overConsumptionAuthorizationFromTransactionModal) {
                            angular.element("#transactMaterialModal").modal("hide");
                            angular.element("#supervisorOverride").modal("hide");
                            this.overConsumptionAuthorizationFromTransactionModal = false;
                            if (this.resumeIssuedQuantity) {
                                this.resumeIssuedQuantity(true);
                            } else {
                                this.calculateTransaction(this.issuedQuantityValidation);
                            }
                        } else {
                            self.domain.currentOperationInfo.isOperationEditable = true;
                            self.domain.currentOperationInfo.isOperationReadOnly = false;
                            self.domain.currentOperationInfo.isOperationNotesReadOnly = false;
                            self.domain.currentOperationInfo.hasBeenOverridden = true;
                            self.domain.currentOperationInfo.overrideComments = self.overrideComments;
                            self.domain.currentOperationInfo.overrideAttachmentGrp = self.skillLevelResultsAttachSettings.attachmentGrp;
                            self.domain.userHasSkill = true;
                            self.drawRedBorder = false;
                            this.enableDisableSubmenuElementsBasedOnSelectedRow(this.domain.currentOperationInfo.woOperationStepRecord, this);
                            angular.element("#supervisorOverride").modal("hide");
                            this.warningMessage = this.vari[0].AUTHENTICATION_SUCCESSFUL;
                            angular.element('#warningModalParent').modal('show');
                        }
                    }
                });
            });
        } else if (this.overrideComments && this.materialExpirSupOverrideFlag === true) {
            saveAttachmentBars([ this.skillLevelResultsAttachSettings ]).then(() => {
                this.dataService.getCurrentDBTime().then(data => {
                    if (data.data.message) {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let params = {
                            "modLinkFrom":           "SFE_MAT_ALLOC",
                            "overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
                            "whoApproved":           this.supervisorLoginId,
                            "overriddenFor":         this.userData.loginId,
                            "businessUnit":          this.userData.businessUnit,
                            "comments":              this.overrideComments,
                            "workOrder":             this.domain.selectedWorkOrderData.workOrder,
                            "inventoryItemNumber":   this.tempInventoryGridData.inventoryItemNumber,
                            "dateApproved":          data.data.currentDate
                        };
                        this.materialExpirSupOverrides.push(params);
                        if (!this.expirationWarningFromMaterialAllocationLoad) {
                            let lData = JSON.parse(this.currentElementRecord.attributes);
                            if (lData.requireInventoryItems === 'T' && this.tempInventoryGridData.preReleaseState === 'T') {
                                let warningMessage = this.vari[0].THE_MATERIAL_ALLOCATED_IS_IN_PRERELEASE_STATE_DO_YOU_WISH_TO_CONTINUE;
                                warningMessage = warningMessage.replace('%1%', '\n\nInventory Item Number: ' + this.tempInventoryGridData.inventoryItemNumber + '\n' +
                                                                        'Part Number: ' + this.tempInventoryGridData.partNumber + '\n' +
                                                                        'Inventory Status: ' + this.tempInventoryGridData.inventoryStatus);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.addMaterialToCustomElement();
                                        }
                                    });
                            } else {
                                this.addMaterialToCustomElement();
                            }
                        }

                        this.drawRedBorder = false;
                        this.materialExpirSupOverrideFlag = false;
                        angular.element("#supervisorOverride").modal("hide");
                        this.continueTransaction();
                    }
                });
            });
        } else {
            this.drawRedBorder = true;
            angular.element("#supervisorOverride").modal("hide");
            this.warningMessage = this.vari[0].SUPPERVISOR_COMMENT_WARNING;
            angular.element("#warningModalParent").modal("show");
        }
    }

    warningClickOk() {
        angular.element("#warningModalParent").modal("hide");
        if (this.warningMessage == this.vari[0].SUPPERVISOR_COMMENT_WARNING) {
            angular.element("#supervisorOverride").modal("show");
        } else if (this.warningMessage == this.vari[0].QTY_TO_COMPLETE_CANNOT_BE_BLANK_ZERO) {
            this.showPartialCompleteModal();
        } else if (this.warningMessage && (this.warningMessage.indexOf("cannot be greater than the remaining Work Order") !== -1)) {
            this.showPartialCompleteModal();
        } else if (this.warningMessage == this.vari[0].NO_ROUTING_EXISTS_FOR_WORK_ORDER && this.getQuickQueryEntry() && (this.domain.current.gridData.length == 1)) {
            angular.element('#qeInput').focus();
            this.setQuickQueryEntry(false);
        }
    }

    openSerialNumbersModal() {
        this.hasDestroyedSerial = false;
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let params = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getAssignedSerialNumbersForWorkOrder(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#warningModalParent").modal("show");
                } else {
                    angular.element("#serialNumbersModal").modal("show");
                    this.setFocusToBarcodeInput("barCodeInputSerialModal");
                    if (data.data.assignedSerialNumberList) {
                        this.serialNumbersGridData = data.data.assignedSerialNumberList;
                    }
                    this.serialNumbersGridConfig = this.getSerialNumbersGridConfigs();
                }
            });
        } else {
            angular.element("#serialNumbersModal").modal("show");
            this.setFocusToBarcodeInput("barCodeInputSerialModal");
            this.serialNumbersGridData = [];
            this.serialNumbersGridConfig = this.getSerialNumbersGridConfigs();
        }
        this.canCreateConfig = false;
    }

    // Allow user to click & view current Part Hold details
    viewItemMasterControl() {
        checkItemMasterControl(this, this.partNumber, null, true);
    }

    getSerialNumbersGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSerialNumbersGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onSelectionChanged = ( selectedRows ) => {
            this.canCreateConfig = this.canCreateConfiguration( selectedRows.selectedRowsData );
            if (selectedRows.length > 0) {
                this.productIdentReport.labelOption = "S";
                this.productIdentReport.optionDisabled = false;
            } else {
                this.productIdentReport.labelOption = "Q";
                this.productIdentReport.optionDisabled = true;
            }
        };
        return gridConfig;
    }

    getSerialNumbersGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment":          'center',
                "dataField":          'configCreated',
                "caption":            lang.CONFIG_CREATED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.configCreated == 'T' || data.configCreated == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'serialNum',
                "caption":      lang.ASSIGNED_SERIAL_NUMBERS,
                "cellTemplate": function (container, options) {
                    if (options.data.isScrapped) {
                        container.addClass('tip-red-background');
                        self.hasDestroyedSerial = true;
                    }
                    container[0].innerText = options.data.serialNum ? options.data.serialNum : "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment":          'center',
                "dataField":          'labelPrinted',
                "caption":            lang.LABEL_PRINTED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.labelPrinted == 'T' || data.labelPrinted == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang.ITEM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'custSerialNumber',
                "caption":   lang.CUSTOMER_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'assetId',
                "caption":   lang.ASSET_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractLine',
                "caption":   lang.CONTRACT_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang.LOCATION_CODE
            },
        ];
        return columns;
    }

    //Show View Clocked Time model
    getViewTimeData() {
        this.viewTimeGridConfig = this.getViewTimeGridConfig();
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let params = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getSfeClock(params)
                .then(data => {
                    $log.info('get sfepwadmin: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element("#warningModalParent").modal("show");
                    } else {
                        angular.element("#viewClockedTime").modal("show");
                        this.setFocusToBarcodeInput("barCodeInputViewTimeModal");
                        if (data.data.sfeClockList) {
                            this.originalViewTimeGridData = data.data.sfeClockList;
                        } else {
                            this.originalViewTimeGridData = [];
                        }
                        this.viewTimeGridData = angular.copy(this.originalViewTimeGridData);
                        if (this.domain.showCurrentStepOrderOnlySelected) {
                            this.filterTimeGridData();
                        }

                        var dataGrid = getGridInstance(this.viewTimeGridContainer);
                        setTimeout(function () {
                            dataGrid.refresh();
                        }, 300);
                    }
                });
        } else {
            angular.element("#viewClockedTime").modal("show");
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

    clockOff(fromGroupManagement, groupManagementInfo) {
        let self = this;
        return runClockOff(this.userData.loginId, this.domain, this, fromGroupManagement, groupManagementInfo).then(result => {
            $log.info("clockOff: ", result);
            if (result.clockedOff) {
                if (result.userId == self.userData.loginId) {
                    self.getClockState();
                } else {
                    self.getClockState(result.userId);
                }
            }
        });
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

    getSfeRequiredToolListingGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSfeRequiredToolListingGridColumns(self.vari[0]);
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'req_satisfied') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.req_satisfied) {
                            container.append(self.$compile(`<i class="glyphicon glyphicon-ok
                         noMargin " style="color:green"></i>`)(self.scope));
                        } else {
                            container.append(self.$compile(`<i class=" glyphicon glyphicon-remove
                            noMargin " style="color:red"></i>`)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.height = 300;
        return gridConfig;
    }

    getSfeRequiredToolListingGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'req_satisfied',
                "caption":   lang.REQ_SATISFIED
            } ];
        return columns;
    }getPieceLevelElementsGridConfig(self) {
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
                this.oldData = angular.copy(this.currentSelectedPieceRecord);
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

    deactivateCustomDataValueForCurrentBatch(serialNumberList) {
        if (!this.domain.currentBatchSerialNumbers || this.domain.currentBatchSerialNumbers.length === 0) {
            return;
        }
        let currentSerialNumbers = this.domain.currentBatchSerialNumbers.map(row => row.serialnum);
        let serialNumbersToDelete = currentSerialNumbers.filter(item => !serialNumberList.includes(item));
        if (this.pieceLevelElementsGridData && serialNumbersToDelete.length > 0) {
            this.pieceLevelDataToDelete = this.pieceLevelElementsGridData.filter(row => serialNumbersToDelete.includes(row.serialNum));
        }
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
                this.domain.currentSelectedBatch = angular.copy(this.domain.batchList[this.domain.currentSelectedBatchIndex]);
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

    reqToolSatisfied() {
        this.normalizeAllReqAsset();
        if (this.shopToolsGridData.length > 0 && this.reqToolListingData.length > 0) {
            this.compareToolNumAndAssetNum();
        }
    }

    normalizeAllReqAsset() {
        this.reqToolListingData.forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNum() {
        for (let item of this.shopToolsGridData) {
            let flag = false;
            for (let item2 of this.reqToolListingData) {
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

    compareToolFamilyAndAssetFamily(element) {
        for (let item of this.reqToolListingData) {
            if (element.toolFamily != null && element.toolFamily == item.assetName && item.assetType === 'F' && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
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
                    self.domain.currentOperationInfo.woOperationStepRecord = angular.copy(e.component.getSelectedRowsData(0)[0]);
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

    getAllOpForGroupCompletion(groupManagementInfo) {
        if (!this.domain.isStepInfoListForGroupCreationWoSpecific) {
            let stepCandidateDetailsForSpecificWo = this.findWorkOrderSpecificGroupStepCandidate(groupManagementInfo.workOrder);
            let allStepsForWo = [];
            if (lodash.size(stepCandidateDetailsForSpecificWo) > 0) {
                allStepsForWo = stepCandidateDetailsForSpecificWo[0].allStepsInWo;
            }
            groupManagementInfo.allOpStepsForWo = allStepsForWo;
            return Promise.resolve();
        }
        let params = {
            "workOrder":     groupManagementInfo.workOrder,
            "routeRev":      groupManagementInfo.routeRev,
            "businessUnit":  this.userData.businessUnit,
            "allowQueryLbu": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint == 'T' && this.userData.businessUnitObj.buIsMasterBu == 'T' ? 'T' : 'F',
            "partNumber":    groupManagementInfo.partNumber,
            "planNumber":    groupManagementInfo.planNumber,
            "planRevision":  groupManagementInfo.planRevision
        };
        return this.dataService.getOperationsList(params).then(data => {
            groupManagementInfo.allOpStepsForWo = data.data.workOrderOperationsList;
        });
    }

    validateToleranceLevelForDataSegment(snTransHistSn, groupManagementInfo, completeAll) {
        let batches =  [];
        if (completeAll && this.domain.batchList && this.domain.batchList.length >  0) {
            batches = angular.copy(this.domain.batchList);
        } else if (!completeAll) {
            if (!this.objectIsEmpty(groupManagementInfo)) {
                let batch = {
                    "sfeBatchRecordsPk": groupManagementInfo.sfeBatchRecordsPk,
                    "revision":          groupManagementInfo.batchRevision,
                    "status":            groupManagementInfo.status,
                    "quantity":          groupManagementInfo.quantity,
                    "snsn":              groupManagementInfo.minStepSn,
                    "batchNumber":       groupManagementInfo.batchNumber
                };
                batches.push(batch);
            } else if (!this.objectIsEmpty(this.domain.currentSelectedBatch)) {
                batches.push(this.domain.currentSelectedBatch);
            }
        }

        this.failedValidationList = [];
        let promiseList = [];
        if (this.customDataCaptureView && this.customDataCaptureView.length > 0) {
            for (let i = 0 ; i < this.customDataCaptureView.length; i++) {
                batches.forEach(batchRecord => {
                    let customElementDataFromDb = this.customElementsDataFromDb;
                    let customElement = this.customDataCaptureView[i];
                    this.updateView(customElementDataFromDb, null, batchRecord, true, groupManagementInfo);
                    if (this.enableCustomDataCapture) {
                        this.validateTolerance(customElement, snTransHistSn, groupManagementInfo, batchRecord, customElementDataFromDb, promiseList);
                    }
                });
            }
        }
        if (this.customDataCaptureInstView && this.customDataCaptureInstView.length > 0) {
            for (let i = 0 ; i < this.customDataCaptureInstView.length; i++) {
                batches.forEach(batchRecord => {
                    let customElementDataFromDb = this.customElementsDataFromDb;
                    let customElement = this.customDataCaptureInstView[i];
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

    validateTolerance(customElement,  snTransHistSn, groupManagementInfo, batchRecord, customElementDataFromDb, promiseList) {
        let validated = true;
        let promise = null;
        switch (customElement.elementType) {
            case 'number':
                validated = this.numberFieldToleranceValidate(customElement, this.customElementData);
                break;
            case 'timeControlled':
                validated = this.timeControlledToleranceValidate(customElement, this.customElementData);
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
                validated = this.timeLapseToleranceValidation(customElement, this.customElementData);
                break;
            default:
                break;
        }
        if (!validated) {
            this.failedValidationList.push({ customElement, batchRecord });
        }
    }

    showNextDataSegmentWarning() {
        if (this.failedValidationList.length == 0) {
            this.continueOperationCompletion();
        } else {
            this.elementToOverride = this.failedValidationList[0];
            this.failedValidationList.shift();
            if (this.elementToOverride.customElement.toleranceValidation === 'P') {
                let warningMessage = this.vari[0].PREVENT_ACCEPTABLE_TOLERANCE_MESSAGE;
                let replaceString = "for Data Segment " + this.elementToOverride.customElement.label + "(Batch No " + this.elementToOverride.batchRecord.batchNumber + ")";
                warningMessage = warningMessage.replace("(%1%)", replaceString);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    angular.element("#supervisorOverrideForDataSegment").modal("show");
                });
            } else if (this.elementToOverride.customElement.toleranceValidation === 'M') {
                let warningMessage = this.vari[0].WARN_ACCEPTABLE_TOLERANCE_MESSAGE;
                let replaceString = "for Data Segment " + this.elementToOverride.customElement.label + "(Batch No " + this.elementToOverride.batchRecord.batchNumber + ")";
                warningMessage = warningMessage.replace("(%1%)", replaceString);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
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

    timeLapseToleranceValidation(customElement, customElementData) {
        let endDate = customElementData[customElement.bindValue];
        let completionDate = customElement.dateTimeRow.completionDate;
        let timlapseDurtion = this.getTimeLapseDuration(endDate, completionDate);
        if (timlapseDurtion < 1) {
            timlapseDurtion = 1;
        }
        let timeLapseGridData = this.timeLapseInfoGridDataCollection[customElement.bindValue];
        let validated = true;
        timeLapseGridData.forEach(timeLapseRow => {
            let minTolerance = timeLapseRow.minDuration;
            let maxTolerance = timeLapseRow.maxDuration;
            validated = validated && this.validateToleranceLevel(timlapseDurtion, minTolerance, maxTolerance);
        });
        return validated;
    }

    spcDataEntryToleranceValidation(customElement, customElementDataFromDb, batchRecord) {
        let toleranceMin = customElement.minimum;
        let toleranceMax = customElement.maximum;
        let customElementData = customElementDataFromDb.find(data => data.elementId == customElement.elementId && data.batchNumber == batchRecord.batchNumber);
        if (customElementData && customElementData.textMtsn) {
            return this.getMemoTextByMtsn(customElementData.textMtsn).then(data => {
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
            });
        } else {
            return new Promise((resolve, reject) => {
                resolve();
            });
        }
    }

    customDataToleranceValidation(customElement, snTransHistSn, groupManagementInfo, batchRecord) {
        let params = {
            "snsn":            this.elementIdSn,
            "businessUnit":    this.userData.businessUnit,
            "elementId":       customElement.id,
            "snTransHistSnsn": snTransHistSn,
            "batchNumber":     batchRecord.batchNumber
        };
        if (groupManagementInfo) {
            params.snsn = groupManagementInfo.minStepSn;
        }
        return this.dataService.getCustomDataCalcRunTimeDataForSn(params).then(data => {
            let validated = true;
            if (data.data.customData && data.data.customData.customDataCalc) {
                let customDataCalc = JSON.parse(data.data.customData.customDataCalc);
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

    clearPartialCompleteModalFlags() {
        this.isFromPartialComplete = false;
        this.selectedOps = null;
        this.isSerializedPartialComplete = false;
        this.tempSerialNumbers = [];
        this.tempAssignedSerialNumbers = [];
    }

    storeTempSNsForPartialCompleteModal() {
        this.tempSerialNumbers = lodash.cloneDeep(this.domain.serialNumbers);
        this.tempAssignedSerialNumbers = lodash.cloneDeep(this.domain.assignedSerialNumbers);
    }

    callAllocateSerialNumbers() {
        if (this.isFromPartialComplete) {
            this.isSerializedPartialComplete = true;
            let selectedOpts = $('#assignedSerial option');
            this.selectedOps = [];
            if (selectedOpts && selectedOpts.length > 0) {
                for (let i = 0; i < selectedOpts.length; i++) {
                    this.selectedOps.push(selectedOpts[i].value);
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

    checkForDispositions(assignedSerialNumbers, completeAll, groupManagementInfo) {
        /*eslint-disable*/
        //Skip the check for failed disposition because we already have disposition details with serials
        // let params = {
        //     "partNumber":   this.domain.selectedWorkOrderData.partNumber,
        //     "businessUnit": this.userData.businessUnit,
        //     "serialList":   assignedSerialNumbers
        // };
        // this.dataService.getSerialDispositionFail(params).then(data => {
        //     if (data.data.message) {
        //         this.warningMessage = data.data.message;
        //         angular.element("#warningModalParent").modal("show");
        //     } else {
        //         this.serialDispList = data.data.serialList;
                // if (this.serialDispList && this.serialDispList.length > 0) {
                //     this.warningMessage = this.vari[0].NO_USE_SERIALS.replace("%1%", this.serialDispList.toString());
                //     angular.element("#dispSerialMessModal").modal("show");
                // } else {
                    let launchExternalType = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.operation.launchExternalType : groupManagementInfo.launchExternalType;
                    let reqSfeWitness = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness : groupManagementInfo.reqSfeWitness;
                    if (launchExternalType == 'N') {
                        if (reqSfeWitness == 'N') {
                            this.updateCompletionQuantities(assignedSerialNumbers, completeAll, groupManagementInfo);
                        } else {
                            this.checkForWitnesses(assignedSerialNumbers, completeAll, groupManagementInfo);
                        }
                    } else {
                        this.updateCompletionQuantities(assignedSerialNumbers, completeAll, groupManagementInfo);
                    }
                // }
        //     }
        // });
        /*eslint-enable*/
    }

    checkForWitnesses(assignedSerialNumbers, completeAll, groupManagementInfo) {
        let currentOp = this.domain.currentOperationInfo;
        this.tempCompleteWitnessSerials = assignedSerialNumbers;
        let params = {
            "workOrder":          this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "businessUnit":       this.userData.businessUnit,
            "operationCode":      this.objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
            "stepOrder":          this.objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
            "stepOrderSub":       this.objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
            "serialNums":         assignedSerialNumbers,
            "quantity":           this.witnessQuantity,
            "witnessId":          this.witnessLoginId,
            "witnessCommentMtsn": this.witnessCommentAttachSettings.attachmentGrp,
            "witnessComments":    this.witnessComments
        };
        this.dataService.getOpNonWitnessedAsssignedSN(params).then(data => {
            if (data.data.message) {
                this.warningMessage = message;
                angular.element("#baseWitnessWarnModal").modal("show");
                this.resolveSingleStepCompletionPromise(false);
            } else if (data.data.serialList.length > 0) {
                let reqSfeWitness = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness : groupManagementInfo.reqSfeWitness;
                let a = data.data.serialList;
                let notWitnessWarnList = '';
                for (var serialNum in data.data.serialList) {
                    notWitnessWarnList += data.data.serialList[serialNum] + "\n";
                }
                if (reqSfeWitness == 'M') {
                    this.warningMessage = this.vari[0].NOT_WITNESSED_SN_WARN;
                    this.warningMessage = this.warningMessage.replace("%1%", notWitnessWarnList);
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, "failed", this.warningMessage, false);
                        this.fromGroupManagement = true;
                        this.completeGroupRow = groupManagementInfo;
                    } else {
                        angular.element("#notWitnessedSnWarn").modal("show");
                    }
                } else if (reqSfeWitness == 'P') {
                    this.warningMessage = this.vari[0].NOT_WITNESSED_SN_PREV;
                    this.warningMessage = this.warningMessage.replace("%1%", notWitnessWarnList);
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, "failed", this.warningMessage, true);
                    } else {
                        angular.element("#notWitnessedSnPrev").modal("show");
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

    notWitnessedWarnContinue() {
        if (this.fromGroupManagement && this.completeGroupRow) {
            this.updateCompletionQuantities(this.tempCompleteWitnessSerials, false, this.completeGroupRow);
        }
        this.updateCompletionQuantities(this.tempCompleteWitnessSerials);
    }

    notWitnesWarnNotContinue() {
        if (this.fromGroupManagement && this.completeGroupRow) {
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

    hideCompletePartialModal() {
        if (this.enableCustomDataCapture || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            angular.element("#sfeCompletePartialBatchSelctionPrompt").modal("hide");
        } else {
            angular.element("#partialCompletionModal").modal("hide");
        }
        this.clearPartialCompleteModalFlags();
    }

    continueOperationCompletion() {
        let workOrderOperationStep = this.operationComletionObject.workOrderOperationStep;
        let groupManagementInfo = this.operationComletionObject.groupManagementInfo;
        let completeAll = this.operationComletionObject.completeAll;
        let serialNumberList = this.operationComletionObject.serialNumberList;
        this.failedMatAllocs = null;
        if (workOrderOperationStep.operationStatus === 'C') {
            this.submitAllSpcData().then(() => {
                let gridData = this.objectIsEmpty(groupManagementInfo) ? this.domain.originalOperationGridData : groupManagementInfo.allOpStepsForWo;
                if (this.domain.workOrderSerializable && this.isLastStep(workOrderOperationStep, gridData) && !this.isStepAlreadyReversedFromComplete) {
                    this.materialAllocationCureValidation(workOrderOperationStep, serialNumberList).then(() => {
                        if (this.failedMatAllocs != null && this.failedMatAllocs.length > 0) {
                            let warningMessage = this.getVariMessage("ONE_OR_MAT_ALLOC_HAS_NOT_BEEN_CURED");
                            if (groupManagementInfo && !this.objectIsEmpty(groupManagementInfo)) {
                                this.checkForGroupCompletionDeferResolve(groupManagementInfo, "failed", warningMessage, false);
                            } else {
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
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

    actuallyUpdateCompletionQuantities(workOrderOperationStep, serialNumberList, completeAll, groupManagementInfo) {
        let currentOperationStep;
        let batchNumber = null;
        let groupNumber = null;
        if (!this.objectIsEmpty(groupManagementInfo)) {
            currentOperationStep = groupManagementInfo.allOpStepsForWo.find(record => record.operationCode == groupManagementInfo.operationCode && record.stepOrder == groupManagementInfo.stepOrder && record.stepOrderSub == groupManagementInfo.stepOrderSub);
            batchNumber = groupManagementInfo.batchNumber;
            groupNumber = groupManagementInfo.groupNumber;
        } else {
            currentOperationStep = this.domain.currentOperationInfo.woOperationStepRecord;
            batchNumber = !completeAll ? (!this.objectIsEmpty(this.domain.currentSelectedBatch) && !this.isNullOrEmpty (this.domain.currentSelectedBatch.batchNumber)) ? this.domain.currentSelectedBatch.batchNumber : null : null;
        }
        let params = {
            "workOrderOperationStep": workOrderOperationStep,
            "currentWoOperationStep": currentOperationStep,
            "nextWoOperationStep":    this.getNextWoOperationRecord(groupManagementInfo),
            "serializedWorkOrder":    (serialNumberList && serialNumberList.length > 0) ? true : false,
            "serialNumbers":          serialNumberList ? serialNumberList : [],
            "customElementsData":     this.customElementsDataFromDb,
            "routeRev":               this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.routeRev : groupManagementInfo.routeRev,
            "planNumber":             this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.planNumber : groupManagementInfo.planNumber,
            "planRevision":           this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.planRevision : groupManagementInfo.planRevision,
            "batchNumber":            batchNumber,
            "allocationToCure":       this.failedMatAllocs,
            "groupNumber":            groupNumber,
            "completionQty":          !this.isNullOrEmptyZeroAsNotNull(this.completionQty) ? this.completionQty : 0,
            "scrapQty":               this.domain.scrapQty
        };
        console.log("updating completion QTY:", params);
        this.shopFloorExecutionService.updateCompletionQuantities(params).then(data => {
            let completeOperationEndTime = new Date();
            $log.info("Complete operation ends at " + completeOperationEndTime);
            let operationCompletionTakenTime = (completeOperationEndTime - this.completeOperationStartTime) / 1000;
            $log.info("complete operation takes " + Math.abs(operationCompletionTakenTime) + " seconds");
            this.clearTemporaryFlagsUsedForOpCompletion();
            console.log("qty completion response:", data);
            if (data.data.message == "NOT_SAVED") {
                this.warningMessage = "NOT_SAVED";
                angular.element("#warningModalParent").modal("show");
                //reload operation list if warning exists
                this.resolveSingleStepCompletionPromise(false);
                this.loadWoOperationsList(this.domain.selectedWorkOrderData, this, false, false, true);
            } else if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#warningModalParent").modal("show");
                //reload operation list if warning exists
                this.resolveSingleStepCompletionPromise(false);
                this.loadWoOperationsList(this.domain.selectedWorkOrderData, this, false, false, true);
            } else {
                if (data.data.isWorkOrderComplete == true) {
                    let msg;
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        msg = this.getVariMessage("ALL_OPERATIONS_ARE_NOW_COMPLETE_FOR_WORK_ORDER_DO_YOU_WANT_TO_UPDATE_THE_WORK_ORDER_STATUS_TO_COMPLETE");
                        msg = msg.replace("%1%", groupManagementInfo.workOrder);
                    } else {
                        msg = this.getVariMessage("ALL_OPERATIONS_ARE_NOW_COMPLETE_DO_YOU_WANT_TO_UPDATE_THE_WORK_ORDER_STATUS_TO_COMPLETE");
                    }
                    this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then( response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                let woParams = {
                                    "orderNum":     this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
                                    "businessUnit": this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.businessUnit : groupManagementInfo.businessUnit
                                };
                                this.dataService.woCloseValidation(woParams).then(result => {
                                    $log.info("woCloseValidation: ", result);
                                    let data = result.data;
                                    if (data.canClose == "Y") {
                                        this.workOrderCompleteFunction(params, groupManagementInfo);
                                    } else {
                                        let resultCombined = data.results.join('\n');
                                        $log.info("woCloseValidation: " + data.message);
                                        $log.info(resultCombined);
                                        this.messageDialogBoxService.show(resultCombined, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                            // nothing to do
                                        });
                                    }
                                });
                            }
                        });
                } else {
                    this.setWorkOrderToWIPIfStatusIsREL(groupManagementInfo);
                }
                if (!this.objectIsEmpty(groupManagementInfo)) {
                    this.getUserPreference().then(() => {
                        if (this.ClockOffCompletingSFEOP) {
                            this.getClockState(false, groupManagementInfo).then(() => {
                                if (this.clockOnActive && data.data.isStepComplete == true) {
                                    this.domain.offClockOffWarn = true;
                                    this.clockOff(!this.objectIsEmpty(groupManagementInfo), groupManagementInfo).then(() => {
                                        this.domain.offClockOffWarn = false;
                                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANGEMENT_VALIDATION_COMPLETED);
                                    });
                                } else {
                                    this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANGEMENT_VALIDATION_COMPLETED);
                                }
                            });
                        } else {
                            this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANGEMENT_VALIDATION_COMPLETED);
                        }
                    });
                    return;
                }
                let woCloseVerificationMsgPromise = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.OK);
                if (data.data && !this.isNullOrEmpty(data.data.woCloseVerificationMsg)) {
                    woCloseVerificationMsgPromise = this.messageDialogBoxService.show(data.data.woCloseVerificationMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (!this.objectIsEmpty(this.domain.currentSelectedBatch)) {
                    this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
                }
                woCloseVerificationMsgPromise.then(modalCloseAction => {
                    this.getUserPreference().then(() => {
                        if (this.ClockOffCompletingSFEOP) {
                            this.getClockState().then(() => {
                                if (this.clockOnActive && data.data.isStepComplete == true) {
                                    // if (this.userData.businessUnitObj.allowMultiTime != "T" && this.userData.businessUnitObj.allowClockMultipleOp != 'T') {
                                    this.domain.offClockOffWarn = true;
                                    this.clockOff(!this.objectIsEmpty(groupManagementInfo)).then(() => {
                                        this.domain.offClockOffWarn = false;
                                        this.completionQuantitiesUpdated(groupManagementInfo);
                                    });
                                    // } else {
                                    //     this.performMultiClock().then(() => {
                                    //         this.advanceOperation(groupManagementInfo);
                                    //         this.loadWoOperationsList(this.domain.selectedWorkOrderData, this, false, false);
                                    //     });
                                    // }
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

    completionQuantitiesUpdated(groupManagementInfo) {
        if (this.domain.completingMultipleSteps) {
            this.resolveSingleStepCompletionPromise(true);
        } else {
            this.loadWoOperationsList(this.domain.selectedWorkOrderData, this, false, false, true).then(() =>  this.advanceOperation(groupManagementInfo));
        }
    }

    clearTemporaryFlagsUsedForOpCompletion() {
        this.isStepAlreadyReversedFromComplete = false;
        this.domain.serialNumbersInfoFetchedForCompletion = false;
        this.domain.completionMemoTextFetchPromises = {};
        this.domain.clockOnValidationPerformedForThisOpStep = false;
        this.domain.clockOnValidationResponseForOpCompletion = null;
    }

    advanceOperation (groupManagementInfo) {
        let nextIdx;
        let nextOp;
        if (!this.objectIsEmpty(groupManagementInfo) && groupManagementInfo.allOpStepsForWo && groupManagementInfo.allOpStepsForWo.length > 0) {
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
        this.setCurrentOperation(nextOp, this);
        this.changeSelectedOpRow(nextOp);
    }

    clickYes() {
        this.warningModalClickYes();
    }

    workOrderCompleteFunction(params, groupManagementInfo) {
        this.dataService.completeWorkOrderAfterCompeteAllWoSteps(params).then(result => result.data).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#notWitnessedSnPrev').modal('show');
            } else {
                if (this.objectIsEmpty(groupManagementInfo)) {
                    this.domain.selectedWorkOrderData.workOrderStatus = 'CMP';
                    this.domain.sfeViewOnly = this.hasViewOnlyAccess();
                }
            }
        });
    }

    validateCompletionQty(completionQty, groupManagementInfo) {
        let deferred = this.$q.defer();
        let workOrderQty = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty : groupManagementInfo.workOrderQty;
        let qtyMfg = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg : groupManagementInfo.qtyMfg;
        let launchExternalType = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.operation.launchExternalType : groupManagementInfo.launchExternalType;
        let reqSfeWitness = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness : groupManagementInfo.reqSfeWitness;
        if (this.isFromPartialComplete && (!completionQty || completionQty <= 0)) {
            deferred.reject(true);
        } else if (!completionQty || completionQty <= 0) {
            angular.element("#sfeCompletePartialBatchSelctionPrompt").modal("hide");
            this.warningMessage = this.vari[0].QTY_TO_COMPLETE_CANNOT_BE_BLANK_ZERO;
            if (!this.objectIsEmpty(groupManagementInfo)) {
                this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED, this.warningMessage, true);
            } else {
                angular.element("#warningModalParent").modal("show");
            }
            this.resolveSingleStepCompletionPromise(false);
            deferred.reject();
        } else if (completionQty > (workOrderQty - qtyMfg)) {
            angular.element("#sfeCompletePartialBatchSelctionPrompt").modal("hide");
            let warningMessage = this.vari[0].COMPLETION_QTY_CANNOT_BE_HIGHER_THAN_REMAINING_QTY.replace("%1%", completionQty);
            this.warningMessage = warningMessage.replace("%2%", workOrderQty - qtyMfg);
            if (!this.objectIsEmpty(groupManagementInfo)) {
                this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED, this.warningMessage, true);
            } else {
                angular.element("#warningModalParent").modal("show");
            }
            this.resolveSingleStepCompletionPromise(false);
            deferred.reject();
        } else if (launchExternalType == 'N' &&
            (reqSfeWitness == 'M' || reqSfeWitness == 'P')) {
            let totalCompleteQty = qtyMfg + completionQty;
            let params = {
                "workOrder":     this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "operationCode": this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
                "stepOrder":     this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
                "stepOrderSub":  this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
                "quantity":      totalCompleteQty
            };
            this.dataService.getOpWitnessedComplete(params).then(data => {
                if (data.data.success) {
                    deferred.resolve();
                } else if (reqSfeWitness == 'M') {
                    this.warningMessage = this.vari[0].NOT_WITNESSED_NONSERIAL_QTY_WARN;
                    //this.warningMessage = warningMessage.replace( "%1%", totalCompleteQty );
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED, this.warningMessage, false);
                        this.fromGroupManagement = true;
                        this.completeGroupRow = groupManagementInfo;
                    } else {
                        angular.element("#notWitnessedQuantityWarn").modal("show");
                    }
                    deferred.reject();
                } else if (reqSfeWitness == 'P') {
                    this.warningMessage = this.vari[0].NOT_WITNESSED_NONSERIAL_QTY_PREV;
                    //this.warningMessage = warningMessage.replace( "%1%", totalCompleteQty );
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED, this.warningMessage, true);
                    } else {
                        angular.element("#notWitnessedQuantityPrev").modal("show");
                    }
                    this.resolveSingleStepCompletionPromise(false);
                    deferred.reject();
                }
            });
        } else {
            deferred.resolve();
        }
        return deferred.promise;
    }

    initiateCompletionSerialNumberValidation(serialNumberList, completeAll, groupManagementInfo, isStepAlreadyReversedFromComplete) {
        if (!isStepAlreadyReversedFromComplete) {
            return this.completionSerialNumbersValidation(serialNumberList, completeAll, groupManagementInfo);
        } else {
            this.validateAlreadyCompletedAndReversedStep(serialNumberList, completeAll, groupManagementInfo);
        }
    }

    completionSerialNumbersValidation(serialNumberList, completeAll, groupManagementInfo) {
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
                $log.info("clockOnValidateSerialNumbers");
                let currentOp = this.domain.currentOperationInfo;
                var params = {
                    "workOrder":     this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
                    "businessUnit":  this.userData.businessUnit,
                    "operation":     this.objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
                    "stepOrder":     this.objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
                    "subStepOrder":  this.objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
                    "serialNumbers": serialNumberList,
                };
                let nextIdx;
                let nextOp;
                if (!this.objectIsEmpty(groupManagementInfo) && groupManagementInfo.allOpStepsForWo && groupManagementInfo.allOpStepsForWo.length > 0) {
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
                let self = this;
                this.dataService.clockOnValidation(params).then(data => {
                    self.performActionsAfterClockValidationForSerialzied(data.data, groupManagementInfo,
                        serialNumberList, completeAll);
                });
            }).catch(() => this.resolveSingleStepCompletionPromise(false));
        }).catch(() => this.resolveSingleStepCompletionPromise(false));
    }

    performActionsAfterClockValidationForSerialzied(clockOnValidationResponseData, groupManagementInfo, serialNumberList, completeAll) {
        if (clockOnValidationResponseData.message) {
            this.warningMessage = this.getVariMessage(clockOnValidationResponseData.message);
            angular.element('#warningModalParent').modal('show');
            this.resolveSingleStepCompletionPromise(false);
        } else {
            let warnOfOpenNc = (this.objectIsEmpty(groupManagementInfo)) ? this.domain.currentOperationInfo.operation.warnOfOpenNc : groupManagementInfo.warnOfOpenNc;
            let preventIfPriorIncomplete = (this.objectIsEmpty(groupManagementInfo)) ? this.domain.currentOperationInfo.operation.preventIfPriorIncomplete : groupManagementInfo.preventIfPriorIncomplete;
            let allowProWOpennc = (this.objectIsEmpty(groupManagementInfo)) ? this.domain.currentOperationInfo.operation.allowProWOpennc : groupManagementInfo.allowProWOpennc;
            if (!groupManagementInfo) {
                this.domain.currentOperationInfo.operation.serialValidate = clockOnValidationResponseData;
            }
            if (preventIfPriorIncomplete == "T" && clockOnValidationResponseData.failedOpList.length > 0) {
                this.domain.warningMessage = this.vari[0].WARN_PREVENT_PRIOR_SERIALIZED_SIMPLE;
                this.getOpCodeFailiedDataGridConfig("incompOpGridContainer");
                $("#incompOpGridContainer").dxDataGrid({
                    "dataSource": {
                        "store": {
                            "data": clockOnValidationResponseData.failedOpList
                        }
                    }
                });
                if (!this.objectIsEmpty(groupManagementInfo)) {
                    this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED, this.domain.warningMessage, true);
                } else {
                    angular.element('#sfeWarningMessWithGrid').modal('show');
                }
                this.resolveSingleStepCompletionPromise(false);
            } else {
                if (warnOfOpenNc == "T" && (clockOnValidationResponseData.openNcList.length > 0)) {
                    this.warningMessage = this.vari[0].WARN_MSG_WHEN_OPEN_NC.replace("%1%", clockOnValidationResponseData.openNcList.toString());
                    this.serialsForExtendCheck = serialNumberList;
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED, this.warningMessage, false);
                        this.fromGroupManagement = true;
                        this.completeGroupRow = groupManagementInfo;
                    } else {
                        angular.element("#serialValidationYesNoModal").modal("show");
                    }
                } else if (allowProWOpennc == "F" && (clockOnValidationResponseData.openNcList.length > 0)) {
                    this.warningMessage = this.vari[0].ALLOW_PROCESS_WHEN_OPEN_NC_MSG.replace("%1%", clockOnValidationResponseData.openNcList.toString());
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED, this.warningMsg, true);
                    } else {
                        angular.element("#warningModalParent").modal("show");
                    }
                    this.resolveSingleStepCompletionPromise(false);
                } else {
                    //Proceed
                    this.checkForDispositions(serialNumberList, completeAll, groupManagementInfo);
                }
            }
        }
    }

    serialValidateYesClick() {
        //Proceed
        angular.element("#serialValidationYesNoModal").modal("hide");
        if (this.fromGroupManagement && this.completeGroupRow) {
            this.checkForDispositions(this.serialsForExtendCheck, this.completeGroupRow);
        } else {
            this.checkForDispositions(this.serialsForExtendCheck);
        }
    }

    serialValidateNoClick() {
        if (this.fromGroupManagement && this.completeGroupRow) {
            this.checkForGroupCompletionDeferResolve(this.completeGroupRow, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED);
        }
        this.resolveSingleStepCompletionPromise(false);
    }

    notWitnessedQuantityWarnModalClickCancel() {
        if (this.fromGroupManagement && this.completeGroupRow) {
            this.checkForGroupCompletionDeferResolve(this.completeGroupRow, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED);
        }
        this.resolveSingleStepCompletionPromise(false);
    }

    notWitnessedQuantityWarnModalClickOk() {
        if (this.fromGroupManagement && this.completeGroupRow) {
            this.updateCompletionQuantities(null, false, this.completeGroupRow);
        } else {
            this.updateCompletionQuantities();
        }
    }

    getNextWoOperationRecord(groupManagementInfo) {
        let gridData;
        let operationCode, stepOrder, stepOrderSub;
        if (!this.objectIsEmpty(groupManagementInfo)) {
            gridData = groupManagementInfo.allOpStepsForWo;
            operationCode = groupManagementInfo.operationCode;
            stepOrder = groupManagementInfo.stepOrder;
            stepOrderSub = groupManagementInfo.stepOrderSub;
        } else {
            gridData = this.domain.originalOperationGridData;
            operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
            stepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            stepOrderSub = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
        }
        if (gridData) {
            for (let i = 0; i < gridData.length; i++) {
                if (operationCode == gridData[i].operationCode
                    && stepOrder == gridData[i].stepOrder
                    && stepOrderSub == gridData[i].stepOrderSub) {
                    if ((i + 1) < gridData.length) {
                        return gridData[i + 1];
                    }
                }
            }
        }
        return {};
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
                this.originalNonWitnessedList = angular.copy(this.nonWitnessSerialNumbers);
                this.originalWitnessedList = angular.copy(this.witnessSerialNumbers);
            }
            this.tempWitnessedList = angular.copy(this.witnessSerialNumbers);
            this.tempNonWitnessedList = angular.copy(this.nonWitnessSerialNumbers);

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
        this.witnessSerialNumbers = angular.copy(this.tempWitnessedList);
        this.nonWitnessSerialNumbers = angular.copy(this.tempNonWitnessedList);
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

    // loadInstCustomElements() {
    //     // instruction tab brings object. This method is for completions
    //     this.customDataCaptureInstView = [];
    //     let params = {
    //         "moduleFk":   this.domain.currentOperationInfo.operation.goperationPk,
    //         "moduleRev":  this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
    //         "moduleName": "SN",
    //         "screenName": "specificInstructions"
    //     };
    //     if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
    //         return this.shopFloorExecutionService.getAllCustomElements(params).then(data => {
    //             let message = data.message;
    //             if (message) {
    //                 this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
    //                 angular.element('#sfeWarningMess').modal('show');
    //             } else {
    //                 if (data.elements && data.elements.length > 0) {
    //                     this.customDataCaptureInstView = this.getElementsByLevel(data.elements, "O");
    //                     for (let i = 0; i < this.customDataCaptureInstView.length; i++) {
    //                         this.customDataCaptureInstView[i].id = this.customDataCaptureInstView[i].elementId;
    //                         this.customDataCaptureInstView[i].isRequired = this.customDataCaptureInstView[i].isRequired === "T" ? true : false;
    //                     }
    //                 }
    //             }
    //         });
    //     }
    // }

    loadInstCustomElementsForOpCompletion(groupManagementInfo) {
        let deferred = this.$q.defer();
        if (!this.objectIsEmpty(groupManagementInfo) && lodash.size(this.domain.instructionDataList) > 0) {
            let stepSpecificInstructionDetail = this.domain.instructionDataList.find(instDetail => instDetail.stepSn == groupManagementInfo.stepSn);
            if (!this.objectIsEmpty(stepSpecificInstructionDetail)) {
                this.retrieveCustomDataElementsFromInstructionData(stepSpecificInstructionDetail);
                deferred.resolve();
                return deferred.promise;
            }
        }
        return this.loadInstCustomElements(groupManagementInfo);
    }

    loadInstCustomElements (groupManagementInfo) {
        this.customDataCaptureInstView = [];
        let operationStepObj;
        let workOrderObj;
        let currentGridRecordObj;
        if (this.objectIsEmpty(groupManagementInfo)) {
            operationStepObj = this.domain.currentOperationInfo ? this.domain.currentOperationInfo.woOperationStepRecord : null;
            workOrderObj = this.domain.selectedWorkOrderData;
            currentGridRecordObj = this.domain.current.gridData[this.domain.current.recordIndex];
        } else {
            operationStepObj = groupManagementInfo;
            workOrderObj = groupManagementInfo;
            currentGridRecordObj = groupManagementInfo;
        }
        if ( operationStepObj  && currentGridRecordObj &&
            (currentGridRecordObj.manufacturingPlanRequired != "T"
            || (currentGridRecordObj.planNumber
                && currentGridRecordObj.planRevision))) {
            /* This request object should always be consistent with instruction fetching api call for sfe instruction screen
            located on sfeInstruction.controller file inside the method getSpecificInstructions */
            let request = {
                "operationCode":          operationStepObj.operationCode,
                "partNumber":             workOrderObj.partNumber,
                "partRevision":           workOrderObj.partRevision,
                "workOrder":              operationStepObj.workOrder,
                "stepOrder":              operationStepObj.stepOrder,
                "subStepOrder":           operationStepObj.stepOrderSub,
                "routeCode":              workOrderObj.templateRouterCodeUsed,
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

            return this.shopFloorExecutionService.getSFEInstructionData( request )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message && data.messageType == 'ERROR' ) {
                        // this.$state.go( 'error', { "data": data.message } );
                        this.messageDialogBoxService.show(this.getVariMessage(data.mesasge), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.retrieveCustomDataElementsFromInstructionData(data);
                    }
                } );
        }
    }

    retrieveCustomDataElementsFromInstructionData(instructionDetail) {
        if (instructionDetail.instructionData && instructionDetail.instructionData.length > 0) {
            for (var a = 0; a < instructionDetail.instructionData.length; a++) {
                let operationLevelElements = this.getElementsByLevel(instructionDetail.instructionData[a].customElementsData, "O");
                this.populateInstPkToCustomElement(operationLevelElements, instructionDetail.instructionData[a]);
                this.customDataCaptureInstView = this.customDataCaptureInstView.concat(operationLevelElements);
                this.customRecordDetail = instructionDetail.instructionData[a] ? instructionDetail.instructionData[a].customRecordDetail : null;
            }
            for (let i = 0; i < this.customDataCaptureInstView.length; i++) {
                this.customDataCaptureInstView[i].id = this.customDataCaptureInstView[i].elementId;
                this.customDataCaptureInstView[i].isRequired = this.customDataCaptureInstView[i].isRequired === "T" ? true : false;
            }
        }
    }

    populateInstPkToCustomElement(elements, instruction) {
        if (elements && elements.length > 0  && instruction) {
            elements.forEach(element => {
                element.snSpecInstructionsPk = instruction.snSpecInstructionsPk;
            });
        }
    }

    getSavedElementsDataAllForOpCompletion(snTransHistSn, groupManagementInfo) {
        let deferred = this.$q.defer();
        if (!this.objectIsEmpty(groupManagementInfo) && lodash.size(this.domain.saveElementDataForGroupManagment) > 0) {
            let savedCustomDataElementsForStep = this.domain.saveElementDataForGroupManagment.find(savedCustomDataDto =>
                savedCustomDataDto.stepSn == groupManagementInfo.minStepSn);
            if (!this.objectIsEmpty(savedCustomDataElementsForStep)) {
                this.populateAndUpdateViewsWithSavedData(savedCustomDataElementsForStep.customElementData,
                    savedCustomDataElementsForStep.assetCustomData, groupManagementInfo, snTransHistSn);
            }
            deferred.resolve();
        } else {
            this.getSavedElementsDataAll(snTransHistSn, groupManagementInfo, true).then(() => {
                deferred.resolve();
            });
        }
        return deferred.promise;
    }

    getSavedElementsDataAll(snTransHistSn, groupManagementInfo, fromCompletion) {
        return this.getMinStepSn(groupManagementInfo).then(minStepSn => {
            if (minStepSn) {
                return this.getSavedElementsDataAllByMinStepSn(minStepSn, snTransHistSn, groupManagementInfo, fromCompletion); // ModuleSn
            }
        });
    }

    getSavedElementsDataAllByMinStepSn(minStepSn, snTransHistSn, groupManagementInfo, fromCompletion) {
        if (minStepSn) {
            let params = {
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    this.objectIsEmpty(groupManagementInfo) ? "shopData" : "specificInstructions",
                "rStatus":       "A"
            };
            return this.shopFloorExecutionService.getSavedCustomElementDataForSnAll(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    $log.info('customElementsData', data.customElementsData);
                    this.populateAndUpdateViewsWithSavedData(data.customElementsData, data.assetCustomData, groupManagementInfo, snTransHistSn, fromCompletion);
                }
            });
        }
    }

    populateAndUpdateViewsWithSavedData(customElementsData, assetCustomData, groupManagementInfo, snTransHistSn, fromCompletion) {
        if (customElementsData) {
            this.customElementsDataFromDb = customElementsData;
            if (assetCustomData && assetCustomData.length > 0) {
                this.recordAssetSavedData = assetCustomData;
            }
            let batchRecord = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentSelectedBatch : groupManagementInfo;
            if (this.customDataCaptureView && this.customDataCaptureView.length > 0) {
                this.updateView(customElementsData, snTransHistSn, batchRecord, false, groupManagementInfo);
            }
            if (this.objectIsEmpty(groupManagementInfo)) {
                return this.getSerialsToDisplayPieceLevelData(customElementsData, null, fromCompletion);
            }
        }
    }

    validateCustomElementData(serialNumberList, qtyCompleting, completeAll, groupManagementInfo) {
        let deferred = this.$q.defer();
        serialNumberList = serialNumberList ? serialNumberList : [];
        if (groupManagementInfo && this.domain.customElementsAssociatedToTheGroupOp && this.domain.customElementsAssociatedToTheGroupOp.elements) {
            this.enableCustomDataCapture = true;
        }
        let isValid = true;
        if (this.enableCustomDataCapture || (this.customDataCaptureInstView && this.customDataCaptureInstView.length)
        || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {  //validate required field if completing partially/all
            this.warningMessage = this.vari[0].CUSTOM_FIELDS_ARE_EMPTY;
            let batches =  [];
            if (completeAll && this.domain.batchList && this.domain.batchList.length >  0) {
                batches = angular.copy(this.domain.batchList);
            } else if (!completeAll) {
                if (!this.objectIsEmpty(groupManagementInfo)) {
                    let batch = {
                        "sfeBatchRecordsPk": groupManagementInfo.sfeBatchRecordsPk,
                        "revision":          groupManagementInfo.batchRevision,
                        "status":            groupManagementInfo.status,
                        "quantity":          groupManagementInfo.quantity,
                        "snsn":              groupManagementInfo.minStepSn,
                        "batchNumber":       groupManagementInfo.batchNumber
                    };
                    batches.push(batch);
                } else if (!this.objectIsEmpty(this.domain.currentSelectedBatch)) {
                    batches.push(this.domain.currentSelectedBatch);
                }
            }
            if (!this.objectIsEmpty(groupManagementInfo)) {
                this.setSpecificInstructions(this.domain.instructionDataList[groupManagementInfo.woGridIdx], groupManagementInfo, true);
                this.customDataCaptureView = this.domain.customElementsAssociatedToTheGroupOp ? angular.copy(this.domain.customElementsAssociatedToTheGroupOp.elements) : [];
            }

            if (this.customDataCaptureView && this.customDataCaptureView.length > 0) {
                for (let i = 0; i < this.customDataCaptureView.length; i++) {
                    if (this.customDataCaptureView[i].isRequired && this.customDataCaptureView[i].elementType != 'sectionHeader' && this.enableCustomDataCapture) {
                        batches.forEach(batchRecord => {
                            this.customElementData = {};
                            let customElementDataFromDb = this.customElementsDataFromDb;
                            this.updateView(customElementDataFromDb, null, batchRecord, true, groupManagementInfo);
                            if (this.objectIsEmpty(groupManagementInfo) && this.isNullOrEmpty(this.customElementData[this.customDataCaptureView[i].bindValue])
                            || (!this.objectIsEmpty(groupManagementInfo) && this.isNullOrEmpty(this.customElementData[this.customDataCaptureView[i].elementId]))) {
                                if (this.customDataCaptureView[i].elementType == "recordAsset") {
                                    let element = this.customDataCaptureView[i];
                                    let allSubElementsHaveVal = true;
                                    if (element.subElements && element.subElements.length > 0) {
                                        element.subElements.forEach(subElement => {
                                            if (this.isNullOrEmpty(this.customElementData[subElement.bindValue]) && subElement.required) {
                                                allSubElementsHaveVal = false;
                                            }
                                        });
                                        if (!allSubElementsHaveVal) {
                                            this.warningMessage = this.warningMessage.concat("\n" + this.customDataCaptureView[i].label);
                                            this.warningMessage = this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage, batchRecord.batchNumber, groupManagementInfo);
                                            isValid = false;
                                        }
                                    }
                                } else {
                                    this.warningMessage = this.warningMessage.concat("\n" + this.customDataCaptureView[i].label);
                                    this.warningMessage = this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage, batchRecord.batchNumber, groupManagementInfo);
                                    isValid = false;
                                }
                            }
                        });
                    }
                }
            }
            if (this.elementMap) {
                for (let elementId in this.elementMap) {
                    for (let index in batches) {
                        let batchRecord = batches[index];
                        this.updatePieceLevelElementsData(this.customElementsDataFromDb, batchRecord, groupManagementInfo);
                        if (serialNumberList.length > 0) {
                            //Validation for serialized work order
                            this.pieceLevelElementsGridData.forEach((rowData) => {
                                if (serialNumberList.includes(rowData.serialNum) && this.elementMap[elementId].isRequired && (this.isNullOrEmpty(rowData[elementId]) && rowData[elementId] != 0) && this.enableCustomDataCapture) {
                                    this.warningMessage = this.warningMessage.concat("\n" + this.elementMap[elementId].label + "(" + rowData.serialNum);
                                    this.warningMessage = this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage, batchRecord.batchNumber, groupManagementInfo);
                                    this.warningMessage = this.warningMessage.concat(" )");
                                    isValid = false;
                                }
                            });
                        } else {
                            for (let i = 0; i < this.pieceLevelElementsGridData.length; i++) {
                                if (this.elementMap[elementId].isRequired && (this.isNullOrEmpty(this.pieceLevelElementsGridData[i][elementId]) && this.pieceLevelElementsGridData[i][elementId] != 0) && this.enableCustomDataCapture) {
                                    this.warningMessage = this.warningMessage.concat("\n" + this.elementMap[elementId].label + "(" + this.pieceLevelElementsGridData[i].serialNum );
                                    this.warningMessage = this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage, batchRecord.batchNumber, groupManagementInfo);
                                    this.warningMessage = this.warningMessage.concat(" )");
                                    isValid = false;
                                }
                            }
                        }
                    }
                }
            }
            for (let i = 0; i < this.customDataCaptureInstView.length; i++) {
                if (this.customDataCaptureInstView[i].isRequired && this.customDataCaptureInstView[i].elementType != 'sectionHeader') {
                    batches.forEach(batchRecord => {
                        this.customElementData = {};
                        this.updateInstView(this.customElementsDataFromDb, null, batchRecord);
                        if (this.isNullOrEmpty(this.customElementData[this.customDataCaptureInstView[i].elementId])) {
                            if (this.customDataCaptureInstView[i].elementType == "recordAsset") {
                                let element = this.customDataCaptureInstView[i];
                                let allSubElementsHaveVal = true;
                                if (element.subElements && element.subElements.length > 0) {
                                    element.subElements.forEach(subElement => {
                                        if (this.isNullOrEmpty(this.customElementData[subElement.bindValue]) && subElement.required) {
                                            allSubElementsHaveVal = false;
                                        }
                                    });
                                    if (!allSubElementsHaveVal) {
                                        this.warningMessage = this.warningMessage.concat("\n" + this.customDataCaptureInstView[i].label);
                                        this.warningMessage = this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage, batchRecord.batchNumber, groupManagementInfo);
                                        isValid = false;
                                    }
                                }
                            } else {
                                this.warningMessage = this.warningMessage.concat("\n" + this.customDataCaptureInstView[i].label);
                                this.warningMessage = this.appendBatchNumberToDataSegmentValidationFailMessage(this.warningMessage, batchRecord.batchNumber, groupManagementInfo);
                                isValid = false;
                            }
                        }
                    });
                }
            }

            if (isValid) {
                deferred.resolve();
            } else {
                if (!this.objectIsEmpty(groupManagementInfo)) {
                    this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_DATA_SEGMENT_VALIDATION_FAILED, this.warningMessage, true, true);
                } else {
                    if (this.domain.fromSfeInstruction) {
                        this.scope.$broadcast('OPERATION_CHANGED');
                    }
                    angular.element('#sfeWarningMess').modal('show');
                }
                this.resolveSingleStepCompletionPromise(false);
                deferred.reject();
            }
        } else {
            deferred.resolve();
        }
        return deferred.promise;
    }

    appendBatchNumberToDataSegmentValidationFailMessage(failMessage, batchNumber, groupManagementInfo) {
        let batchInfoText = this.getVariMessage("IN_BATCH");
        batchInfoText = batchInfoText.replace("%1%", batchNumber);
        if (this.objectIsEmpty(groupManagementInfo)) {
            failMessage = failMessage.concat(" " + batchInfoText);
        }
        return failMessage;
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
                    groupManagementInfo = angular.copy(this.domain.selectedGroupManagementWoTabListingRow);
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
        angular.element('#customeDataWarningMessYesNo').modal('hide');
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
        this.dataService.applyCustomDataChangesFromShopDataToAllBatchesInAGroup(params).then(data => {
            this.performAfterSaveActionsForCustomElementsSaveFromShopData(data.data, dataToSave, groupManagementInfo);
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

    saveCustomElementsData(dataToSave, groupManagementInfo) {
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
                let params = {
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
                this.shopFloorExecutionService.saveCustomElementDataForSn(params).then(data => {
                    this.performAfterSaveActionsForCustomElementsSaveFromShopData(data, dataToSave, groupManagementInfo);
                });
            }
        });
    }

    performAfterSaveActionsForCustomElementsSaveFromShopData(saveResponse, customElementsDataToSave, groupManagementInfo) {
        this.domain.groupManagementInfoForSaveCustomData = null;
        let message = saveResponse.message;
        if (message) {
            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
            angular.element('#sfeWarningMess').modal('show');
        } else {
            this.domain.customElementsUpdated = false;
            if (this.pieceLevelDataToDelete && this.pieceLevelDataToDelete.length > 0) {
                this.deactivatePieceLevelData(this.pieceLevelDataToDelete);
            }
            this.initSaveMaterialAllocationCustomData(customElementsDataToSave, angular.copy(this.customElementMaterialAllocation), angular.copy(this.deletedMaterialAllocation), groupManagementInfo).then( () => {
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
                                    this.timeout(() => {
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

    initSaveMaterialAllocationCustomData(dataToSave, customElementMaterialAllocation, deletedMaterialAllocationList, groupManagementInfo) {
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

    processSaveMaterialAllocationRequest(element, customElementMaterialAllocation, deletedMaterialAllocationList) {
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
            item.shelfLifeExpirationDate = item.shelfLifeExpirationDate ? this.dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeExpirationDate) : item.shelfLifeExpirationDate;
            item.shelfLifeWipExpirationDate = item.shelfLifeWipExpirationDate ? this.dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeWipExpirationDate) : item.shelfLifeWipExpirationDate;
        });
        uniquePk.forEach(item => {
            item.shelfLifeExpirationDate = item.shelfLifeExpirationDate ? this.dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeExpirationDate) : item.shelfLifeExpirationDate;
            item.shelfLifeWipExpirationDate = item.shelfLifeWipExpirationDate ? this.dateToFrmtDateDetailedWithoutAmPm(item.shelfLifeWipExpirationDate) : item.shelfLifeWipExpirationDate;
        });
        return {
            materialAllocationList,
            "deletedList": uniquePk
        };
    }

    saveMaterialAllocationListForDataSegment(element, customElementMaterialAllocation, deletedMaterialAllocationList) {
        let processedDto = this.processSaveMaterialAllocationRequest(element, customElementMaterialAllocation, deletedMaterialAllocationList);
        let params = {
            ...processedDto,
            "ovenAutoclave":             element.ovenAutoclave,
            "elementId":                 this.elementIdSn,
            "businessUnit":              this.userData.businessUnit,
            "materialExpirSupOverrides": this.materialExpirSupOverrides
        };
        return this.dataService.saveMaterialAllocationListForDataSegment(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    // TODO:
                } else {
                    this.deletedMaterialAllocation[element.id] = [];
                }
            });
    }

    materialAllocationModalClickCancel() {
        if (this.fromStartTimeStamp) {
            this.currentElementRecord.dataSource[this.currentElementRecord.bindValue2] = "";
            this.updateTimeDurationFields(this.currentElementRecord);
        }
    }

    cureMaterialAllocationRecords(element, customElementMaterialAllocation, deletedMaterialAllocationList) {
        let processedDto = this.processSaveMaterialAllocationRequest(element, customElementMaterialAllocation, deletedMaterialAllocationList);
        let params = {
            ...processedDto,
            "ovenAutoclave":             element.ovenAutoclave,
            "elementId":                 this.elementIdSn,
            "businessUnit":              this.userData.businessUnit,
            "materialExpirSupOverrides": this.materialExpirSupOverrides
        };
        this.dataService.sfeCureMaterialAllocationRecord(params).then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#warningMessageTcDetail').modal('show');
                } else {
                    // element.invItemNumberGridData = [];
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
        this.deletedMaterialAllocation[element.id].push(angular.copy(selectedRow));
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

    submitAllSpcData(groupManagementInfo) {
        return this.$q((resolve, reject) => {
            this.getSpcSetup().then(success => {
                let spcDataEntries = this.customDataCaptureView.filter(element => element.elementType == 'spcDataEntry');
                //add spc data entries from instruction view
                spcDataEntries = spcDataEntries.concat(this.customDataCaptureInstView.filter(element => element.elementType == 'spcDataEntry'));
                if (success) {
                    for (let element of spcDataEntries) {
                        for (let row of element.spcDataEntryList) {
                            if (!row.variable && row.variable != 0) {
                                this.warningMessage = this.vari[0].SHOP_DATA_SPC_DATA_ENTRY_ROWS_NOT_POPULATED;
                                this.openWarningModel();
                                this.resolveSingleStepCompletionPromise(false);
                                reject(this.warningMessage);
                                return;
                            }
                        }
                    }
                    let promises = [];
                    for (let element of spcDataEntries) {
                        element.spcDataEntryCanEdit = false;
                        promises.push(this.submitSpcData(element));
                    }
                    this.$q.all(promises).then(() => {
                        resolve(true);
                    }).catch(() => this.resolveSingleStepCompletionPromise(false));
                } else if (spcDataEntries && spcDataEntries.length > 0) {
                    this.warningMessage = this.getVariMessage("NO_SPC_SETUP_AVAILABLE");
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED, this.warningMessage, true);
                    } else {
                        this.openWarningModel();
                    }
                    this.resolveSingleStepCompletionPromise(false);
                    reject(this.warningMessage);
                } else {
                    resolve(true);
                }
            }).catch((err) => {
                this.resolveSingleStepCompletionPromise(false);
                reject(err);
            });
        });
    }

    submitSpcData(element) {
        return this.$q((resolve, reject) => {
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

    initializeSpcSession() {
        return this.$q((resolve, reject) => {
            let params = {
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
            this.shopFloorExecutionService.saveOrUpdateSpcSession(params).then(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    resolve(data.spcSession.sessionSn);
                }
            });
        });
    }

    actuallySubmitSpcData(critSn, sessionSn, measures) {
        return this.$q((resolve, reject) => {
            let params = {
                "sessionSn":    sessionSn,
                "critSn":       critSn,
                "measures":     measures,
                "businessUnit": this.userData.businessUnit,
            };
            this.shopFloorExecutionService.registerSpcNumResults(params).then(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    let resolvedOrRejected = false;
                    for (let result of data.results) {
                        if (result.wecoResult) {
                            let rulesViolated = [];
                            if (result.wecoResult.xbar1OutsideZoneA === 'T' || result.wecoResult.range1OutsideZoneA === 'T') {
                                rulesViolated.push(this.vari[0].A_SINGLE_POINT_FALLS_OUTSIDE_THE_3_SIGMA_LIMIT);
                            }
                            if (result.wecoResult.xbar2Of3SuccInZoneA === 'T' || result.wecoResult.range2Of3SuccInZoneA === 'T') {
                                rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_A_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                            }
                            if (result.wecoResult.xbar4Of5SuccInZoneB === 'T' || result.wecoResult.range4Of5SuccInZoneB === 'T') {
                                rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_B_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                            }
                            if (result.wecoResult.xbar8SuccInZoneC === 'T' || result.wecoResult.range8SuccInZoneC === 'T') {
                                rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                            }
                            if (result.wecoResult.xbar9SuccInZoneC === 'T' || result.wecoResult.range9SuccInZoneC === 'T') {
                                rulesViolated.push(this.vari[0].NINE_SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                            }
                            if (result.wecoResult.xbar6ConsTrend === 'T' || result.wecoResult.range6ConsTrend === 'T') {
                                rulesViolated.push(this.vari[0].SIX_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                            }
                            if (result.wecoResult.xbar14ConsAlt === 'T' || result.wecoResult.range14ConsAlt === 'T') {
                                rulesViolated.push(this.vari[0].FOURTEEN_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                            }
                            if (result.wecoResult.xbar8ConsNotInZoneC === 'T' || result.wecoResult.range8ConsNotInZoneC === 'T') {
                                rulesViolated.push(this.vari[0].MORE_CONSECUTIVE_POINTS_OCCURRING_ON_EITHER_SIDE_OF_THE_CENTER_LINE_AND_DO_NOT_ENTER_ZONE_C);
                            }
                            if (result.wecoResult.xbar15ConsInZoneC === 'T' || result.wecoResult.range15ConsInZoneC === 'T') {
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
                                                    rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER_AND_NAME
                                                        .replace('%1%', rulesViolatedText)
                                                        .replace('%2%', this.spcSetup.shopEmailRecipient)
                                                        .replace('%3%', name);
                                                } else {
                                                    rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.shopEmailRecipient);
                                                }
                                            } else {
                                                rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.shopEmailRecipient);
                                            }
                                            this.messageDialogBoxService.show(rulesViolatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                                resolvedOrRejected = true;
                                                resolve([]);
                                            });
                                        }
                                    });
                                } else {
                                    rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION.replace('%1%', rulesViolatedText);
                                    this.messageDialogBoxService.show(rulesViolatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                        resolvedOrRejected = true;
                                        resolve([]);
                                    });
                                }
                            } else {
                                resolvedOrRejected = true;
                                resolve([]);
                            }
                        }
                    }
                    if (!resolvedOrRejected) {
                        resolve([]);
                    }
                }
            }).catch(err => reject(err));
        });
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

    getOperationNotesData(groupManagementInfo?) {
        let operationStepObj = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo : this.domain.currentOperationInfo.woOperationStepRecord;
        if (operationStepObj) {
            this.operationAttachSettings.attachmentGrp = operationStepObj.stepOrderAttachmentGrp;
            this.domain.savedAttachmentGroupForCurrentOpStep = this.operationAttachSettings.attachmentGrp;
            let request = {
                "stepSn":       operationStepObj.stepSn,
                "businessUnit": this.domain.currentOperationInfo.woOperationStepRecord.businessUnit
            };

            this.dataService.getOperationNotes(request)
                .then(data => {
                    data = data.data;
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        self.$state.go('error', { "data": data.message });
                    } else {
                        this.domain.operationNotes = data;
                        this.domain.setSfeOperationNotesData(data);
                        this.isOperationNotesEdited = false;
                        this.addRedBorderToShopDataButton();
                    }
                });
        }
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
            let tempData = angular.copy(e.oldData);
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
                this.newData.data = angular.copy(e.newData);
                this.newData.rowId = angular.copy(e.oldData.id);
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

    updateRows(fromTransactMaterial) {
        let rows = [];
        for (let row of this.tcModifiedLowerLevelList) {
            if (row.isConfigComplete !== 'T') {
                rows.push(row);
                if ( row.isModified) {
                    if (!this.transactCompleted) {
                        row.isModified = false;
                        row.isInserted = true;
                    } else {
                        this.transactCompleted = false;
                    }
                }
            }
        }
        let upperLevels = [];
        for (let row of rows) {
            let upperLevel = this.tcDetailService.findUpperLevel(upperLevels, this.userData.businessUnit, row.llUlsn, row.ulRev);
            upperLevel.fromTransactMaterial = fromTransactMaterial;
            upperLevel.lowerConfigurationList.push(row);
        }
        let filteredUpperLevels = [];
        for (let upperLevel of upperLevels) {
            upperLevel.allocationStatus = this.lowerLevelTransactionType;
            for (let lowerLevel of upperLevel.lowerConfigurationList) {
                if (lowerLevel.isDeleted || lowerLevel.isModified || lowerLevel.isInserted) {
                    filteredUpperLevels.push(upperLevel);
                    break;
                }
            }
        }
        this.oldSelectedLower = angular.copy(this.currentLowerRecord);
        this.actuallyUpdateRows(filteredUpperLevels);
    }

    actuallyUpdateRows(upperLevels) {
        if (upperLevels.length > 0) {
            this.serializeDateBeforeUpdatingLowerLevel(upperLevels[0].lowerConfigurationList);
            this.tcDetailService.updateTcLowerLevel(upperLevels[0]).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    upperLevels.splice(0, 1);
                    this.actuallyUpdateRows(upperLevels);
                }
            });
        } else {
            this.getTcLowerLevelListForMassDataEntry();
        }
    }

    toggleShowCurrentOperation() {
        this.showCurrentOperationSelected = !this.showCurrentOperationSelected;
        // this.getTcLowerLevelListForMassDataEntry();
        this.filterChange(this);
    }

    loadLowerLevelCommentAttachments(lowerLevelData) {
        if (lowerLevelData) {
            this.lowerLevelAttachSettings.attachmentGrp = lowerLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         lowerLevelData.llCustMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0
                && !lowerLevelData.llcustTextLoaded) {
                this.tcDetailService.getMemoText(upperLevelTextReqDto)
                    .then(data => {
                        this.lowerLevelComments = data.text;
                        lowerLevelData.llcustText = data.text;
                        lowerLevelData.llcustTextLoaded = true;
                    });
            } else {
                this.lowerLevelComments = lowerLevelData.llcustText;
            }
        }
    }

    updateLowerLevelCommentsText() {
        $log.info('updateTaskPlanText ');
        let row = this.getSelectedRow();
        if (row != null) {
            row.isModified = true;
            row.isLowerLevelTextRevised = true;
            row.llcustText = this.lowerLevelComments;
            this.traceabilityEdited = true;
        }
    }

    saveLowerLevelAttachments(attachmentGrp) {
        $log.info('updateTaskPlanText ');
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row != null) {
            row.isModified = true;
            row.attachmentGrp = attachmentGrp;
            this.traceabilityEdited = true;
        }
    }

    filterChange(self) {
        if (!self) {
            self = this;
        }

        let opFilter = null;
        let tiOnlyFilter = null;
        let comboFilter = [];

        let dataGrid = getGridInstance(self.tcLowerLevelGridContainer);
        if (dataGrid) {
            dataGrid.clearFilter("dataSource");
        }
        if (self.showCurrentOperationSelected) {
            if (self.domain.currentOperationInfo.woOperationStepRecord) {
                let currentOp = self.domain.currentOperationInfo.woOperationStepRecord;
                opFilter = [
                    // [ "stepOrder", "=", null ],
                    // "or",
                    // [
                    [ "stepOrder", "=", currentOp.stepOrder ],
                    //[ "stepOrderSub", "=", currentOp.stepOrderSub ]
                    // ]
                ];
                comboFilter.push(opFilter);
            }
        }

        if (self.showTcmItemsOnly) {
            opFilter = [
                [ "temperatureControlledItem", "=", "T" ]
            ];
            comboFilter.push(opFilter);
        }

        if (self.showOpenQuantityOnly) {
            opFilter = [
                [ "issuedQuantity", "=", null ]
            ];
            comboFilter.push(opFilter);
        }

        if ( self.tiOnly ) {
            tiOnlyFilter = [
                [ "traceByDateCode", true ],
                "or",
                [ "traceByHeatCode", true ],
                "or",
                [ "traceByLotCode", true ],
                "or",
                [ "traceByReceiverNumber", true ],
                "or",
                [ "traceBySerialNumber", true ],
                "or",
                [ "traceByShelfLife", true ],
                "or",
                [ "traceByTraceCode", true ],
                "or",
                [ "traceByUid", true ],
                "or",
                [ "traceByWorkOrder", true ],
                "or",
                [ "traceByInventoryItemNumber", true ]
            ];
            comboFilter.push(tiOnlyFilter);
            comboFilter.push([ [ "llSupplyType", "<>", "Bulk"  ] ]);
        }

        if (dataGrid && comboFilter.length > 0) {
            dataGrid.filter(comboFilter);
        }
    }

    getNullOrEmptyCheckGridFilter(columnName) {
        return [
            [ columnName, "=", null ],
            "or",
            [ columnName, "" ]
        ];
    }

    openAssetNumberFindForm() {
        this.formLoaded.assetnumber = true;
        this.timeout(() => {
            angular.element('#assetNumberQuery').modal('show');
            openAssetNumberFindForm(this, null, null, null, true);
        }, 0);
    }

    assetNumberFindFormGridClickOK(data) {
        angular.element('#assetNumberQuery').modal('hide');
        this.toolNumEntry.toolNum = data[0].toolNum;
    }

    reload() {
        this.$state.reload();
    }

    dismissPushUpdate() {
        angular.element('#sfeModal').modal('hide');
    }

    orderCloseValidation(woOperationStepRecord, ignoreTakingConfirmationToCloseWO) {
        let params = {
            "orderNum":     this.domain.selectedWorkOrderData.workOrder,
            "businessUnit": this.domain.selectedWorkOrderData.businessUnit
        };
        this.dataService.woCloseValidation(params)
            .then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    let orderCloseValidationResultsList = data.data.results;
                    let woCanClose = data.data.canClose;
                    if (woCanClose == "N" &&  orderCloseValidationResultsList.length > 0) {
                        let message;
                        let finalMessage = "";
                        for (let i = 0; i < orderCloseValidationResultsList.length; i++) {
                            message = orderCloseValidationResultsList[i];
                            finalMessage = finalMessage + "\n" + message;
                        }
                        this.warningMessage = finalMessage;
                        angular.element('#sfeWarningMess').modal('show');
                    } else {
                        if (ignoreTakingConfirmationToCloseWO) {
                            let params1 = this.getRequestParmasToCloseWorkOrder(woOperationStepRecord, false);
                            this.workOrderCompleteFunction(params1);
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage('DO_YOU_WANT_TO_UPDATE_THE_WORK_ORDER_STATUS_TO_COMPLETE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    let params1 = this.getRequestParmasToCloseWorkOrder(this.domain.currentOperationInfo.woOperationStepRecord, true);
                                    this.workOrderCompleteFunction(params1);
                                }
                            });
                        }
                    }
                }
            });
    }

    printTraveler() {
        this.includeBatchData = window.localStorage.getItem('includeBatchData') == "false" ? false : true;
        this.includeInstructions = window.localStorage.getItem('includeInstructions') == "false" ? false : true;
        this.includeTimeCharges = window.localStorage.getItem('includeTimeCharges') == "false" ? false : true;
        this.domain.opGridContainer = 'sfeOperationsGridContainer';
        this.domain.sfeOperationsGenericName = this.enums.SFE_OPERATIONS_LIST_GENERIC_NAME;
        this.loadOperationsList();
        this.domain.travelerReportGridConfig = this.getTravelerReportGridConfig();
        angular.element('#travelerReportModal').modal('show');
    }

    loadOperationsList() {
        if (this.domain.originalOperationGridData) {
            this.workOrderOperationsList = this.domain.originalOperationGridData;
            this.sfeOperationsGridData = this.workOrderOperationsList;
        }

        this.setOriginalOperationGridData(this.workOrderOperationsList);
    }

    getTravelerReportGridConfig(self) {
        let travelerReportGridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        travelerReportGridConfig['columns'] =  [
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      this.vari[0].OPERATION_STATUS,
                "cellTemplate": function (container, options) {
                    if ((options.data.openNcCount == 0) && (options.data.closedNcCount > 0)) {
                        container.addClass('tip-purple-background');
                    } else if ((options.data.openNcCount + options.data.closedNcCount) > 0 ) {
                        container.addClass('tip-red-background');
                    } else if (options.data.operationStatus == "W" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-light-blue-background');
                    } else if (options.data.operationStatus == "C" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-green-background');
                    } else if (options.data.operationStatus == "S" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-yellow-background');
                    } else if (options.data.operationStatus == "S" && (options.data.openFailchainNcCount > 0 )) {
                        container.addClass('tip-orange-background');
                    }
                    container[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
                },
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   this.vari[0].STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   this.vari[0].SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   this.vari[0].STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   this.vari[0].OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   this.vari[0].OPERATION_METHOD
            }
        ];
        travelerReportGridConfig['height'] = 400;
        //travelerReportGridConfig['width'] = 600;
        travelerReportGridConfig['bindingOptions'] = {
            "dataSource": 'vm.results',
        };
        travelerReportGridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.travelerReportSelectedSteps = e.selectedRowsData;
        };
        travelerReportGridConfig.selection = {
            "mode": 'multiple'
        };
        travelerReportGridConfig['stateStoring'] = initGridStateStoring(this, this.domain.opGridContainer, this.domain.sfeOperationsGenericName);

        return travelerReportGridConfig;
    }

    cancelTravelerReport() {
        angular.element('#travelerReportModal').modal('hide');
    }

    processTravelerReport () {
        // This was already buggy before I got to it. We need to add a check for if no Work Order Steps are selected.
        if (this.domain.travelerReportSelectedSteps.length < 1) {
            this.messageDialogBoxService.show(this.getVariMessage("MUST_SELECT_A_ROW"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            angular.element('#travelerReportModal').modal('hide');
            downloadFileFromServer('PUT', 'workOrderTravelerReport', this.prepParamsForReport());
        }
    }

    prepParamsForReport () {
        let params = {};
        params.workOrder = this.domain.selectedWorkOrderData.workOrder ? this.domain.selectedWorkOrderData.workOrder : "";
        params.businessUnit = this.domain.selectedWorkOrderData.businessUnit;
        params.partNumber = this.domain.selectedWorkOrderData.partNumber ? this.domain.selectedWorkOrderData.partNumber : "";
        params.schCompleteDate = this.domain.selectedWorkOrderData.schCompleteDate ? this.domain.selectedWorkOrderData.schCompleteDate : "";
        params.partRevision = this.domain.selectedWorkOrderData.partRevision ? this.domain.selectedWorkOrderData.partRevision : "";
        params.project = this.domain.selectedWorkOrderData.project ? this.domain.selectedWorkOrderData.project : "";
        params.jobdate = this.domain.selectedWorkOrderData.jobdate ? this.domain.selectedWorkOrderData.jobdate : "";
        params.workCenter = this.domain.selectedWorkOrderData.workCenter ? this.domain.selectedWorkOrderData.workCenter : "";
        params.serialNmber = this.domain.selectedWorkOrderData.serialNmber ? this.domain.selectedWorkOrderData.serialNmber : "";
        params.printOneReportForEachSerial = this.printOneReportForEachSerial ? this.printOneReportForEachSerial : false;
        params.woRoutingTemplate = this.domain.selectedWorkOrderData.woRoutingTemplate ? this.domain.selectedWorkOrderData.woRoutingTemplate : "";
        params.selectedWorkOrderSteps = this.getSelectedWorkOrderSteps();
        params.includeBatchData = this.includeBatchData;
        params.includeInstructions = this.includeInstructions;
        params.includeTimeCharges = this.userData.businessUnitObj.activateTimeCharging == 'T' ? this.includeTimeCharges : false;
        return params;
    }

    updateLocalStorage() {
        window.localStorage.setItem('includeBatchData', this.includeBatchData);
        window.localStorage.setItem('includeInstructions', this.includeInstructions);
        window.localStorage.setItem('includeTimeCharges', this.includeTimeCharges);
    }

    getSelectedWorkOrderSteps() {
        let workOrderStepsString = "";
        var i;
        for (i = 0; i < this.domain.travelerReportSelectedSteps.length; i++) {
            workOrderStepsString += this.domain.travelerReportSelectedSteps[i].stepOrder + " ";
        }
        return workOrderStepsString;
    }

    isRecordSelected() {
        return ((this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) ? !this.sfeViewOnly : false);
    }

    //get SN PwAdmin Data
    getSnPwadmin () {
        let self = this;
        if (this.objectIsEmpty(this.domain.snPwadmin)) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getSnPwAdmin( params )
                .then( data => {
                    $log.info( 'getSnPwAdmin: ', data.data );
                    if ( data.data.message ) {
                        self.warningMessage = data.data.message;
                        angular.element( "#warningMess" ).modal( "show" );
                    } else {
                        self.snPwadmin = data.data.snPwadmin;
                        self.domain.snPwadmin = data.data.snPwadmin;
                    }
                } );
        } else {
            this.snPwadmin = this.domain.snPwadmin;
        }
    }

    initGrids () {
        this.selectBOMPartRevContainer = GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION_CONTAINER;
        this.selectBOMPartRevGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION_GRID_GENERIC_NAME
        this.selectBOMPartRev = this.enums.SELECT_BOM_PART_REVISION;
        this.bomPartRevGridConfig = this.getBomPartRevisionGrid( this.vari[0] );
    }

    initModals () {
        $('#viewClockedTime').find('.modal-content').resizable({ "minWidth": 900, "minHeight": 800, "handles": 'e' });
        $('#recordTraceabilityModal').find('.modal-content').resizable({ "minWidth": 800, "handles": 'e' });
        $('#sfeWoBOMGrid').find('.modal-content').draggable({ "handle": '.modal-header, .modal-footer' });
    }

    getBomPartRevisionGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getBomPartRevListColumns( lang, this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady - getBomPartRevisionGrid', e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData( 0 )[0];
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        return gridConfig;
    }

    canCreateConfiguration ( selectedRows ) {
        let canUpdate = false;
        let canCreate = false;
        if ( selectedRows.length > 1 ) {
            canCreate = ( !this.domain.sfeViewOnly && this.isConfigurationRequired() && this.hasAllSerialsWithoutConfiguration( selectedRows ) );
        } else if ( selectedRows.length == 1 ) {
            canCreate = ( !this.domain.sfeViewOnly && this.isConfigurationRequired() && this.hasAllSerialsWithoutConfiguration( selectedRows ) );
            canUpdate = ( selectedRows[0].configCreated === 'T' && this.snPwadmin.allowConfigUpdate === 'T' && this.snSetup.enableConfigUpdate === 'T' ) ? true : false;
        }
        return canCreate || canUpdate;
    }

    hasAllSerialsWithoutConfiguration ( selectedRows ) {
        let createConfig = true;
        for ( let i = 0; i < selectedRows.length && createConfig; i++ ) {
            createConfig = selectedRows[i].configCreated === 'T' ? false : true;
        }
        if ( createConfig && selectedRows.length == 0 ) {
            createConfig = false;
        }
        return createConfig;
    }

    isConfigurationRequired () {
        if ( this.snPwadmin.allowConfigCreate === 'T' ) {
            return true;
        } else {
            return false;
        }
    }

    navigateToTc ( selectedRow ) {
        let params = {
            "serialNum":  selectedRow.serialNum,
            "partNumber": this.domain.selectedWorkOrderData.partNumber,
            "snSetup":    this.snSetup,
            "snPwadmin":  this.snPwadmin
        };
        // if ( this.fromState.indexOf( 'shopfloorexecution' ) !== -1 ) {
        this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail', params );
        // } else {
        // this.$state.go( 'app.traceableconfiguration.tcdetail', params );
        // }
    }

    clickConfiguration () {
        let dataGrid = getGridInstance( this.serialNumbersGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows.length > 1 ) {
            this.createTc();
        } else if ( selectedRows.length == 1 ) {
            if ( selectedRows[0].configCreated === 'T' ) {
                this.navigateToTc( selectedRows[0] );
            } else {
                this.createTc();
            }
        }
    }

    createTc () {
        this.tccTopView = this.getTccTop();
        this.tccMiddleView = this.getTccMiddle();
        this.tccBottomView = this.getTccBottom();
        let combinedArrayOfAllSection = [ this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
        let dataGrid = getGridInstance( this.serialNumbersGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        this.initCreateConfig( selectedRows );
        this.assignViewDataSourcesTc( this.tccTopView, this.tccMiddleView, this.tccBottomView );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'show' );
    }

    assignViewDataSourcesTc ( tccTopView, tccMiddleView, tccBottomView ) {
        this.assignUILayoutDataSources( tccTopView );
        this.assignUILayoutDataSources( tccMiddleView );
        this.assignUILayoutDataSources( tccBottomView );
    }

    initCreateConfig ( selectedRows ) {
        //check for Part Revision
        this.createConfigRowsData = selectedRows;
        this.startCreateConfig();
    }

    startCreateConfig () {
        this.tccData = {};
        let selectedRows = this.createConfigRowsData;
        this.tccData.workOrder =  this.domain.selectedWorkOrderData.workOrder ? this.domain.selectedWorkOrderData.workOrder : (this.snSetup ? this.snSetup.substWorkOrder : 'N/A');
        this.tccData.partNumber = this.domain.selectedWorkOrderData.partNumber;
        this.tccData.partRevision = this.domain.selectedWorkOrderData.partRevision ? this.domain.selectedWorkOrderData.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.serialNumberList = [];
        //When only one row is selected
        if ( selectedRows.length == 1 && selectedRows[0].serialNum ) {
            this.tccData.serialNumber = selectedRows[0].serialNum;
            this.tccData.serialNumberList.push( this.tccData.serialNumber );
            this.lookUpUIElementById.tccSerialNumber.isVisible = true;
            this.tccData.quantity = selectedRows[0].qtySn;
        } else if ( selectedRows ) {
            this.tccData.serialNumber = "";
            for ( let key in selectedRows ) {
                if ( selectedRows[key].serialNum ) {
                    this.tccData.serialNumberList.push( selectedRows[key].serialNum );
                }
                this.tccData.quantity = selectedRows[key].qtySn ? selectedRows[key].qtySn : 1;
            }
        }
        this.tccData.lotCode = '';
        this.tccData.serialListToSkipValidation = [];
        this.tccData.dateCode = '';
        this.tccData.heatCode = '';
        this.tccData.traceCode = '';
        this.lookUpUIElementById.tccOperationCode.isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        if ( this.snSetup && this.snSetup.activateTraceItemConfig == 'T' ) {
            //TODO enable this in future sprint as per req WR-III-35482-0107.15
        } else {
            this.lookUpUIElementById.tccLotCode.isReadOnly = false;
            this.lookUpUIElementById.tccDateCode.isReadOnly = false;
            this.lookUpUIElementById.tccHeatCode.isReadOnly = false;
            this.lookUpUIElementById.tccTraceCode.isReadOnly = false;
        }
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        let self = this;
        this.defaultOperationWarningMessage = self.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
        this.assignViewDataSourcesTc( this.tccTopView, this.tccMiddleView, this.tccBottomView );
        this.getUserPreference().then( () => {
            if ( self.enableDefaultOperationCodeForNewTC && self.promptWhenSNAssignTCCreateIsInited ) {
                angular.element( '#warningMessYesNoUseDefaultOperation' ).modal( 'show' );
                self.defaultOperationWarningMessage = self.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
            } else if ( self.enableDefaultOperationCodeForNewTC ) {
                self.useDefaultOpCode( true );
            } else if ( !self.enableDefaultOperationCodeForNewTC ) {
                self.useDefaultOpCode( false );
            }
        } );
    }

    retrivePartRev () {
        let params = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.domain.selectedWorkOrderData.workOrder,
            "partNumber":   this.domain.selectedWorkOrderData.partNumber,
            "businessUnit": this.domain.selectedWorkOrderData.businessUnit,
            "partRevision": this.domain.selectedWorkOrderData.partRevision
        };
        return this.getConfigurationPartRev( params ).then( data =>{
            this.configurationPartRev = data.partRev ? data.partRev : this.domain.selectedWorkOrderData.partRevision ? this.domain.selectedWorkOrderData.partRevision : this.snSetup.substPartRev;
            if ( data.message ) {
                if ( data.message == "NO_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    angular.element( '#noTcBomWarningMessYesNo' ).modal( 'show' );
                } else if ( data.message == "SINGLE_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.vari[0].SINGLE_TC_BOM_FIND_WANT_TO_YES_NO;
                    this.partRevWarningMessage = partRevWarningMessage.replace( "%1%", this.configurationPartRev );
                    angular.element( '#singleTcBomWarningMessYesNo' ).modal( 'show' );
                } else if ( data.message == "MULTIPLE_TC_BOM_FOUND" ) {
                    this.snBOMUpperList = data.snBOMUpperList;
                    this.multipleTCBom = true;
                    angular.element( '#bomPartRevisionModal' ).modal( 'show' );
                    if (this.snBOMUpperList.length > 0) {
                        getGridInstance(this.selectBOMPartRevContainer).selectRows(this.snBOMUpperList[0], false);
                    }
                } else {
                    this.warningMessage = data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } else {
                this.createTCConfig();
            }
        } );
    }

    noTcBomModalResponseYes () {
        this.onlyCreateSNUpper = true;
        this.createTCConfig();
    }

    noTcBomWarningResponse () {
        angular.element( '#noTcBomWarningMessYesNo' ).modal( 'hide' );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
    }

    singleTcBomWarningResponse () {
        angular.element( '#singleTcBomWarningMessYesNo' ).modal( 'hide' );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
    }

    singleTcBomModalResponseYes () {
        this.createTCConfig();
    }

    getUserPreference () {
        let params = {
            "loginId": this.userData.loginId,
        };
        return this.dataService.getUserPref( params ).then( result =>{
            if ( result.data.ldata ) {
                let userPrefdata = JSON.parse( result.data.ldata );
                this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
                this.ClockOffCompletingSFEOP = userPrefdata.ClockOffCompletingSFEOP;
            } else {
                this.enableDefaultOperationCodeForNewTC = false;
                this.defaultOperationCode = '';
                this.promptWhenSNAssignTCCreateIsInited = false;
                this.ClockOffCompletingSFEOP = false;
            }
        } );
    }

    useTraceableBOM ( confirmUse ) {
        if ( !confirmUse ) {
            this.tccData.useTraceBom = "F";
        } else {
            this.tccData.useTraceBom = "T";
        }
        angular.element( '#warningMessYesNoUseTraceableBom' ).modal( 'hide' );
        this.createConfig( true );
    }

    useDefaultOpCode ( confirmUse ) {
        if ( !confirmUse ) {
            this.tccData.operationCode = this.snSetup.defaultOpcodeConfig;
        } else {
            this.tccData.operationCode = this.defaultOperationCode;
        }
        this.assignViewDataSourcesTc( this.tccTopView, this.tccMiddleView, this.tccBottomView );
        angular.element( '#warningMessYesNoUseDefaultOperation' ).modal( 'hide' );
    }

    createTCConfig () {
        // if ( this.snSetup.useAllRevsWhenUsingBom == "T" && this.tccData.workOrder == "N/A" ) {
        //     let params = {
        //         "workOrder":    this.tccData.workOrder,
        //         "businessUnit": this.domain.selectedWorkOrderData.businessUnit,
        //         "partNumber":   this.tccData.partNumber
        //     };
        //     this.getTraceableBOMUpper( params ).then ( ( data ) => {
        //         if ( data.message ) {
        //             this.warningMessage = data.message;
        //             angular.element( '#warningMess' ).modal( 'show' );
        //         } else {
        //             if ( data.snBOMUpperList.length > 0 ) {
        //                 this.snBOMUpperList = data.snBOMUpperList;
        //                 this.bomPartRevExits = true;
        //                 angular.element( '#bomPartRevisionModal' ).modal( 'show' );
        //             } else {
        //                 this.createConfig();
        //             }
        //         }
        //     } );
        // } else {
        this.createConfig();
        // }
    }

    createConfig ( useTraceableBomConfirmed ) {
        $log.info( "createConfig" );
        //Ask user to use traceable config BOM
        if ( !useTraceableBomConfirmed ) {
            if ( this.tccData.useTraceBom === 'F' && this.snPwadmin.promptUserForBom === 'T' ) {
                angular.element( '#warningMessYesNoUseTraceableBom' ).modal( 'show' );
                this.warningMessage = this.vari[0].DO_YOU_WANT_TO_USE_BOM;
                return;
            }
        }
        let self = this;
        let params = angular.copy( this.tccData );
        if ( this.bomPartRevExits ) {
            params.partRevision = this.BOMPartRevRowSelectedData.ulPartRev;
            this.bomPartRevExits = false;
        } else {
            params.partRevision = this.configurationPartRev ? this.configurationPartRev :  (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        }
        params.skipOperationCodeValidation = this.skipOperationCodeValidation ? this.skipOperationCodeValidation : false;
        params.skipBomUpperLevelValidation = this.skipBomUpperLevelValidation ? this.skipBomUpperLevelValidation : false;
        params.onlyCreateSNUpper = this.onlyCreateSNUpper ? this.onlyCreateSNUpper : false;
        params.loginId = this.userData.loginId;
        params.businessUnit = this.domain.selectedWorkOrderData.businessUnit;
        this.doCreateTc( params ).then ( ( data ) => {
            self.failedSerialList = [];
            if ( data.message ) {
                if ( data.message == "INVALID_OPERATION_CODE" ) {
                    if ( self.snSetup.operationValidate === 'V' || self.snSetup.operationValidate === 'N' ) {
                        self.validationWarningMessage = self.vari[0].WARNING_ENTER_VALID_OPERATION_CODE;
                        self.tccData.operationCode = "";
                        self.operationCodeField = true;
                        angular.element( '#validationWarningMess' ).modal( 'show' );
                    }
                    if ( self.snSetup.operationValidate === 'L' ) {
                        self.validationWarningMessage = self.vari[0].SOFT_OPERATION_CODE_YES_NO;
                        self.operationCodeField = true;
                        angular.element( '#validationWarningMessYesNo' ).modal( 'show' );
                    }
                } else if ( data.message == "NO_TRACEABLE_BOM_FOR_PN" ) {
                    self.validationWarningMessage = self.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    self.NO_TRACEABLE_BOM_FOR_PN = true;
                    angular.element( '#validationWarningMessYesNo' ).modal( 'show' );
                } else if ( data.message == "INVALID_SERIAL_NUM" ) {
                    self.failedSerialList = data.invalidSerialList;
                    let serial = null;
                    if ( self.failedSerialList.length > 0 ) {
                        serial = self.failedSerialList[0]; //Always display error for first failed serial in list
                    }
                    if ( self.snSetup.cnfgUSnValidate === 'V' ) {
                        self.validationWarningMessage = self.vari[0].PREVENT_INVALID_SERIAL_NUM;
                        self.serialNumberValidationFailed = true;
                        self.validationWarningMessage = self.validationWarningMessage.replace( "%1%", self.tccData.partNumber );
                        self.validationWarningMessage = self.validationWarningMessage.replace( "%2%", serial );
                        angular.element( '#validationWarningMess' ).modal( 'show' );
                    }
                    if ( self.snSetup.cnfgUSnValidate === 'L' ) {
                        self.validationWarningMessage = self.vari[0].WARN_INVALID_SERIAL_NUM;
                        self.serialNumberValidationFailed = true;
                        self.validationWarningMessage = self.validationWarningMessage.replace( "%1%", self.tccData.partNumber );
                        self.validationWarningMessage = self.validationWarningMessage.replace( "%2%", serial );
                        angular.element( '#validationWarningMessYesNo' ).modal( 'show' );
                    }
                } else if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    self.warningMessage = data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } else {
                // angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
                for ( let responseRows in data.assignedSerialNumberList ) {
                    for ( let rows in self.serialNumbersGridData ) {
                        if ( self.serialNumbersGridData[rows].serialNum === data.assignedSerialNumberList[responseRows].serialNum ) {
                            self.serialNumbersGridData[rows].configCreated = data.assignedSerialNumberList[responseRows].configCreated;
                        }
                    }
                }
            }
        } );
    }

    cancelPartRevSelect () {
        angular.element( '#bomPartRevisionModal' ).modal( 'hide' );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
    }

    partRevFromModal () {
        this.createConfig(true);
    }

    warningResponse () {
        if ( this.operationCodeField ) {
            if ( this.snSetup.operationValidate === 'L' ) {
                angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
                    $( '#operationCode' ).focus();
                } );
            } else {
                angular.element( '#validationWarningMess' ).on( 'hidden.bs.modal', ( e ) => {
                    $( '#operationCode' ).focus();
                } );
            }
            this.tccData.operationCode = "";
            this.skipOperationCodeValidation = false;
            this.operationCodeField = false;
        }
        if ( this.serialNumberValidationFailed ) {
            //Auto select first row with invalid serial number
            let dataGrid = getGridInstance( this.serialNumbersGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( this.failedSerialList.length > 0 ) {
                for ( let i = 0; i < selectedRows.length ; i++ ) {
                    if ( selectedRows[i].serialNum == this.failedSerialList[0] ) {
                        dataGrid.selectRows( selectedRows[i], false );
                    }
                }
            }
            this.skipSerialNUmberValidation = false;
            this.serialNumberValidationFailed = false;
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            angular.element( '#validationWarningMessYesNo' ).modal( 'hide' );
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = false;
        }
    }

    modalResponseYes () {
        if ( this.operationCodeField ) {
            angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
                $( '#operationCode' ).blur();
            } );
            this.skipOperationCodeValidation = true;
            this.operationCodeField = false;
        }
        if ( this.serialNumberValidationFailed ) {
            if ( this.failedSerialList.length > 0 ) {
                this.tccData.serialListToSkipValidation.push( this.failedSerialList[0] );
            }
            // this.tccData.skipSerialPartValidation = true;
            this.serialNumberValidationFailed = false;
            this.createConfig(true);
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            angular.element( '#validationWarningMessYesNo' ).modal( 'hide' );
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = true;
            this.createConfig(true);
        }
    }

    // BEGINNING OF CODE FOR GENERATING TRACEABLE CONFIGURATIONS

    getConfigurationPartRev ( params ) {
        return this.dataService.getConfigurationPartRev( params ).then ( data => data.data );
    }

    getTraceableBOMUpper ( params ) {
        return this.dataService.getTraceableBOMUpper( params ).then ( data => data.data );
    }

    getTccTop () {
        let tccTopView = [
            {
                "id":               "tccOperationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "operationCode",
                "ngClickEventName": "openOperationFind"
            },
            {
                "id":               "tccWorkOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "workOrder",
                "ngClickEventName": "openTccWorkOrderFind",
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "partNumber",
                "ngClickEventName": "openTccPartFind"
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "maxlength":      20,
                "bindValue":      "partRevision"
            },
            {
                "id":             "tccSerialNumber",
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "serialNumber"
            }
        ];
        return tccTopView;
    }

    getTccMiddle () {
        let tccMiddleView = [
            {
                "id":             "tccQuantity",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "quantity"
            },
            {
                "id":             "tccLotCode",
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "lotCode"
            },
            {
                "id":             "tccDateCode",
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "dateCode"
            },
            {
                "id":             "tccHeatCode",
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "heatCode"
            },
            {
                "id":             "tccTraceCode",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "traceCode"
            },
            {
                "id":             "tccReceiverNum",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "receiverNum"
            }
        ];
        return tccMiddleView;
    }

    getTccBottom () {
        let tccBottomView = [
            {
                "id":             "useTraceBom",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_TRACE_BOM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "useTraceBom"
            },
            {
                "id":             "usePickList",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_WO_PICK_LIST",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "usePickList"
            },
            {
                "id":             "ulComments",
                "elementType":    "textarea",
                "displayLabelID": "UPPER_LEVEL_COMMENTS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "ulComments"
            }
        ];
        return tccBottomView;
    }

    getBomPartRevListColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ulPartRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            }

        ];
    }

    doCreateTc ( params ) {
        return this.dataService.createTc( params ).then ( data => data.data );
    }

    // getSnSetup () {
    //     let self = this;
    //     return this.dataService.getSnSetup().then( data => {
    //         $log.info( 'getSnSetup: ', data );
    //         let message = data.data.message;
    //         if ( message ) {
    //             self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
    //             angular.element( '#warningMess' ).modal( 'show' );
    //         } else {
    //             self.snSetup = data.data.snSetup;
    //         }
    //     } );
    // }

    openOperationFind (fromGroupCreationPrompt) {
        let opFindParams = {};
        if (fromGroupCreationPrompt) {
            this.operationFindFormSelect = 'GroupCreationBySelectSerial';
            opFindParams.unsetAll = true;
            opFindParams.allowGrpOpCompletion = 'T';
            opFindParams.planNumber = 0;
            opFindParams.fixedPlanNumber = true;
        } else {
            opFindParams.appliesTo = [ "APPLIES_TO_ROUTING" ];
            this.operationFindFormSelect = 'TCC';
        }
        openOperationFindForm ( this, opFindParams );
    }

    // selectOperationFind ( selectedRow ) {
    //     angular.element( '#OperationFind' ).modal( 'hide' );
    //     if ( selectedRow ) {
    //         this.tccData.operationCode = selectedRow[0].operationCode;
    //     }
    // }

    isTimeLapseEndTimeStampDisabled() {
        return (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord
            && this.domain.currentOperationInfo.woOperationStepRecord.operationStatus == 'C')
            || this.objectIsEmpty(this.domain.currentSelectedBatch) || !this.domain.currentSelectedBatch.batchNumber || this.domain.batchLockedByOther;
    }

    getTimeLapseInfoGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.shopFloorExecutionService.getTimeLapseInfoGridColumns(this.vari[0]);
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
        gridConfig.height = 150;
        return gridConfig;
    }

    getTimeLapseCommencementGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.shopFloorExecutionService.getTimeLapseCommencementGridColumns(this.vari[0]);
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

    getTimeLapseCompletionGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.shopFloorExecutionService.getTimeLapseCompletionGridColumns(this.vari[0]);
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.height = 200;
        return gridConfig;
    }

    prevalidatePreReleaseMaterial( completeAll, groupManagementInfo ) {
        // Per discussion with Jim, TCM pre-release materials check is out of scope for this ticket. -tab 9/24/2020

        // let allowProcessPreReleaseTcm = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.allowProcessPreReleaseTcm : groupManagementInfo.allowProcessPreReleaseTcm;
        // let customDataCaptureSource = this.objectIsEmpty(groupManagementInfo) ? this.customDataCaptureView : this.customDataCaptureInstView;
        // if (allowProcessPreReleaseTcm == 'T') {
        //     return;
        // }

        // let batches = [];
        // if (completeAll && this.domain.batchList && this.domain.batchList.length > 0) {
        //     batches = angular.copy(this.domain.batchList);
        // } else if (!completeAll) {
        //     if (!this.objectIsEmpty(groupManagementInfo)) {
        //         let batch = {
        //             "sfeBatchRecordsPk": groupManagementInfo.sfeBatchRecordsPk,
        //             "revision":          groupManagementInfo.batchRevision,
        //             "status":            groupManagementInfo.status,
        //             "quantity":          groupManagementInfo.quantity,
        //             "snsn":              groupManagementInfo.minStepSn,
        //             "batchNumber":       groupManagementInfo.batchNumber
        //         };
        //         batches.push(batch);
        //     } else if (!this.objectIsEmpty(this.domain.currentSelectedBatch)) {
        //         batches.push(this.domain.currentSelectedBatch);
        //     }
        // }
        // let timeControlledEvents = [];
        // for (let batchIndex in batches) {
        //     let batchRecord = batches[batchIndex];
        //     timeControlledEvents.concat(this.customElementsDataFromDb.filter(row => {
        //         let timeControlledDataCapture = customDataCaptureSource.filter(record => record.elementId === row.elementId && row.batchNumber == batchRecord.batchNumber);
        //         if (timeControlledDataCapture && timeControlledDataCapture.length > 0) {
        //             return timeControlledDataCapture[0].elementType === 'timeControlled';
        //         } else {
        //             return false;
        //         }
        //     }));
        // }

        this.domain.failedPreReleaseMaterialSerialNumbers = {};

        // for (let event of timeControlledEvents) {
        //     let allocatedMaterials = this.customElementMaterialAllocation[event.elementId];
        //     let isPreRelease = event.serialNum in this.domain.failedPreReleaseMaterialSerialNums ?
        //         this.domain.failedPreReleaseMaterialSerialNums[event.serialNum] : false;
        //     for (let material of allocatedMaterials) {
        //         if (material.preReleaseState == 'T') {
        //             isPreRelease = true;
        //             break;
        //         }
        //     }
        //     this.domain.failedPreReleaseMaterialSerialNumbers[event.serialNum] = isPreRelease;
        // }
    }

    preCompletionValidation(serialNumberList, completeAll, groupManagementInfo, isStepAlreadyReversedFromComplete) {
        if (isStepAlreadyReversedFromComplete) {
            return Promise.resolve();
        } else {
            return this.prevalidate(serialNumberList, completeAll, groupManagementInfo);
        }
    }

    prevalidate(serialNumberList, completeAll, groupManagementInfo) {
        this.prevalidatePreReleaseMaterial(completeAll, groupManagementInfo);
        $log.info("clockOnValidateSerialNumbers");
        let currentOp = this.domain.currentOperationInfo;
        var params = {
            "workOrder":     this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "operation":     this.objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.operationCode : groupManagementInfo.operationCode,
            "stepOrder":     this.objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrder : groupManagementInfo.stepOrder,
            "subStepOrder":  this.objectIsEmpty(groupManagementInfo) ? currentOp.woOperationStepRecord.stepOrderSub : groupManagementInfo.stepOrderSub,
            "serialNumbers": serialNumberList ? serialNumberList.map(item => item.serialnum) : [],
        };
        let nextIdx;
        let nextOp;
        if (!this.objectIsEmpty(groupManagementInfo) && groupManagementInfo.allOpStepsForWo && groupManagementInfo.allOpStepsForWo.length > 0) {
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
        return this.dataService.clockOnValidation(params).then(data => {
            this.domain.clockOnValidationResponseForOpCompletion = data.data;
            if (data.data.message) {
                self.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#warningModalParent').modal('show');
            } else {
                let preventIfPriorIncomplete = (this.objectIsEmpty(groupManagementInfo)) ? self.domain.currentOperationInfo.operation.preventIfPriorIncomplete : groupManagementInfo.preventIfPriorIncomplete;
                if (preventIfPriorIncomplete == "T" && data.data.failedOpList.length > 0) {
                    this.setFailedOpSerialNumbers(data.data.failedOpList, groupManagementInfo);
                } else {
                    for (let serialNumber of data.data.openNcList) {
                        this.domain.openNcSerialNumbers[serialNumber] = true;
                    }
                }
            }
        });
    }

    initiateTimeLapseWarning() {
        this.timeLapseWarningDeferred = this.$q.defer();
        this.timeLapseCommencementGridConfig = this.getTimeLapseCommencementGridConfig();
        this.timeLapseCompletionGridConfig = this.getTimeLapseCompletionGridConfig();
        var firstData = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList[this.currentTimeLapseWarneBatchIndex];
        var dateTimeRow = firstData.dateTimeRow;
        dateTimeRow.completionDate = this.frmtDateToDate(firstData.completionDate);
        this.timeLapseCommencementGridData = [ dateTimeRow ];
        this.timeLapseWarningData = {};
        this.timeLapseWarningData.currentTime = this.frmtDateToDate(this.timeLapseWarningResponseData.currentDate);
        this.domain.timeLapseBatchSelectGridData = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseBatchSelectList;
        this.setStatusTimeLapseWarningBatchSelectList(this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList, this.domain.timeLapseBatchSelectGridData );
        if (firstData.gridRows && firstData.gridRows.length > 0) {
            this.setTimeLapseAttributeValuesToGridRows(firstData.gridRows, this.timeLapseWarningResponseData.timeLapseEventsData[0].attribute);
            if (dateTimeRow.completionDate) {
                var elapsedTime = this.getTimeLapseDuration(this.timeLapseWarningData.currentTime, dateTimeRow.completionDate);
                var maxDurationRow = firstData.gridRows.find(x => x.maxDuration);
                var warnMinuteRow = firstData.gridRows.find(x => x.warnMinutes);
                if (warnMinuteRow) {
                    this.timeLapseWarningData.warningDate = getDateAfterDuration(warnMinuteRow.warnMinutes);
                }
                if (maxDurationRow) {
                    this.timeLapseWarningData.mustCompletionDate = getDateAfterDuration(maxDurationRow.maxDuration);
                }
                firstData.gridRows.forEach(row => {
                    row.elapsedTime = elapsedTime;
                });
            }
            this.timeLapseCompletionGridData = firstData.gridRows;
        }
        angular.element('#timeLapseWarningModal').modal('show');

        function getDateAfterDuration(duration) {
            var warnDate = angular.copy(dateTimeRow.completionDate);
            warnDate.setMinutes( warnDate.getMinutes() + duration );
            return warnDate;
        }

        return this.timeLapseWarningDeferred.promise;
    }

    closeTimeLapseWarning() {
        angular.element('#timeLapseWarningModal').modal('hide');
        this.timeLapseWarningDeferred.resolve();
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
        this.elementIdtoCustomElement = {};
        this.customDataCalcGridContainer = "sfeCustomDataCalcGridContainer";
        this.customDataCalcGridGenericName = "sfeCustomDataCalcGridGenericName";
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
        this.customDataCalcGridData = {};
        this.currentCustomGrid = {};
        this.currentSnCustomData = {};
        this.editCustomDataRow = {};
        this.numOfCustomRows = {};
    }

    getCustomDataCalcGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TEST_NAME
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'valueDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.VALUE_DESCRIPTION
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang.VARIABLE_ACTUAL,
                "cellTemplate": function ( container, options ) {
                    container[0].innerText = Number(options.data.measure).toFixed(4);
                    if ( options.data.retrievalMethod == 'Formula' ) {
                        container.addClass('readonly');
                    }
                    if (options.data.toleranceMin && options.data.toleranceMax) {
                        if (options.data.measure) {
                            let measureVar = options.data.measure ? Number(options.data.measure) : 0;
                            let minVar = Number(options.data.toleranceMin);
                            let maxVar = Number(options.data.toleranceMax);
                            if (measureVar >= minVar
                                && measureVar <= maxVar) {
                                container.addClass('tip-green-background');
                            } else {
                                container.addClass('tip-red-background');
                            }
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    "retrievalMethod",
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.RETRIEVAL_METHOD,
                "lookup":       {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "Method",
                    "displayExpr": "Method"
                },
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'deviceId',
            //     "caption":   lang.DEVICE_ID
            // },
            {
                "alignment":    'center',
                "dataField":    'toleranceMin',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MIN
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMax',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MAX
            },
            {
                "alignment":    'center',
                "dataField":    'formula',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.FORMULA,
                "minWidth":     300
            }
        ];
        return columns;
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'true'
        };
        gridConfig['height'] = 350;
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig['editing'] =  { "mode": 'cell' };
        gridConfig.onContentReady = ( e ) => {
            $log.info('onContentReady - getCustomDataCalcGridConfig', e);
            let id = Number(e.element[0].id.replace("sfeCustomDataCalcGridContainer", ""));
            var dataGrid = getGridInstance(this.customDataCalcGridContainer + id);
            self.customDataCalcGridInstance = e.component;
        };
        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                if (e.dataField == "measure") {
                    if (e.row.data.retrievalMethod == "Formula" || this.objectIsEmpty(this.domain.currentSelectedBatch) || !this.domain.currentSelectedBatch.batchNumber) {
                        e.editorOptions.readOnly = true;
                    } else {
                        e.editorOptions.readOnly = false;
                    }
                }
                if (self.recordIsViewOnly) {
                    e.editorOptions.readOnly = true;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
        };

        gridConfig['onRowUpdated'] = (e) => {
            const isNewBatchRecord = self.isNullOrEmpty(lodash.get(self, "domain.currentSelectedBatch.sfeBatchRecordsPk", 0));
            if (!isNewBatchRecord && (self.domain.lockedBatchPk != self.domain.currentSelectedBatch.sfeBatchRecordsPk || self.domain.batchLockedByOther)) {
                self.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                    if (self.domain.lockedBatchPk == self.domain.currentSelectedBatch.sfeBatchRecordsPk && !self.domain.batchLockedByOther) {
                        let id = Number(e.element[0].id.replace("sfeCustomDataCalcGridContainer", ""));
                        self.editCustomDataRow[id] = true;
                        self.editedCustomDataCalcId = id;
                        self.evaluateFormula(id);
                    }
                });
            } else {
                let id = Number(e.element[0].id.replace("sfeCustomDataCalcGridContainer", ""));
                self.editCustomDataRow[id] = true;
                self.editedCustomDataCalcId = id;
                self.evaluateFormula(id);
            }
        };

        // gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        // };

        return gridConfig;
    }

    cancelCustomDataChanges(customCalcElement) {
        this.customDataCalcGridData[customCalcElement.id] = angular.copy(this.currentCustomGrid[customCalcElement.id]);
        this.editCustomDataRow[customCalcElement.id] = false;
        this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
    }

    showWarnForToleranceOutOfRange(customCalcElement) {
        for (let index = 0; index < this.customDataCalcGridData[customCalcElement.id].length; index++) {
            let row = this.customDataCalcGridData[customCalcElement.id][index];
            if (row.measure && row.toleranceMin && row.toleranceMax) {
                if (Number(row.measure) < Number(row.toleranceMin) || Number(row.measure) > Number(row.toleranceMax)) {
                    let message = this.vari[0].ONE_OR_MORE_CUSTOM_DATA_CALCULATIONS_ARE_NOT_WITHIN_TOLERANCE;
                    message = message.replace("%1%", customCalcElement.label);
                    return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(res => res == this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
        return Promise.resolve(true);
    }

    saveCustomDataChanges(customCalcElement, groupManagementInfo) {
        if (!this.doBatchValidation(groupManagementInfo)) {
            return;
        }

        if (!this.objectIsEmpty(groupManagementInfo)) {
            let params = {
                "snsn":         groupManagementInfo.minStepSn,
                "businessUnit": this.userData.businessUnit,
                "elementId":    customCalcElement.id,
                "batchNumber":  groupManagementInfo.batchNumber
            };
            this.dataService.getCustomDataCalcRunTimeDataForSn(params).then(data => {
                if (data.data.message) {
                    let msg = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.customData) {
                        groupManagementInfo.snCustomDataCalc = data.data.customData;
                    }
                    this.saveCustomDataToDb(customCalcElement, groupManagementInfo);
                }
            });
        } else {
            this.saveCustomDataToDb(customCalcElement, groupManagementInfo);
        }
    }

    saveCustomDataToDb(customCalcElement, groupManagementInfo) {
        let customDataCalc = {};
        var gridData = [];
        customDataCalc.customGrid = this.customDataCalcGridData[customCalcElement.id];
        let gridString = JSON.stringify(customDataCalc);
        let snCustomDataCalc = this.currentSnCustomData[customCalcElement.id] ? angular.copy(this.currentSnCustomData[customCalcElement.id]) : null;
        if (!this.objectIsEmpty(groupManagementInfo) && !this.objectIsEmpty(groupManagementInfo.snCustomDataCalc)) {
            snCustomDataCalc = groupManagementInfo.snCustomDataCalc;
        }
        if (snCustomDataCalc) {
            snCustomDataCalc.customDataCalc = gridString;
        }
        let params = {
            "snCustDataCalc": snCustomDataCalc,
            "businessUnit":   this.userData.businessUnit
        };
        this.dataService.saveCustomDataCalcRunTimeDataForSn(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.messsage;
                angular.element('#sfeWarningMess').modal('show');
            } else {
                if (data.data.snCustDataCalc) {
                    if (!this.objectIsEmpty(groupManagementInfo)) {
                        return;
                    }
                    this.currentSnCustomData[customCalcElement.id] = data.data.snCustDataCalc;
                    let customData = data.data.snCustDataCalc.customDataCalc;
                    gridData = JSON.parse(customData).customGrid;
                    this.editCustomDataRow[customCalcElement.id] = false;
                    this.editedCustomDataCalcId = null;
                    let finalValue = 0;
                    var i = 0;
                    for (; i < this.customDataCalcGridData[customCalcElement.id].length ; i++) {
                        if (this.customDataCalcGridData[customCalcElement.id][i].finalChekbox == "T") {
                            this.customElementData[customCalcElement.id] = this.customDataCalcGridData[customCalcElement.id][i].measure;
                        }
                    }
                    this.savedCustomDataCalcElementId = customCalcElement.id;
                    this.preventReload = true;
                    //This variable is for saving custom data calculation number value
                    this.customCalcNeedToBeSaved = true;
                    this.saveInitCustomElementsData(groupManagementInfo);
                } else {
                    gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[customCalcElement.id]);
                    this.manipulateCustomGridData(gridData);
                }
                this.isCustomElementEdited = false;
                this.domain.isBatchRecordEdited = false;
                this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
                this.editCustomDataRow = {};
            }
        });
    }

    manipulateCustomGridData(gridData) {
        for (let i = 0 ;i < gridData.length;i++) {
            if (gridData[i].finalChekbox == "T") {
                gridData[i].measure = customCalcElement ? this.customElementData[customCalcElement.elementId] ? this.customElementData[customCalcElement.elementId] : "" : "";
            } else {
                gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
            }
        }
        this.customDataCalcGridData[customCalcElement.id] = angular.copy(gridData);
        this.numOfCustomRows[customCalcElement.id] = this.customDataCalcGridData[customCalcElement.id].length;
        this.currentCustomGrid[customCalcElement.id] = angular.copy(this.customDataCalcGridData[customCalcElement.id]);
    }

    goBackCustom(customCalcElement) {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer + customCalcElement.id);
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

    goForwardCustom(customCalcElement) {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer + customCalcElement.id);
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

    goFirstCustom(customCalcElement) {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer + customCalcElement.id);
        if (dataGrid) {
            let rowIndex = 0;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    goLastCustom(customCalcElement) {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer + customCalcElement.id);
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = rows.length - 1;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    getMachineDataParams(element) {
        let params = {};
        if (element.elementType === 'input' || element.elementType === 'number' || element.elementType === 'spcDataEntry') {
            params.machineDataRetrievalMethod = this.machineDataRetrievalMethod || "";
            params.deviceId = this.deviceId || "";
            params.testName = this.testName || "";
        } else {
            let dataGrid = getGridInstance(this.customDataCalcGridContainer + element.id);
            let selectedRow = dataGrid.getSelectedRowsData()[0];
            params.machineDataRetrievalMethod = '';
            params.deviceId = selectedRow.deviceId ? selectedRow.deviceId : (this.deviceId ? this.deviceId : "");
            params.testName = selectedRow.testName ? selectedRow.testName : (this.testName ? this.testName : "");

            if (this.machineRetrievalMethods[selectedRow.retrievalMethod]) {
                params.machineDataRetrievalMethod = this.machineRetrievalMethods[selectedRow.retrievalMethod];
            }
        }

        params.orderNumber = this.domain.selectedWorkOrderData.workOrder;
        params.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
        params.stepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
        params.stepOrderSub = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
        return params;
    }

    disableForwardCustom(customCalcElement) {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer + customCalcElement.id);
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

    disableBackCustom(customCalcElement) {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer + customCalcElement.id);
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

    evaluateFormula(id) {
        for (let item in this.customDataCalcGridData[id]) {
            if (!this.isNullOrEmpty(this.customDataCalcGridData[id][item].formula)) {
                let identifierValues = {};
                this.customDataCalcGridData[id].forEach(element => {
                    identifierValues[element.identifier] = element.measure ? Number(element.measure) : 0;
                });
                let currentFormula = this.customDataCalcGridData[id][item].formula;
                for (let key in identifierValues) {
                    currentFormula = currentFormula.split(key).join(identifierValues[key]);
                }
                this.customDataCalcGridData[id][item].measure = eval(currentFormula);
            }
        }
        //getGridInstance(this.customDataCalcGridContainer + id).refresh();
    }

    validateCustomDataCalculationSegment(completeAll) {
        let batches = [];
        if (completeAll && this.domain.batchList && this.domain.batchList.length > 0) {
            batches = angular.copy(this.domain.batchList);
        } else if (!completeAll && !this.objectIsEmpty(this.domain.currentSelectedBatch)) {
            batches.push(this.domain.currentSelectedBatch);
        }
        var i = 0;
        for (; i < this.customDataCaptureView.length;) {
            if (this.customDataCaptureView[i].elementType == 'customDataCalculation'
               && this.customDataCaptureView[i].dataCaptureLevel == 'O') {
                batches.forEach(batchRecord => {
                    this.customElementData = {};
                    this.updateView(this.customElementsDataFromDb, null, batchRecord, true);
                    if (!this.customElementData[this.customDataCaptureView[i].elementId]) {
                        let warningMessage = this.getVariMessage("THE_CUSTOM_DATA_CALCULATION_FORM_ASSOCIATED_HAVE_NOT_BEEN_COMPLETED");
                        warningMessage = warningMessage.replace("%1%", this.customDataCaptureView[i].label);
                        warningMessage += "in " + batchRecord.batchNumber;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }
                });
                i++;
            } else {
                i++;
            }
        }
        return true;
    }

    dataCollectionClicked(event) {
        this.triggerAutomaticBatchCreationForSingleQtyWO(this.customDataCaptureView, false);
        if (this.selectedTab == '') {
            var element = this.customDataCaptureView.find(x => x.elementType == 'timeControlled');
            var showMaterialExpirationPrompt = element && element.requireInventoryItems == 'T' ? true : false;
            let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement ? this.domain.selectedGroupManagementWoTabListingRow : null;
            this.loadPromptInventoryGridData(showMaterialExpirationPrompt, groupManagementInfo);
            let pieceLevelDataGridInstance = getGridInstance(this.pieceLevelDataCaptureGridContainer);
            if (pieceLevelDataGridInstance) {
                pieceLevelDataGridInstance.refresh();
            }
            this.shopDataModalOnScroll();
        }
    }

    clearInventoryItemNumber() {
        this.domain.submitData.invItemNumber = '';
    }

    openItemNumberFindForm(idx) {
        this.selectedTab = 'mtffrtraceability';
        this.itemRowIdx = idx;
        this.formLoaded.inventoryitemnumber = true;
        this.timeout(() => {
            openInventoryItemNumberFindForm(this);
        }, 100);
    }

    openInventoryItemNumberFindForm(selectedTab) {
        this.selectedTab = selectedTab;
        this.itemRowIdx = -1;

        this.formLoaded.inventoryitemnumber = true;
        this.timeout(() => {
            openInventoryItemNumberFindForm(this);

            angular.element('#InventoryItemNumberFind').on('hide.bs.modal', () => {
                angular.element('#' + this.selectedTab).trigger('click');
                angular.element('#InventoryItemNumberFind').on('hide.bs.modal', () => {
                });
            });
        }, 100);
    }

    openInvFindFormShopDataCustomElement(selectedTab) {
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
        } else {
            this.openInventoryItemNumberFindForm(selectedTab);
        }
    }

    selectInventoryItemNumberFind(data) {
        $log.info("selectInventoryItemNumberFind data: ", data);
        if (this.itemRowIdx >= 0) {
            let datagrid = getGridInstance(this.tcLowerLevelGridContainer);
            datagrid.selectRowsByIndexes( [ this.itemRowIdx ]);
            let selectedRowsData = datagrid.getSelectedRowsData();
            let old = selectedRowsData[0].inventoryItemNumber;
            if ( old != data.inventoryItemNumber ) {
                selectedRowsData[0].inventoryItemNumber = data.inventoryItemNumber;
                selectedRowsData[0].isModified = true;
                // this.tcLowerLevelList[this.itemRowIdx].inventoryItemNumber = data.inventoryItemNumber;
                // this.tcLowerLevelList[this.itemRowIdx].isModified = true;
                this.traceabilityEdited = true;
                this.abortRefresh = true;
            }
        } else {
            this.domain.submitData.invItemNumber = data.inventoryItemNumber;
        }
        this.timeout( () => {
            angular.element('#' + this.selectedTab).trigger('click');
        }, 0);
    }

    inventoryItemNumberFindFormClickCancel() {
        this.timeout( () => {
            angular.element('#' + this.selectedTab).trigger('click');
        }, 0);
    }

    keypressOnInvItemNumber(keyEvent, element) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.barCodeHandleMethod();
            this.timeout(() => {
                this.initiateInventoryGrid(element);
            }, 0);
        }
    }

    clickInvItemNumberResfresh(element) {
        if (this.domain.submitData.invItemNumber != null && this.domain.submitData.invItemNumber != '') {
            this.initiateInventoryGrid(element);
        }
    }

    barCodeHandleMethod() {
        let barCodeString = this.domain.submitData.invItemNumber;
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (keyValuePair['INV']) {
                this.domain.submitData.invItemNumber = keyValuePair['INV'];
            }
        }
    }

    getDefaultForNewAlloc () {
        let lowerLevelTransactionType = null;
        this.lowerLevelTransactionTypeList.forEach(element => {
            if (element.defaultForNewAlloc === 'T') {
                lowerLevelTransactionType = element;
            }
        });
        return lowerLevelTransactionType;
    }

    getNegativeAlloc () {
        let lowerLevelTransactionType = null;
        this.lowerLevelTransactionTypeList.forEach(element => {
            if (!lowerLevelTransactionType && element.allocStatus === 'WIP NEGATIVE ISSUE' && element.transactionType == 'N') {
                lowerLevelTransactionType = element;
            }
        });
        if (!lowerLevelTransactionType) {
            this.lowerLevelTransactionTypeList.forEach(element => {
                if (element.transactionType === 'N') {
                    lowerLevelTransactionType = element;
                }
            });
        }
        return lowerLevelTransactionType;
    }

    openTransactMaterialModal() {
        this.clearTransactMaterialLotCodedata();
        this.currentLowerRecord = this.getSelectedRow();
        if (this.currentLowerRecord) {
            this.populateValuesForInactiveInventory(false);
            if (this.currentLowerRecord.traceByInventoryItemNumber == 'T') { // TODO: what will happen for multiple traceable record with trace by inventory = checked and unchecked
                this.appliedThroughInventoryItemNumber = true;
                this.openInventoryItemNumberPrompt();
            } else if (gridGetSelectedRowsDataAll(this.tcLowerLevelGridContainer).filter(item => item.traceBySerialNumber == 'T').length >= 1 && this.userData.businessUnitObj.materialTransaction == 'T') {
                if (gridGetSelectedRowsDataAll(this.tcLowerLevelGridContainer).length == 1) {
                    this.openTransactMaterialSerialLotCodePrompt();
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage('ONLY_A_SINGLE_LOWER_LEVEL_CONFIGURATION_CAN_BE_SELECTED_FOR_TRANSACT_MATERIAL_WITH_TRACE_BY_SERIAL'), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else if (this.currentLowerRecord.traceByLotCode == 'T') {
                this.openTransactMaterialLotCodePrompt();
            } else if (this.currentLowerRecord.traceByLotCode == 'F' && this.currentLowerRecord.traceByInventoryItemNumber == 'F' && this.currentLowerRecord.traceBySerialNumber == 'F') {
                this.openTransactMaterialLotCodePrompt();
            } else {
                this.appliedThroughInventoryItemNumber = false;
                this.actualOpenTransactMaterialModal();
            }
        }
    }

    validateWorkingQty () {
        if (this.workingQty && this.workingQty > 0) {
            let selectedRows = getGridInstance(this.tcLowerLevelGridContainer).getSelectedRowsData();
            let sumOfSelectedWorkOrdersQty = this.getTheSumOfOrderQtyForDistinctWOrkOrders(this.getDistinctUlWorkOrdersForTheSelectedTraceableRecord(selectedRows));
            if (this.workingQty > sumOfSelectedWorkOrdersQty) {
                this.messageDialogBoxService.show(this.vari[0].WORKING_QTY_CANNOT_BE_GREATER_THAN_WO_QTY, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#workingQty').focus();
                });
            } else {
                if (this.tcmSetup.defaultTotalQtyToAllocate === "Z") {
                    this.transactMaterialModalTransactionQuantity = 0;
                } else {
                    this.transactMaterialModalTransactionQuantity = this.getToFixedOrIntegerValue(this.llQuantity * this.workingQty, 4);
                }
            }
        } else {
            this.messageDialogBoxService.show(this.vari[0].WORKING_QTY_CANNOT_BE_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#workingQty').focus();
            });
        }
    }

    transactMaterialModalClickCancel() {
        if (this.traceabilityEdited) {
            this.cancelRecordTraceability();
        }
        this.clearTransactionPromptField();
        angular.element("#transactMaterialModal").modal("hide");
    }

    toggleOpenQuantityOnly() {
        this.showOpenQuantityOnly = !this.showOpenQuantityOnly;
        this.filterChange(this);
    }

    toggleShowTcmItemsOnly() {
        this.showTcmItemsOnly = !this.showTcmItemsOnly;
        this.filterChange(this);
    }

    updateTotalIssuedQuantities () {
        for (let row of this.tcLowerLevelList) {
            row.totalIssuedQuantity = this.getTotalIssuedQuantity(row);
        }
    }

    getTotalIssuedQuantity (lowerRecord) {
        let qty = 0;
        for (let row of this.tcLowerLevelList) {
            if (row.llUlsn == lowerRecord.llUlsn && row.llPartNumber == lowerRecord.llPartNumber && row.componentId == lowerRecord.componentId) {
                qty = qty + (row.issuedQuantity ? row.issuedQuantity : 0);
            }
        }
        return Number(qty.toFixed(4));
    }

    getTotalIssuedQuantityForLl (lowerRecord) {
        let qty = 0;
        for (let row of this.getSimilarLowerRecords(lowerRecord)) {
            qty += row.issuedQuantity ? row.issuedQuantity : 0;
        }
        return qty;
    }

    getBlankLowerRecordIfAvailable (lowerRecord) {
        if (this.currentLowerLevelTransactionType.transactionType === 'N') {
            return lowerRecord;
        }
        let records = this.getSimilarLowerRecords(lowerRecord);
        for (let record of records) {
            if (!record.issuedQuantity) {
                return record;
            }
        }
        return lowerRecord;
    }

    hasBlankLowerRecord (lowerRecord) {
        let records = this.getSimilarLowerRecords(lowerRecord);
        for (let record of records) {
            if (!record.issuedQuantity) {
                return true;
            }
        }
        return false;
    }

    getSimilarLowerRecords (lowerRecord) {
        return this.tcLowerLevelList.filter(row => {
            return row.llUlsn == lowerRecord.llUlsn &&
                row.llPartNumber == lowerRecord.llPartNumber && // removed part revision filter since now part revision will also be set from transact material
                row.llRefDesignator == lowerRecord.llRefDesignator &&
                row.llQuantity == lowerRecord.llQuantity &&
                row.businessUnit == lowerRecord.businessUnit &&
                row.componentId == lowerRecord.componentId;
        });
    }

    getWorkOrderDataForLowerRecord(lowerRecord) {
        let lowerRecordWorkOrder = this.tcWorkOrderMap.get(lowerRecord.ulWorkOrder);
        if (!lowerRecordWorkOrder && lowerRecord.ulWorkOrder == this.domain.selectedWorkOrderData.workOrder) {
            lowerRecordWorkOrder = this.domain.selectedWorkOrderData;
        }
        return lowerRecordWorkOrder;
    }

    updateTransaction (lowerRecord, insertPickList = true) {
        let lowerRecordWorkOrder = this.getWorkOrderDataForLowerRecord(lowerRecord);
        if (!this.currentSelectedTransactionModalRecord || this.suppressMatAllocToHost) {
            let pramasForWorkOrder = {
                "businessUnit":                  this.userData.businessUnit,
                "sendEmailNotification":         this.sendTransactionEmailNotification,
                "upperLevelWorkOrderPartNumber": lowerRecordWorkOrder.partNumber,
                "totalRequiredQuantity":         lowerRecord.totalRequiredQuantity,
                "issuedQuantity":                lowerRecord.issuedQuantity,
                "workOrder":                     lowerRecordWorkOrder.workOrder,
                "lowerLevelPartNumber":          lowerRecord.llPartNumber,
                "lotCode":                       lowerRecord.lotCode,
                "partNumber":                    this.lowerItemMaster.partNumber,
                "rStatus":                       "A",
                "partDesc":                      this.lowerItemMaster.partDesc
            };
            if (insertPickList) {
                pramasForWorkOrder.issuedQuantity = this.transactMaterialPartQuantity ;
                pramasForWorkOrder.llComponentBomConfigId = lowerRecord ? lowerRecord.llComponentBomConfigId : null;
                pramasForWorkOrder.projectId = lowerRecordWorkOrder.projectId;
                pramasForWorkOrder.taskId = lowerRecordWorkOrder.taskId;
                this.shopFloorExecutionService.createOrUpdateGWorkOrdersPickListRecord(pramasForWorkOrder).then(data => {
                    console.log("update WORK ORDERS PICK LIST RESPONSE " + data);
                });
            }
        } else {
            let transactionRecord = angular.copy(this.currentSelectedTransactionModalRecord);
            delete transactionRecord.isLotTransaction;
            delete transactionRecord.project;
            delete transactionRecord.task;
            let params = {
                "businessUnit":                  this.userData.businessUnit,
                // "transactionRecord":             transactionRecord,
                "sendEmailNotification":         this.sendTransactionEmailNotification,
                "upperLevelWorkOrderPartNumber": lowerRecordWorkOrder.partNumber,
                "totalRequiredQuantity":         lowerRecord.totalRequiredQuantity,
                "issuedQuantity":                lowerRecord.issuedQuantity,
                "workOrder":                     lowerRecordWorkOrder.workOrder,
                "project":                       transactionRecord.project,
                "lowerLevelPartNumber":          lowerRecord.llPartNumber
            };
            let pramasForWorkOrder = {
                ...params,
                ...transactionRecord
            };
            params.transactionRecord = transactionRecord;
            if (this.currentSelectedTransactionModalRecord.isLotTransaction) {
                this.shopFloorExecutionService.updateLotTransactionRecord(params).then(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            } else {
                this.shopFloorExecutionService.updateSnTransactionRecord(params).then(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
            if (insertPickList) {
                pramasForWorkOrder.issuedQuantity = this.transactMaterialPartQuantity ;
                pramasForWorkOrder.llComponentBomConfigId = lowerRecord ? lowerRecord.llComponentBomConfigId : null;
                pramasForWorkOrder.projectId = lowerRecordWorkOrder.projectId;
                pramasForWorkOrder.taskId = lowerRecordWorkOrder.taskId;
                this.shopFloorExecutionService.createOrUpdateGWorkOrdersPickListRecord(pramasForWorkOrder).then(data => {
                    console.log("update WORK ORDERS PICK LIST RESPONSE " + data);
                });
            }
        }
    }

    createTransactOutBoundRecord (lowerRecord) {
        let lowerRecordWorkOrder = this.getWorkOrderDataForLowerRecord(lowerRecord);
        let transactionMaterialList = [];
        transactionMaterialList.push(this.currentSelectedTransactionModalRecord);
        let params = {
            "businessUnit":            this.userData.businessUnit,
            "workOrder":               lowerRecordWorkOrder.workOrder,
            "stepOrder":               lowerRecord.stepOrder,
            "transactionTypeId":       this.currentLowerLevelTransactionType.hostTransactionTypeId,
            "transactionQuantity":     this.transactMaterialPartQuantity,
            "transactionType":         this.currentLowerLevelTransactionType.transactionType,
            "hostMrpType":             this.currentSelectedTransactionModalRecord.hostMrpType,
            "transactionMaterialList": transactionMaterialList.map(item => {
                item = angular.copy(item);
                item.expirationDate = this.frmtDateToDate(item.expirationDate);
                return item;
            })
        };
        this.shopFloorExecutionService.createOutboundRecordNonTcm(params).then(data => {
            $log.info('Received: ', data);
            if (data.message && data.messageType == 'ERROR') {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSelectedUlSerialNumbers () {
        let serialNumbers = [];
        for (let row of getGridInstance(this.tcLowerLevelGridContainer).getSelectedRowsData()) {
            if  (row.ulSerialNumber != null && serialNumbers.indexOf(row.ulSerialNumber) == -1) {
                serialNumbers.push(row.ulSerialNumber);
            }
            if (row.ulSerialNumber == null && row.ulInventoryItemNumber != null && serialNumbers.indexOf(row.ulInventoryItemNumber) == -1 ) {
                serialNumbers.push(row.ulInventoryItemNumber);
            }
        }
        return serialNumbers;
    }

    calculateTransaction(forIssuedQuantity) {
        let serialNumbers = this.getSelectedUlSerialNumbers();
        //updating if user wants to transact decimals on serials let them. 41719
        this.transactMaterialPartQuantity =
            serialNumbers.length == 0 ? this.transactMaterialModalTransactionQuantity :
                this.transactMaterialModalTransactionQuantity / serialNumbers.length;

        if (!this.objectIsEmpty(this.tempInventoryItemData)) {
            let params = {
                "inventory":                        { ...this.tempInventoryItemData },
                "businessUnit":                     this.userData.businessUnit,
                "manufactureDateValidationIgnored": true,
                "isNew":                            false
            };

            this.formateBeforeSaving(params);

            this.dataService.saveOrUpdateInventory(params).then(data => {
                if (data.data.inventory) {
                    this.savedInventoryItemData = angular.copy(data.data.inventory);
                    this.tempInventoryItemData = {};
                }
                this.transactBlankLowerRecords(forIssuedQuantity);
            });
        } else {
            this.transactBlankLowerRecords(forIssuedQuantity);
        }
    }

    transactBlankLowerRecords(forIssuedQuantity) {
        let blankLowerRecords = this.getBlankLowerRecords();
        const lastRecordIndex = blankLowerRecords.length - 1;
        blankLowerRecords
            .forEach((row, index) => this.actuallyCalculateTransaction(row, forIssuedQuantity, index == lastRecordIndex)); // apply changes only once
        this.clearTransactionPromptField();
    }

    getBlankLowerRecords () {
        let rows = [];
        for (let row of getGridInstance(this.tcLowerLevelGridContainer).getSelectedRowsData()) {
            row = this.getBlankLowerRecordIfAvailable(row);
            if (rows.indexOf(row) == -1) {
                rows.push(row);
            }
        }
        return rows;
    }

    deleteAssociatedBlankRowIfRequiredQtyIssued(lowerRecord) {
        let similarRows = this.getSimilarLowerRecords(lowerRecord);
        let similarBlankLowerRecords = similarRows.filter(x =>  (x.lotCode == null || x.lotCode == '')
            && (x.llSerialNumber == null || x.llSerialNumber == ''));
        let totalIssuedQuantity = this.getTotalIssuedQuantityForLl(lowerRecord);
        let rowRemoved = false;
        if (totalIssuedQuantity >= lowerRecord.llQuantity) {
            similarBlankLowerRecords.forEach(itemToRemove => {
                var indexToRemove = this.tcLowerLevelList.indexOf(itemToRemove);
                if (indexToRemove > -1) {
                    this.tcLowerLevelList.splice(indexToRemove, 1);
                    rowRemoved = true;
                }
            });

            if (rowRemoved) {
                let firstNonBlankRow = similarRows.find(x => x.lotCode || x.llSerialNumber);
                firstNonBlankRow.isModified = true; // updateRow funciton only works if any of the lower level updated, but since we are deleting this record, there will be no trace of modification for that upper level. Thats why we are making the first non blank record as modified record.
            }
        }
    }

    getNextLowerLevelId () {
        let id = 1;
        this.tcLowerLevelList.forEach(item => {
            if (item.id) {
                if (item.id >= id) {
                    id = item.id + 1;
                }
            }
        });
        return id;
    }

    actuallyCalculateTransaction(lowerRecord, forIssuedQuantity, applyRowChanges) {
        let issuedQuantity = lowerRecord.issuedQuantity ? lowerRecord.issuedQuantity : 0;

        let findBlankRowMatchingLowerLevel = () => this.tcLowerLevelList.find(x => x.stepOrder == lowerRecord.stepOrder
            && x.stepOrderSub == lowerRecord.stepOrderSub
            && x.llPartNumber == lowerRecord.llPartNumber
            && x.workOrder == lowerRecord.workOrder
            && x.llUlsn == lowerRecord.llUlsn
            && x.snLowerLevelPk != lowerRecord.snLowerLevelPk
            && x.componentId == lowerRecord.componentId
            && (x.lotCode == null || x.lotCode == '')
            && (x.llSerialNumber == null || x.llSerialNumber == ''));

        var deleteBlankRowIfExists = () => {
            var itemToRemove = findBlankRowMatchingLowerLevel();
            var indexToRemove = this.tcLowerLevelList.indexOf(itemToRemove);
            if (indexToRemove > -1) {
                this.tcLowerLevelList.splice(indexToRemove, 1);
                deleteBlankRowIfExists();
            }
        };

        this.transactMaterialPartQuantity = Number(this.transactMaterialPartQuantity.toFixed(4));

        if (this.currentLowerLevelTransactionType.transactionType === 'N') {
            lowerRecord.issuedQuantity = this.makeIssuedQuantityNull ? null : issuedQuantity - this.transactMaterialPartQuantity;
            if (lowerRecord.issuedQuantity === 0 || lowerRecord.issuedQuantity === null) {
                this.handleLotCodeChange(lowerRecord, null);
                lowerRecord.lotCode = null;
                lowerRecord.llSerialNumber = null;
                lowerRecord.inventoryItemNumber = null;
                lowerRecord.container = null;
                lowerRecord.shelfLifeExpiration = null;
                lowerRecord.shelfLifeWipExpiration = null;
                deleteBlankRowIfExists();
                this.deleteAssociatedBlankRowIfRequiredQtyIssued(lowerRecord);
            } else if (!this.hasBlankLowerRecord(lowerRecord)
                && (this.getTotalIssuedQuantityForLl(lowerRecord) < lowerRecord.llQuantity)) {
                let newRecord = angular.copy(lowerRecord);
                newRecord.isModified = false;
                newRecord.isInserted = true;
                newRecord.snLowerLevelPk = 0;
                newRecord.receiverNumber = null;
                newRecord.llSerialNumber = null;
                newRecord.issuedQuantity = null;
                newRecord.inventoryItemNumber = "";
                newRecord.shelfLifeExpiration = null;
                newRecord.shelfLifeWipExpiration = null;
                newRecord.lotCode = "";
                newRecord.dateCode = "";
                newRecord.heatCode = "";
                newRecord.traceCode = "";
                newRecord.container = "";
                newRecord.id = this.getNextLowerLevelId();
                this.unconfirmLowerLevel(newRecord);
                this.tcLowerLevelList.push(newRecord);
            }
            this.transactCompleted = true;
            lowerRecord.isModified = true;
            this.unconfirmLowerLevel(lowerRecord);
            this.traceabilityEdited = true;
            this.skipDupRowValidation = true;
            this.tcDetailService.commitRowChangesForValidate(this.tcLowerLevelGridContainer, this.skipDupRowValidation);
            if (this.currentSelectedTransactionModalRecord) {
                this.currentSelectedTransactionModalRecord.transactionQuantity = this.currentSelectedTransactionModalRecord.transactionQuantity + this.transactMaterialPartQuantity;
            }
            if (!forIssuedQuantity) {
                this.updateTransaction(lowerRecord, false);
                if (applyRowChanges) {
                    this.clickApplyChanges(true);
                }
                if (!this.suppressingMatAllocForInventory) {
                    this.createTransactOutBoundRecord(lowerRecord);
                }
            }
        } else {
            // if (this.currentSelectedTransactionModalRecord != null && (!this.isNullOrEmpty(lowerRecord.lotCode))
            //      && (!this.isNullOrEmpty(this.currentSelectedTransactionModalRecord.lotNumber))
            //     && (lowerRecord.lotCode != this.currentSelectedTransactionModalRecord.lotNumber)) {
            //     let originallowerRecord = angular.copy(lowerRecord);
            //     originallowerRecord.issuedQuantity = this.transactMaterialPartQuantity;
            //     originallowerRecord.isInserted = true;
            //     this.tcLowerLevelList.push(originallowerRecord);
            //     this.updateLowerRecordTransactionRelatedField(originallowerRecord);
            //     if (this.transactMaterialPartQuantity + totalIssuedQuantity >= lowerRecord.totalRequiredQuantity) {
            //         deleteBlankRowIfExists(); // we donot need empty row anymore
            //     }
            // }
            if (this.transactMaterialPartQuantity + this.getTotalIssuedQuantityForLl(lowerRecord) < lowerRecord.llQuantity) {
                // let lowerLevelToUpdate = this.tcLowerLevelList.find(x => x.stepOrder == lowerRecord.stepOrder
                //     && x.stepOrderSub == lowerRecord.stepOrderSub
                //     && x.llPartNumber == lowerRecord.llPartNumber
                //     && x.workOrder == lowerRecord.workOrder
                //     && x.lotCode == lowerRecord.lotCode
                //     && x.llSerialNumber == lowerRecord.llSerialNumber);
                // if (!lowerLevelToUpdate) { // for safety; if not exist add new row with current record details
                //     lowerLevelToUpdate = angular.copy(lowerRecord);
                //     lowerLevelToUpdate.issuedQuantity = 0;
                //     lowerLevelToUpdate.isInserted = true;
                //     lowerLevelToUpdate.inventoryItemNumber = "";
                //     lowerLevelToUpdate.shelfLifeExpiration = null;
                //     lowerLevelToUpdate.lotCode = "";
                //     lowerLevelToUpdate.dateCode = "";
                //     lowerLevelToUpdate.heatCode = "";
                //     lowerLevelToUpdate.traceCode = "";
                //     lowerLevelToUpdate.shelfLifeWipExpiration = null;
                //     lowerLevelToUpdate.container = "";
                //     this.tcLowerLevelList.push(lowerLevelToUpdate);
                // }
                this.updateLowerRecordTransactionRelatedField(lowerRecord, true);

                let newRecord = angular.copy(lowerRecord);
                newRecord.isModified = false;
                newRecord.isInserted = true;
                newRecord.snLowerLevelPk = 0;
                newRecord.receiverNumber = null;
                newRecord.llSerialNumber = null;
                newRecord.issuedQuantity = null;
                newRecord.inventoryItemNumber = "";
                newRecord.shelfLifeExpiration = null;
                newRecord.shelfLifeWipExpiration = null;
                newRecord.lotCode = "";
                newRecord.dateCode = "";
                newRecord.heatCode = "";
                newRecord.traceCode = "";
                newRecord.container = "";
                newRecord.id = this.getNextLowerLevelId();
                // deleteBlankRowIfExists();
                this.unconfirmLowerLevel(newRecord);
                this.tcLowerLevelList.push(newRecord);
            } else if (this.getTotalIssuedQuantityForLl(lowerRecord) >= lowerRecord.llQuantity) {
                let newRecord = angular.copy(lowerRecord);
                newRecord.isModified = false;
                newRecord.isInserted = true;
                newRecord.snLowerLevelPk = 0;
                // newRecord.llSerialNumber = null;
                // newRecord.issuedQuantity = null;
                // newRecord.inventoryItemNumber = "";
                // newRecord.shelfLifeExpiration = null;
                // newRecord.shelfLifeWipExpiration = null;
                // newRecord.lotCode = "";
                // newRecord.dateCode = "";
                // newRecord.heatCode = "";
                // newRecord.traceCode = "";
                // newRecord.container = "";
                newRecord.id = this.getNextLowerLevelId();
                newRecord.issuedQuantity = this.transactMaterialPartQuantity;
                this.updateLowerRecordTransactionRelatedField(newRecord, false);
                this.tcLowerLevelList.push(newRecord);
            } else {
                this.updateLowerRecordTransactionRelatedField(lowerRecord, true);
            }

            if (this.currentSelectedTransactionModalRecord) {
                this.currentSelectedTransactionModalRecord.transactionQuantity = this.currentSelectedTransactionModalRecord.transactionQuantity - this.transactMaterialPartQuantity;
            }
            this.transactCompleted = true;
            this.traceabilityEdited = true;
            this.skipDupRowValidation = true;
            if (!forIssuedQuantity) {
                this.deleteAssociatedBlankRowIfRequiredQtyIssued(lowerRecord);
                this.tcDetailService.commitRowChangesForValidate(this.tcLowerLevelGridContainer, this.skipDupRowValidation);
                this.updateTransaction(lowerRecord);
                if (applyRowChanges) {
                    this.clickApplyChanges(true);
                }
                if (!this.suppressingMatAllocForInventory) {
                    this.createTransactOutBoundRecord(lowerRecord);
                }
            }
        }
        this.updateTotalIssuedQuantities();
        if (applyRowChanges) {
            this.savedInventoryItemData = null;
        }
        //this.clearTransactionPromptField();
    }

    updateLowerRecordTransactionRelatedField(lowerRecord, addCurrentTransaction) {
        if (this.savedInventoryItemData) {
            this.handleLotCodeChange(lowerRecord, this.savedInventoryItemData.lotCode);
            lowerRecord.lotCode = this.savedInventoryItemData.lotCode;
            lowerRecord.inventoryItemNumber = this.savedInventoryItemData.inventoryItemNumber;
            lowerRecord.container = this.savedInventoryItemData.container;
            lowerRecord.shelfLifeExpiration = this.savedInventoryItemData.shelfLifeExpirationDate;
            lowerRecord.shelfLifeWipExpiration = this.savedInventoryItemData.shelfLifeWipExpirationDate;
        } else {
            lowerRecord.container = null;
        }
        if (addCurrentTransaction) {
            lowerRecord.issuedQuantity = (lowerRecord.issuedQuantity ? lowerRecord.issuedQuantity : 0) + this.transactMaterialPartQuantity ;
        }
        if (this.currentSelectedTransactionModalRecord) {
            let newLotCode, newLlSerialNumber;

            if (this.userData.businessUnitObj.materialTransaction === 'T' &&  this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption  === 'P') {
                newLotCode = this.selectedLotCode ? this.selectedLotCode : lowerRecord.lotCode;
                newLlSerialNumber = this.selectedSerialNumber ? this.selectedSerialNumber : lowerRecord.llSerialNumber;
            } else {
                newLotCode = this.currentSelectedTransactionModalRecord.lotNumber ? this.currentSelectedTransactionModalRecord.lotNumber : lowerRecord.lotCode;
                newLlSerialNumber = this.currentSelectedTransactionModalRecord.serialnum ? this.currentSelectedTransactionModalRecord.serialnum : lowerRecord.llSerialNumber;
            }
            this.handleLotCodeChange(lowerRecord, newLotCode);
            lowerRecord.lotCode = newLotCode;
            this.handleLlSerialNumberChange(lowerRecord, newLlSerialNumber);
            lowerRecord.llSerialNumber = newLlSerialNumber;
            if (!this.appliedThroughInventoryItemNumber) {
                lowerRecord.shelfLifeExpiration = this.currentSelectedTransactionModalRecord.expirationDate ? this.currentSelectedTransactionModalRecord.expirationDate : lowerRecord.shelfLifeExpiration;
            }
            lowerRecord.llPartRevision =  this.currentSelectedTransactionModalRecord ? this.currentSelectedTransactionModalRecord.partRevision
                : lowerRecord.llPartRevision;
        }
        if (this.selectedSerialNumber) {
            this.handleLlSerialNumberChange(lowerRecord, this.selectedSerialNumber);
            lowerRecord.llSerialNumber = this.selectedSerialNumber;
            this.selectedSerialNumber = null;
        }
        if (!lowerRecord.isInserted) {
            lowerRecord.isModified = true;
        }
        this.unconfirmLowerLevel(lowerRecord);
    }

    clearTransactionPromptField() {
        this.clearTransactMaterialLotCodedata();
        this.clearTransactMaterialSerialLotCodeData();
        this.clearInventoryItemNumberdata();
    }

    transactMaterialModalClickTransact() {
        if (this.isNullOrEmptyString(this.lowerLevelTransactionType)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_TRANSACTION_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            if (!this.transactMaterialModalTransactionQuantity || this.transactMaterialModalTransactionQuantity == 0) {
                this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_TRANSACTION_QUANTITY'), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.applyTraceability(this.currentSelectedTransactionModalRecord);
                this.transactMaterialModalClickTransactMain();
            }
        }
    }

    openInventoryItemNumberPrompt () {
        this.hasInventoryNumber = true;
        this.originalLowerTcInventoryItemNumber = this.currentLowerRecord.inventoryItemNumber;
        if (!this.isNullOrEmpty(this.currentLowerRecord.inventoryItemNumber)) {
            this.selectedInventoryItemNumber = this.currentLowerRecord.inventoryItemNumber;
            angular.element('#inventoryItemNumberPrompt').modal('show');
            this.timeout(() => {
                this.prepareTempInventoryItemDataOnBlur(this.currentLowerRecord.partNumber);
            }, 100);
        } else {
            this.selectedInventoryItemNumber = null;
            this.clearInventoryItemNumberdata();
            this.setFocusToBarcodeInput("selectedInventoryItemNumber");
            angular.element('#inventoryItemNumberPrompt').modal('show');
        }
    }

    clearInventoryItemNumberdata() {
        this.savedInventoryItemData = null;
        this.tempInventoryItemData = {};
        this.tempshelfLifeDaysWip = null;
        this.isDateContainerOpenedEdit  = false;
        $("#shelfLifeExpiration").css("color", "black");
        $("#shelfLifeWIPExpiration").css("color", "black");
    }

    openTransactMaterialLotCodePrompt () {
        this.hasSelectedLotCode = true;

        if (!this.isNullOrEmpty(this.currentLowerRecord.lotCode)) {
            this.selectedLotCode = this.currentLowerRecord.lotCode;
            this.selectInput("selectedTransactMaterialLotCode");
        } else {
            this.setFocusToBarcodeInput("selectedTransactMaterialLotCode");
        }

        angular.element('#transactMaterialLotCodePrompt').modal('show');
    }

    clearTransactMaterialLotCodedata() {
        this.selectedLotCode = null;
        this.hasSelectedLotCode = false;
        this.hasInventoryNumber = false;
        this.suppressingMatAllocForInventory = false;
    }

    isNull(field) {
        return (field == null || field == '' || field == undefined);
    }

    processInventoryItem(inventoryItem) {
        this.overrideInv = true;
        this.showDetailsForQty = true;
        this.savedInventoryItemData = null;
        this.dataService.getCurrentDBTime().then(result => {
            if (!this.isNullOrEmpty(inventoryItem.shelfLifeExpirationDate) && new Date(result.data.currentDate).setHours(0, 0, 0, 0) > new Date(inventoryItem.shelfLifeExpirationDate)) {
                this.tempInventoryGridData = inventoryItem;
                let warningMessage = this.vari[0].ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                this.expirationWarningFromMaterialAllocationLoad = true;
                if (this.userData.samlUser != true) {
                    this.timeout(() => {
                        openMaterialExpirationWarningMessages(this, warningMessage, [ inventoryItem ]);
                    }, 0);
                } else {
                    this.openMaterialExpirationWarningMessageForSAMLUser(warningMessage, [ inventoryItem ]);
                }
            } else if (!this.isNullOrEmpty(inventoryItem.shelfLifeWipExpirationDate) && new Date(result.data.currentDate) > new Date(inventoryItem.shelfLifeWipExpirationDate)) {
                this.tempInventoryGridData = inventoryItem;
                let warningMessage = this.vari[0].ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                this.expirationWarningFromMaterialAllocationLoad = true;
                if (this.userData.samlUser != true) {
                    this.timeout(() => {
                        openMaterialExpirationWarningMessages(this, warningMessage, [ inventoryItem ]);
                    }, 0);
                } else {
                    this.openMaterialExpirationWarningMessageForSAMLUser(warningMessage,  [ inventoryItem ]);
                }
            } else {
                this.tempInventoryGridData = inventoryItem;
                let params = {
                    "businessUnit": this.currentLowerRecord.businessUnit,
                    "partNumber":   this.currentLowerRecord.llPartNumber
                };
                this.shopFloorExecutionService.getItemMaster( params ).then( result =>{
                    this.tempInventoryGridData = inventoryItem;
                    let itemMaster = result.itemMaster;
                    if (!this.isNull(itemMaster.roomLifeWarningMinutes) && !this.isNull(inventoryItem.remainingRoomMinutes) && itemMaster.roomLifeWarningMinutes  > inventoryItem.remainingRoomMinutes) {
                        let warningMessage = this.getVariMessage("THE_REMAINING_ROOM_MINUTES_IS_LESS_THAN_THE_ROOM_LIFE_WARNING_MINUTES_OK");
                        warningMessage = warningMessage.replace("%1%", '(' + inventoryItem.remainingRoomMinutes + ')');
                        warningMessage = warningMessage.replace("%2%", '(' + itemMaster.roomLifeWarningMinutes + ')');
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.continueTransaction();
                        });
                    } else {
                        this.continueTransaction();
                    }
                });
            }
        });
    }

    selectInventoryItemNumber (bypassTransOut) {
        if (this.isNullOrEmpty(this.selectedInventoryItemNumber) && this.userData.businessUnitObj.materialTransaction == 'T' && this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption == 'P') {
            this.messageDialogBoxService.show(this.vari[0].AN_INVENTORY_NUMBER_IS_REQUIRED_TO_BE_ENTERED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.openInventoryItemNumberPrompt();
                this.focusId = "selectedInventoryItemNumber";
                this.doFocus();
            });
            return;
        }

        if (this.isNullOrEmpty(this.selectedInventoryItemNumber)) {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_VALID_INVENTORY_ITEM_NUMBER_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                angular.element('#inventoryItemNumberPrompt').modal('show');
            });
            return;
        }

        let params = {
            "inventoryItemNumber": this.selectedInventoryItemNumber
        };
        this.dataService.findInventoryItemNumberList(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let inventoryList = data.inventoryList ? data.inventoryList : [];
                if (inventoryList.length > 0) {
                    let pnList = inventoryList.map(item => item.partNumber);
                    let lotCodeList = inventoryList.map(item => item.lotCode);
                    //let dataGrid = getGridInstance(this.sfeTransactMaterialGridContainer);
                    //let rows = dataGrid.getSelectedRowsData();
                    if (pnList.indexOf(this.currentLowerRecord.llPartNumber) == -1) {
                        this.messageDialogBoxService.show(this.getVariMessage('PN_ON_IIN_NOT_MATCH_SELECTED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.openInventoryItemNumberPrompt();
                        });
                        return;
                    }

                    let transOut = false;
                    for (let row of inventoryList) {
                        if (row.status == "OUT") {
                            transOut = true;
                        }
                    }
                    if (!transOut && !bypassTransOut) {
                        this.messageDialogBoxService.show(this.getVariMessage('INVENTORY_ITEM_NUMBER_IS_NOT_IN_OUT_STATE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.selectInventoryItemNumber(true);
                            }
                        });
                        return;
                    }
                    // if (lotCodeList.indexOf(this.currentSelectedTransactionModalRecord.lotNumber) == -1) {
                    //     this.messageDialogBoxService.show(this.getVariMessage('LOT_CODE_ON_IIN_NOT_MATCH_SELECTED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    //         this.openInventoryItemNumberPrompt();
                    //     });
                    //     return;
                    // }

                    if (this.selectedInventoryItemNumber != this.originalLowerTcInventoryItemNumber) {
                        this.duplicateInventoryValidated = true;
                        this.validateDuplicateInventoryItemNumber().then(validInventory => {
                            if (validInventory) {
                                this.continueSelectInventoryItemNumber(inventoryList);
                            }
                        });
                    } else {
                        this.duplicateInventoryValidated = false;
                        this.continueSelectInventoryItemNumber(inventoryList);
                    }
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage('CANNOT_FIND_IIN'), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    validateDuplicateInventoryItemNumber() {
        let params = {
            "inventoryItemNumber": this.tempInventoryItemData.inventoryItemNumber,
            "partNumber":          this.tempInventoryItemData.partNumber,
            "businessUnit":        this.currentLowerRecord.businessUnit
        };

        return this.shopFloorExecutionService.validateLowerTcForSingleUseItemNumber(params).then(data => {
            let isSelectedInventoryDuplicateCheckPassed = false;
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.duplicateInventoryForSingleUseItemNumberList && data.duplicateInventoryForSingleUseItemNumberList.length > 0) {
                this.duplicateInventoryModalGridData = data.duplicateInventoryForSingleUseItemNumberList;
                this.duplicateInventoryModalGridConfig = this.getDuplicateInventoryWarningGridConfig();
                this.warningMessage = this.getVariMessage(' DUPLICATE_SINGLE_USE_INVENTORY_ITEM_NUMBER_FOUND_IN_TRACEABLE_CONFIGURATION');
                this.warningMessage = this.warningMessage.replace('%1%', this.currentLowerRecord.inventoryItemNumber);
                angular.element("#duplicateInventoryWarningModalForTCLower").modal("show");
            } else {
                isSelectedInventoryDuplicateCheckPassed = true;
            }
            return isSelectedInventoryDuplicateCheckPassed;
        });
    }

    continueSelectInventoryItemNumber(inventoryList) {
        let params = {
            "businessUnit": this.currentLowerRecord.businessUnit,
            "partNumber":   this.currentLowerRecord.llPartNumber
        };
        this.shopFloorExecutionService.getItemMaster( params )
            .then( result => {
                this.lowerItemMaster = result.itemMaster;
                this.suppressingMatAllocForInventory = (result.itemMaster && result.itemMaster.suppressMatAllocToHost == 'T') ? true : false ;
                this.processInventoryItem(inventoryList[0]);
            });
    }

    checkAndPrepInventoryItemDataOnBlur() {
        if (this.inventoryCheckCalledInternally) {
            this.inventoryCheckCalledInternally = false;
            return;
        }
        this.prepareTempInventoryItemDataOnBlur();
    }

    prepareTempInventoryItemDataOnBlur(llPartNumber) {
        llPartNumber =  llPartNumber ? llPartNumber : this.currentLowerRecord.llPartNumber;
        this.clearInventoryItemNumberdata();
        if (!this.isNullOrEmpty(this.selectedInventoryItemNumber)) {
            let params = {
                "inventoryItemNumber":  this.selectedInventoryItemNumber,
                "partNumber":           llPartNumber,
                "disableRStatusFilter": true,
            };
            this.populateValuesForInactiveInventory(false);
            this.dataService.getInventoryList(params).then(result => result.data).then(data => {
                if (data.inventoryLists && data.inventoryLists.length > 0) {
                    this.tempInventoryItemData = data.inventoryLists[0];
                    if (this.tempInventoryItemData.rStatus == "I") {
                        let warnMessage = this.getVariMessage("INVENTORY_ITEM_NUMBER_INACTIVE_ONLY_NEGATIVE_TRANSACTIONS_ALLOWED");
                        this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.populateValuesForInactiveInventory(true);
                                this.prepareLowerLevelTransactionTypeList(this.lowerLevelTransactionTypeList);
                                this.continuePrepareTempInventoryItemDataOnBlur();
                            } else {
                                this.selectedInventoryItemNumber = null;
                                this.clearInventoryItemNumberdata();
                            }
                        });
                    } else {
                        this.continuePrepareTempInventoryItemDataOnBlur();
                    }
                }
            });
        }
    }

    populateValuesForInactiveInventory(isInactive) {
        this.isInactiveInventoryItemNumber = isInactive;
        this.disableToalQtyToAllocate = isInactive;
    }

    continuePrepareTempInventoryItemDataOnBlur() {
        this.tempInventoryItemData.dateContainerOpened = this.frmtDateToDate(this.tempInventoryItemData.dateContainerOpened);

        this.dataService.getCurrentDBTime().then(result => {
            if (!this.isNullOrEmpty(this.tempInventoryItemData.shelfLifeExpirationDate) && new Date(result.data.currentDate).setHours(0, 0, 0, 0) > new Date(this.tempInventoryItemData.shelfLifeExpirationDate)) {
                $("#shelfLifeExpiration").css("color", "red");
            }

            if (!this.isNullOrEmpty(this.tempInventoryItemData.shelfLifeWipExpirationDate)) {
                if (new Date(result.data.currentDate) > new Date(this.tempInventoryItemData.shelfLifeWipExpirationDate)) {
                    $("#shelfLifeWIPExpiration").css("color", "red");
                }
            }

            if (this.isNullOrEmpty(this.tempInventoryItemData.shelfLifeWipExpirationDate) || this.isNullOrEmpty(this.tempInventoryItemData.dateContainerOpened)) {
                let params = {
                    "businessUnit": this.tempInventoryItemData.businessUnit,
                    "partNumber":   this.tempInventoryItemData.partNumber
                };
                this.shopFloorExecutionService.getItemMaster( params ).then( result =>{
                    if (result && result.itemMaster) {
                        let itemMaster = result.itemMaster;
                        if (itemMaster.shelfLifeDaysWip && itemMaster.shelfLifeDaysWip > 0) {
                            this.tempshelfLifeDaysWip = itemMaster.shelfLifeDaysWip;
                            this.tempInventoryItemData.dateContainerOpened = new Date().toLocaleString();
                            this.tempInventoryItemData.shelfLifeWipExpirationDate = new Date();
                            this.tempInventoryItemData.shelfLifeWipExpirationDate.setDate(this.tempInventoryItemData.shelfLifeWipExpirationDate.getDate() + this.tempshelfLifeDaysWip);
                            this.tempInventoryItemData.dateContainerOpened = this.frmtDateToDate(this.tempInventoryItemData.dateContainerOpened);
                            this.isDateContainerOpenedEdit = true;
                            this.tempInventoryItemData.containerOpened = 'T';
                        }
                    }
                    this.timeout(() => {
                        $('#inventoryItemNumberOk').focus();
                    }, 100);
                });
            } else {
                this.timeout(() => {
                    $('#inventoryItemNumberOk').focus();
                }, 100);
            }
        });
    }

    selectTransactMaterialLotCode () {
        if (this.isNullOrEmpty(this.selectedLotCode) && this.userData.businessUnitObj.materialTransaction == 'T' && this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption == 'P') {
            this.messageDialogBoxService.show(this.vari[0].A_LOT_CODE_IS_REQUIRED_TO_BE_ENTERED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.openTransactMaterialLotCodePrompt();
                this.focusId = "selectedTransactMaterialLotCode";
                this.doFocus();
            });
            return;
        }
        this.appliedThroughInventoryItemNumber = false;
        this.actualOpenTransactMaterialModal(this.selectedLotCode);
    }

    dateContainerOpenedChanged() {
        if (!this.isNullOrEmpty(this.tempInventoryItemData.dateContainerOpened) && !this.isNullOrEmpty(this.tempshelfLifeDaysWip)) {
            this.tempInventoryItemData.shelfLifeWipExpirationDate.setDate(this.tempInventoryItemData.dateContainerOpened.getDate() + this.tempshelfLifeDaysWip);
        }
    }

    openTransactMaterialSerialLotCodePrompt () {
        this.selectedSerialNumber = this.currentLowerRecord.llSerialNumber;
        this.hasSelectedLotCode = true;
        this.selectedLotCodeDisabled = true;
        this.warnMultipleLl = false;
        this.warnInvalidPnSnV = false;
        this.warnInvalidPnSnL = false;
        this.selectedSerialNumberChanged().then(() => {
            angular.element('#transactMaterialSerialLotCodePrompt').modal('show');
            this.selectInput("selectedTransactMaterialSerialNumber");
        });
    }

    selectedSerialNumberChanged () {
        if (this.currentLowerRecord && this.currentLowerRecord.llPartNumber) {
            let params = {
                "serialNumber": this.selectedSerialNumber,
                "partNumber":   this.currentLowerRecord.llPartNumber,
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.lookupLotCode(params, true).then(result => result.data).then(data => {
                if (data.message) {
                    if (data.message == "PART_NUMBER_SERIAL_NUMBER_EXISTS_IN_MULTIPLE_LOWER_LEVEL_CONFIGURATIONS") {
                        this.warnMultipleLl = true;
                        this.warnInvalidPnSnV = false;
                        this.warnInvalidPnSnL = false;
                        this.selectedLotCodeDisabled = true;
                        this.selectedLotCode = null;
                    } else if (data.message == "INVALID_PART_NUMBER_SERIAL_NUMBER_COMBINATION") {
                        this.warnMultipleLl = false;
                        this.warnInvalidPnSnV = true;
                        this.warnInvalidPnSnL = false;
                        this.selectedLotCodeDisabled = true;
                        this.selectedLotCode = null;
                    } else if (data.message == "INVALID_PART_NUMBER_SERIAL_NUMBER_COMBINATION_YES_NO") {
                        this.warnMultipleLl = false;
                        this.warnInvalidPnSnV = false;
                        this.warnInvalidPnSnL = true;
                        this.selectedLotCodeDisabled = false;
                        this.selectedLotCode = null;
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.warnMultipleLl = false;
                    this.warnInvalidPnSnV = false;
                    this.warnInvalidPnSnL = false;
                    if (data.lotCodes && data.lotCodes.length > 0) {
                        this.selectedLotCodeDisabled = true;
                        this.selectedLotCode = data.lotCodes[0];
                    } else {
                        this.selectedLotCodeDisabled = false;
                        this.selectedLotCode = null;
                    }
                }
            });
        } else {
            this.selectedLotCodeDisabled = true;
            this.selectedLotCode = null;
            return this.$q.resolve({});
        }
    }

    clearTransactMaterialSerialLotCodeData () {
        this.selectedSerialNumber = null;
        this.selectedLotCode = null;
        this.selectedLotCodeDisabled = true;
        this.warnMultipleLl = false;
        this.warnInvalidPnSnV = false;
        this.warnInvalidPnSnL = false;
    }

    selectTransactMaterialSerialLotCode () {
        if (this.isNullOrEmpty(this.selectedSerialNumber) && this.userData.businessUnitObj.materialTransaction == 'T' && this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption == 'P') {
            this.messageDialogBoxService.show(this.vari[0].A_SERIAL_NUMBER_IS_REQUIRED_TO_BE_ENTERED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.openTransactMaterialSerialLotCodePrompt();
                this.focusId = "selectedTransactMaterialSerialNumber";
                this.doFocus();
            });
            return;
        }

        if (this.warnMultipleLl) {
            this.messageDialogBoxService.show(this.getVariMessage("PART_NUMBER_SERIAL_NUMBER_EXISTS_IN_MULTIPLE_LOWER_LEVEL_CONFIGURATIONS"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        } else if (this.warnInvalidPnSnV) {
            let message = this.getVariMessage("INVALID_PART_NUMBER_SERIAL_NUMBER_COMBINATION");
            message = message.replace('%1%', this.currentLowerRecord.llPartNumber);
            message = message.replace('%2%', this.selectedSerialNumber);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        } else if (this.warnInvalidPnSnL) {
            let message = this.getVariMessage("INVALID_PART_NUMBER_SERIAL_NUMBER_COMBINATION_YES_NO");
            message = message.replace('%1%', this.currentLowerRecord.llPartNumber);
            message = message.replace('%2%', this.selectedSerialNumber);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.warnInvalidPnSnL = false;
                    this.selectTransactMaterialSerialLotCode();
                }
            });
            return;
        }
        if ((this.snSetup.cnfgLSnValidate != 'O' && this.snSetup.cnfgLSnValidate != 'N') && !this.selectedSerialNumber) {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_SERIAL_NUMBER'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.timeout(() => {
                    $('#selectedTransactMaterialSerialNumber').focus();
                }, 100);
            });
        }  else {
            let rowdata = this.currentLowerRecord;
            let savedLlSerialNumber = rowdata.llSerialNumber;
            rowdata.llSerialNumber = this.selectedSerialNumber;
            this.tcDetailService.checkDoubles(rowdata).then(rtn => {
                let cont = this.tcDetailService.checkDupCount(rtn, rowdata, this);
                rowdata.llSerialNumber = savedLlSerialNumber;
                if (cont) {
                    this.appliedThroughInventoryItemNumber = false;
                    this.actualOpenTransactMaterialModal(this.selectedLotCode);
                }
                angular.element('#transactMaterialSerialLotCodePrompt').modal('hide');
            });
        }
    }

    selectLowerRecordIssuedQuantityById (id) {
        this.timeout(() => {
            let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
            let rowIndex = dataGrid.getRowIndexByKey(id);
            let cellElement = dataGrid.getCellElement(rowIndex, "issuedQuantity");
            dataGrid.focus(cellElement);
            dataGrid.editCell(rowIndex, "issuedQuantity");
        }, 250);
    }

    prepareIssuedQuantityChanges () {
        return this.$q((resolve, reject) => {
            let newIssuedQuantityMap = new Map();
            this.issuedQuantityMap.forEach((entry, id) => {
                entry.reached = false;
            });
            let prepareIssuedQuantityLoop = () => {
                let continuing = true;
                this.issuedQuantityMap.forEach((entry, id) => {
                    if (continuing && !entry.reached) {
                        let issuedQuantityChange = (entry.lowerRecord.issuedQuantity ? entry.lowerRecord.issuedQuantity : 0) - (entry.oldIssuedQuantity ? entry.oldIssuedQuantity : 0);
                        entry.issuedQuantityChange = new Number(this.getToFixedOrIntegerValue(issuedQuantityChange, 4));
                        if (entry.issuedQuantityChange >= 0) {
                            entry.lowerLevelTransactionType = this.getDefaultForNewAlloc();
                        } else {
                            entry.lowerLevelTransactionType = this.getNegativeAlloc();
                        }
                        if (entry.issuedQuantityChange != 0 && entry.lowerLevelTransactionType) {
                            newIssuedQuantityMap.set(id, entry);
                        }
                        if (entry.issuedQuantityChange + entry.oldIssuedQuantity < 0) {
                            let message = this.getVariMessage('CANNOT_DEALLOCATE_MORE_MATERIAL_THAN_HAS_BEEN_ISSUED');
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.selectLowerRecordIssuedQuantityById(id);
                            });
                            continuing = false;
                            resolve(false);
                        } else if (entry.issuedQuantityChange > 0) {
                            if (this.getTotalIssuedQuantityForLl(entry.lowerRecord) > entry.lowerRecord.llQuantity) {
                                if (entry.lowerRecord.tcmOverConsumptionValid == 'P') {
                                    this.overConsumptionAuthorizationFromTransactionModal = true;
                                    let warningMessage = this.vari[0].THE_REQUIRED_QUANTITY_FOR_THIS_ITEM_IS_RQ_AND_YOU_ARE_TRANSACTING_TQ_WITHOUT_CONT;
                                    warningMessage = warningMessage.replace('%1%', entry.lowerRecord.llQuantity);
                                    warningMessage = warningMessage.replace('%2%', this.getTotalIssuedQuantityForLl(entry.lowerRecord) );
                                    this.overConsumptionWarningDetail = warningMessage;
                                    this.resumeIssuedQuantity = (success) => {
                                        if (success) {
                                            entry.reached = true;
                                            prepareIssuedQuantityLoop();
                                        } else {
                                            this.selectLowerRecordIssuedQuantityById(id);
                                            resolve(false);
                                        }
                                    };
                                    continuing = false;
                                    if (this.userData.samlUser != true) {
                                        angular.element("#supervisorOverride").modal("show");
                                    } else if (this.userData.samlUser === true) {
                                        // check already override or not
                                        this.skillLevelOverrideListData = [];
                                        let params = {
                                            "modLinkFrom":   "SN",
                                            "modLinkPk":     this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                                            "overriddenFor": this.userData.loginId,
                                            "businessUnit":  this.userData.businessUnit,
                                        };
                                        this.dataService.checkSkillOverride(params).then(skillData => {
                                            if (skillData.data.message) {
                                                self.warningMessage = this.vari[0][skillData.data.message] ? this.vari[0][skillData.data.message] : skillData.data.message;
                                                angular.element("#warningModalParent").modal("show");
                                            } else {
                                                this.skillLevelOverrideListData = skillData.data.gSkillLevelOverrideList;
                                                if (this.skillLevelOverrideListData && this.skillLevelOverrideListData.length > 0) {
                                                    // After authenticate
                                                    angular.element("#transactMaterialModal").modal("hide");
                                                    this.overConsumptionAuthorizationFromTransactionModal = false;
                                                    if (this.resumeIssuedQuantity) {
                                                        this.resumeIssuedQuantity(true);
                                                    } else {
                                                        this.calculateTransaction(this.issuedQuantityValidation);
                                                    }
                                                } else {
                                                    // To open SAML login window for supervisor authentication SAML User
                                                    console.log("Open SSO Login");
                                                    window.localStorage.setItem('modLinkFrom', 'SN');
                                                    window.localStorage.setItem('modLinkPk', this.domain.currentOperationInfo.woOperationStepRecord.stepSn);
                                                    window.localStorage.setItem('supervisorLoginId', this.supervisorLoginId);
                                                    window.localStorage.setItem('overriddenFor', this.userData.loginId);
                                                    window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                                    window.localStorage.setItem('validateSuperviseOverride', true);
                                                    window.localStorage.setItem('overConsumptionAuthorizationFromTransactionModal', true);
                                                    window.localStorage.setItem('overConsumptionWarningDetail', this.overConsumptionWarningDetail);
                                                    window.localStorage.setItem('moduleName', 'SFE_SUPERVISOR_OVERRIDE');
                                                    window.open("../saml/login", '_blank');
                                                    $('#newuserDetectMessage').modal('show');
                                                }
                                            }
                                        });
                                    }
                                    return;
                                } else if (entry.lowerRecord.tcmOverConsumptionValid == 'M') {
                                    let warningMessage = this.vari[0].THE_REQUIRED_QUANTITY_FOR_THIS_ITEM_IS_RQ_AND_YOU_ARE_TRANSACTING_TQ;
                                    warningMessage = warningMessage.replace('%1%', entry.lowerRecord.llQuantity);
                                    warningMessage = warningMessage.replace('%2%', this.getTotalIssuedQuantityForLl(entry.lowerRecord));
                                    continuing = false;
                                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            entry.reached = true;
                                            prepareIssuedQuantityLoop();
                                        } else {
                                            this.selectLowerRecordIssuedQuantityById(id);
                                            resolve(false);
                                        }
                                    });
                                } else {
                                    entry.reached = true;
                                }
                            } else {
                                entry.reached = true;
                            }
                        } else {
                            entry.reached = true;
                        }
                    }
                });
                if (continuing) {
                    this.issuedQuantityMap = newIssuedQuantityMap;
                    resolve(true);
                }
            };
            prepareIssuedQuantityLoop();
        });
    }

    applyIssuedQuantityChanges () {
        return this.$q((resolve, reject) => {
            this.issuedQuantityMap.forEach((entry, id) => {
                this.transactMaterialPartQuantity = Math.abs(entry.issuedQuantityChange);
                this.currentLowerLevelTransactionType = entry.lowerLevelTransactionType;
                this.makeIssuedQuantityNull = entry.lowerRecord.issuedQuantity == null;
                entry.lowerRecord.issuedQuantity = entry.oldIssuedQuantity;
                this.actuallyCalculateTransaction(entry.lowerRecord, true, false);
            });
            resolve(true);
        });
    }

    transactMaterialModalClickTransactMain (issuedQuantity) {
        this.resumeIssuedQuantity = null;
        this.issuedQuantityValidation = false;
        this.sendTransactionEmailNotification = false;
        this.currentLowerLevelTransactionType = this.lowerLevelTransactionTypeList.find(row => {
            return row.allocStatus === this.lowerLevelTransactionType;
        });
        let serialNumbers = this.getSelectedUlSerialNumbers();
        this.transactMaterialPartQuantity =
            serialNumbers.length == 0 ? this.transactMaterialModalTransactionQuantity :
                this.transactMaterialModalTransactionQuantity / serialNumbers.length;
        let rows = this.getBlankLowerRecords();
        if (this.currentLowerLevelTransactionType.transactionType === 'N') {
            for (let row of rows) {
                let rowIssuedQuantity = row.issuedQuantity ? row.issuedQuantity : 0;
                if (this.transactMaterialPartQuantity > row.issuedQuantity) {
                    let message = this.getVariMessage('CANNOT_DEALLOCATE_MORE_MATERIAL_THAN_HAS_BEEN_ISSUED');
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
            }
            angular.element("#transactMaterialModal").modal("hide");
            this.calculateTransaction(this.issuedQuantityValidation);
        } else {
            if ( this.currentSelectedTransactionModalRecord && this.currentSelectedTransactionModalRecord.transactionQuantity < this.transactMaterialModalTransactionQuantity) {
                let message = this.getVariMessage("AVAILABLE_QUANTITY_LESS_THAN_QUANTITY_TO_ALLOCATE");
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    angular.element('#transactMaterialModalTransactionQuantity').focus();
                });
                return;
            }
            let currentRows = angular.copy(rows);
            this.sendTransactionEmailNotification = false;
            let testRow = () => {
                if (currentRows.length == 0) {
                    for (let currentRow of angular.copy(rows)) {
                        if (this.transactMaterialPartQuantity + this.getTotalIssuedQuantityForLl(currentRow) > currentRow.llQuantity) {
                            if (currentRow.tcmOverConsumptionValid === 'P') {
                                this.sendTransactionEmailNotification = true;
                                this.overConsumptionAuthorizationFromTransactionModal = true;
                                let warningMessage = this.vari[0].THE_REQUIRED_QUANTITY_FOR_THIS_ITEM_IS_RQ_AND_YOU_ARE_TRANSACTING_TQ_WITHOUT_CONT;
                                warningMessage = warningMessage.replace('%1%', currentRow.llQuantity);
                                warningMessage = warningMessage.replace('%2%', this.transactMaterialPartQuantity + this.getTotalIssuedQuantityForLl(currentRow) );
                                this.overConsumptionWarningDetail = warningMessage;

                                if (this.userData.samlUser != true) {
                                    angular.element("#supervisorOverride").modal("show");
                                } else if (this.userData.samlUser === true) {
                                    // check already override or not
                                    this.skillLevelOverrideListData = [];
                                    let params = {
                                        "modLinkFrom":   "SN",
                                        "modLinkPk":     this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
                                        "overriddenFor": this.userData.loginId,
                                        "businessUnit":  this.userData.businessUnit,
                                    };
                                    this.dataService.checkSkillOverride(params).then(skillData => {
                                        if (skillData.data.message) {
                                            self.warningMessage = this.vari[0][skillData.data.message] ? this.vari[0][skillData.data.message] : skillData.data.message;
                                            angular.element("#warningModalParent").modal("show");
                                        } else {
                                            this.skillLevelOverrideListData = skillData.data.gSkillLevelOverrideList;
                                            if (this.skillLevelOverrideListData && this.skillLevelOverrideListData.length > 0) {
                                                // After authenticate
                                                angular.element("#transactMaterialModal").modal("hide");
                                                this.overConsumptionAuthorizationFromTransactionModal = false;
                                                if (this.resumeIssuedQuantity) {
                                                    this.resumeIssuedQuantity(true);
                                                } else {
                                                    this.calculateTransaction(this.issuedQuantityValidation);
                                                }
                                            } else {
                                                // To open SAML login window for supervisor authentication SAML User
                                                console.log("Open SSO Login");
                                                window.localStorage.setItem('modLinkFrom', 'SN');
                                                window.localStorage.setItem('modLinkPk', this.domain.currentOperationInfo.woOperationStepRecord.stepSn);
                                                window.localStorage.setItem('supervisorLoginId', this.supervisorLoginId);
                                                window.localStorage.setItem('overriddenFor', this.userData.loginId);
                                                window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                                window.localStorage.setItem('validateSuperviseOverride', true);
                                                window.localStorage.setItem('overConsumptionAuthorizationFromTransactionModal', true);
                                                window.localStorage.setItem('overConsumptionWarningDetail', this.overConsumptionWarningDetail);
                                                window.localStorage.setItem('moduleName', 'SFE_SUPERVISOR_OVERRIDE');
                                                window.open("../saml/login", '_blank');
                                                $('#newuserDetectMessage').modal('show');
                                            }
                                        }
                                    });
                                }
                                return;
                            }
                        }
                    }
                    angular.element("#transactMaterialModal").modal("hide");
                    this.calculateTransaction(this.issuedQuantityValidation);
                } else {
                    let currentRow = currentRows[0];
                    let totalIssuedQuantity = this.getTotalIssuedQuantity(currentRow);
                    currentRows.splice(0, 1);
                    if (this.transactMaterialPartQuantity + this.getTotalIssuedQuantityForLl(currentRow) > currentRow.llQuantity) {
                        if (currentRow.tcmOverConsumptionValid === 'M') {
                            var warningMessage = this.vari[0].THE_REQUIRED_QUANTITY_FOR_THIS_ITEM_IS_RQ_AND_YOU_ARE_TRANSACTING_TQ;
                            warningMessage = warningMessage.replace('%1%', currentRow.llQuantity);
                            warningMessage = warningMessage.replace('%2%', this.transactMaterialPartQuantity + totalIssuedQuantity );
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.sendTransactionEmailNotification = true;
                                    testRow();
                                }
                            });
                        } else {
                            testRow();
                        }
                    } else {
                        testRow();
                    }
                }
            };

            if (!this.hasInventoryNumber) {
                testRow();
            } else {
                if (this.duplicateInventoryValidated) {
                    testRow();
                } else {
                    if (this.tempInventoryItemData.inventoryItemNumber) {
                        //Only validate if there is an inventory item number.
                        this.validateDuplicateInventoryItemNumber().then(validInventory => {
                            if (validInventory) {
                                testRow();
                            } else {
                                angular.element("#transactMaterialModal").modal("hide");
                            }
                        });
                    } else {
                        angular.element("#transactMaterialModal").modal("hide");
                    }
                }
            }
        }
        return true;
    }

    hideAcceptForMachine(element) {
        return !element.isInPollingMode;
    }

    disableMachineDataPromptOk(deviceId) {
        return !(deviceId != null && deviceId.length > 0) || (this.currentMachineElement.elementType == 'customDataCalculation' && !this.machineVariableActual);
    }

    machineDataPromptClickOk(element) {
        angular.element("#sfeMachineModal").modal('hide');
        if (element.elementType == 'customDataCalculation') {
            this.customDataCalcGridData[element.id][element.selectedRowIndex].measure = this.machineVariableActual;
            getGridInstance(this.customDataCalcGridContainer + element.id).saveEditData().then(() => {
                this.evaluateFormula(element.id);
            });
            this.editCustomDataRow[element.id] = true;
            element.isInPollingMode = false;
        } else {
            this.initiateMachineFunction(element);
        }
    }

    machineFunction(element, url, params, index) {
        this.dataService.getInspectMachineFuncResponse(url, params).then(data=>{
            if (data.message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.value || (params.testName && data[params.testName])) {
                    if (element.isInPollingMode || params.machineDataRetrievalMethod == 'S') {
                        if (element.elementType === 'input' || element.elementType === 'number') {
                            this.customElementData[element.id] = data.value || data[params.testName];
                            if (!element.isInPollingMode)  {
                                this.customeElementDataUpdated();
                            }
                        } else if (element.elementType === 'spcDataEntry') {
                            element.spcDataEntryList[index].variable = data.value || data[params.testName];
                            if (!element.isInPollingMode)  {
                                this.setEditInfoInSpcDataGrid(element, index);
                                getGridInstance(element.spcDataEntryListContainer).saveEditData();
                                this.customeElementDataUpdated();
                            }
                        } else {
                            this.machineVariableActual = data.value ? data.value : data[params.testName];
                        }
                    }
                    if (element.isInPollingMode) {
                        this.timeout(() => {
                            if (element.isInPollingMode) {
                                this.machineFunction(element, url, params, index);
                            }
                        }, 500);
                    }
                }
            }
        });
    }

    saveResultAttachments (attachmentGrp) {
    }

    saveRecordTraceabilityGridChanges() {
        // for (let item of this.tcLowerLevelList) {
        //     if ((!this.isNullOrEmpty(item.lotCode) || !this.isNullOrEmpty(item.inventoryItemNumber)) && (item.issuedQuantity == null || item.issuedQuantity == 0)) {
        //         this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_ISSUED_QTY"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
        //             let grid = getGridInstance(this.tcLowerLevelGridContainer);
        //             let rowIndex = grid.getRowIndexByKey(item.id);
        //             grid.editRow(rowIndex);
        //             grid.focus(grid.getCellElement(rowIndex, "issuedQuantity"));
        //         });
        //         return;
        //     }
        // }
        if (this.domain.snSetup.validateConfigAfterChange == 'T' && this.validateCustomElementRequiredFields()) {
            return;
        }
        saveAttachmentBars([ this.lowerLevelAttachSettings ]).then(() => {
            this.timeout(() => {
                getGridInstance(this.tcLowerLevelGridContainer).saveEditData().then(() => {
                    this.recordTraceabilityIsApplyClicked = true;
                    this.skipDupRowValidation = true;
                    this.traceabilityEdited = false;
                    this.tcDetailService.commitRowChangesForValidate(this.tcLowerLevelGridContainer, this.skipDupRowValidation);
                });
            }, 0);
        });
    }

    disableRecordTraceabilityApply() {
        return this.domain.sfeViewOnly
        || (this.recordTraceabilityIsApplyClicked ? !this.recordTraceabilityIsApplyClicked : true)
        || !this.doesUserHaveSkill();
    }

    openSelectSerialModal(groupManagementInfo, isFromPartialComplete) {
        let buildSerialNumberList = (isFromPartialComplete && !this.isFromPartialComplete) || !isFromPartialComplete;
        this.isFromPartialComplete = isFromPartialComplete;
        if (buildSerialNumberList) {
            this.domain.serialNumbers = [];
            this.domain.assignedSerialNumbers = [];
        }
        this.preCompletionValidation(this.domain.workOrderSerialNumbers, false, groupManagementInfo, this.isStepAlreadyReversedFromComplete).then(() => {
            this.domain.serialNumbersClickOK = this.selectSerialModalClickOk;
            if (buildSerialNumberList) {
                if (this.enableCustomDataCapture || !this.objectIsEmpty(groupManagementInfo)
                    || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
                    if (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length > 0) {
                        let serials = angular.copy(this.domain.workOrderSerialNumbers);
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
                if (this.domain.serialNumbers && this.domain.serialNumbers.length == 1 && this.getOrderQtyOfGroupOrWorkOrder() == 1) {
                    this.snCompletionRightAllBeforeLoadingModal();
                }
                this.storeTempSNsForPartialCompleteModal();
            }
            angular.element("#serialCompletionModal").modal("show");
        });
    }

    getOrderQtyOfGroupOrWorkOrder() {
        let orderQuantity;
        if (!this.objectIsEmpty(this.domain.selectedGroupManagementWoTabListingRow)) {
            orderQuantity = this.domain.selectedGroupManagementWoTabListingRow.workOrderQty;
        } else {
            orderQuantity = this.domain.orderQty;
        }
        return orderQuantity;
    }

    setOpenSerialsForCompletion(serialNumbers) {
        if (serialNumbers && serialNumbers.length > 0) {
            this.domain.batchList.forEach(batchRecord =>  {
                if (this.domain.batchToSerialNumsMap[batchRecord.batchNumber] != null) {
                    let batchSerialRecords = this.domain.batchToSerialNumsMap[batchRecord.batchNumber]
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

    selectSerialModalClickOk(groupManagementInfo, selectedOps) {
        let serialNumberList = [];
        if (this.objectIsEmpty(selectedOps)) {
            let selectedOpts = $('#assignedSerial option');
            if (selectedOpts && selectedOpts.length > 0) {
                for (let i = 0; i < selectedOpts.length; i++) {
                    serialNumberList.push(selectedOpts[i].value);
                }
            }
        } else {
            serialNumberList = selectedOps;
        }

        this.deactivateCustomDataValueForCurrentBatch(serialNumberList);
        if (this.enableCustomDataCapture || !this.objectIsEmpty(groupManagementInfo)
            || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) {
            if (!this.isNullOrEmpty(this.domain.currentSelectedBatch.batchNumber)) {
                this.domain.currentSelectedBatch.quantity = serialNumberList.length;
                if (groupManagementInfo) {
                    groupManagementInfo.quantity = serialNumberList.length;
                }
                this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber] = [];
                this.formBatchToSerialNumsRelation(serialNumberList);
                this.setCurrentBatchSerialNumbers();
                this.updateDataSegmentsAccordingToBatchQuantity();
            }
        }

        if (!this.enableCustomDataCapture && (!this.domain.fromSfeInstruction || !this.domain.sfeInstEnableCustomDataCapture)) {
            this.completionQty = serialNumberList.length;
            if (!this.isFromPartialComplete || (this.updatePctCmplt == 100)) {
                this.initiateCompletionSerialNumberValidation(serialNumberList, false, groupManagementInfo, this.isStepAlreadyReversedFromComplete);
            }
        }
    }

    formBatchToSerialNumsRelation(assignedSerials) {
        if (!this.objectIsEmpty(this.domain.currentSelectedBatch)) {
            this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber] = this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber]
                ? this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber] : [];
            assignedSerials.forEach(serial => {
                let gSerialAssignPk = this.domain.workOrderSerialNumbers.find(function(x) {
                    return x.serialnum == serial;
                }).gserialAssignPk;
                let relationRecord = {};
                relationRecord.sfeBatchRecordsPk = this.domain.currentSelectedBatch.sfeBatchRecordsPk;
                relationRecord.gSerialAssignPk = gSerialAssignPk;
                relationRecord.rStatus = "A";
                this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber].push(relationRecord);
            });
        }
    }

    initiateNewBatchRecord(groupManagementInfo, isFromSfeInstruction, openSerialModal) {
        this.domain.isBatchRecordEdited = true;
        this.domain.isNewBatch = true;
        this.domain.currentSelectedBatch = {};
        this.updateBatchLockStatus(0, false);
        this.setCurrentBatchSerialNumbers();
        let orderQty = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrderQty : this.domain.orderQty;
        if (!this.domain.workOrderSerializable) {
            this.domain.currentSelectedBatch.quantity = this.domain.nonSerializedWorkingQty === null ? orderQty - this.domain.totalBatchQty : this.domain.nonSerializedWorkingQty;
        }

        let highestBatchNumber = this.domain.batchNumbers && this.domain.batchNumbers.length > 0
            ? parseInt(this.domain.batchNumbers[this.domain.batchNumbers.length - 1]) + 1 : 1;
        if (highestBatchNumber >= 100) {
            this.domain.currentSelectedBatch.batchNumber = highestBatchNumber.toString();
        } else if (highestBatchNumber >= 10) {
            this.domain.currentSelectedBatch.batchNumber = "0" + highestBatchNumber;
        } else {
            this.domain.currentSelectedBatch.batchNumber = "00" + highestBatchNumber;
        }
        this.domain.currentSelectedBatch.status = "O";
        this.domain.currentSelectedBatch.businessUnit = !this.objectIsEmpty(groupManagementInfo) ?
            groupManagementInfo.businessUnit : this.domain.currentOperationInfo
                .woOperationStepRecord.businessUnit;
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        this.newBatchIndex = highestBatchNumber - 1;
        this.domain.batchList.push(this.domain.currentSelectedBatch);
        this.domain.currentBatchSerialNumbers = [];
        this.recordIsViewOnly = ((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep)
            && !groupManagementInfo) || sfeViewOnly || !this.doesUserHaveSkill();

        this.domain.isBatchRecordEdited = !this.recordIsViewOnly;
        this.domain.customElementsUpdated = !this.recordIsViewOnly;

        // if(!this.objectIsEmpty(groupManagementInfo)) {
        //     groupManagementInfo.batchNumber = this.domain.currentSelectedBatch.batchNumber;
        //     groupManagementInfo.status = "O";
        //     groupManagementInfo.quantity = this.domain.currentSelectedBatch.quantity;
        // }
        //Load custom data capture elements
        //Need to test further
        if (this.objectIsEmpty(groupManagementInfo) && !isFromSfeInstruction) {
            let promise1 = this.loadCustomElements();
            Promise.all([ promise1 ]).then(data => {
                if (this.domain.snTransHistSnList) {
                    this.dataCaptureIndex = this.domain.snTransHistSnList.length - 1;
                }
                if (this.domain.fromSfeInstruction && this.domain.currentSelectedTimeLapseBatchRecord) {
                    //Need to save the copy for instruction batch records as the original time lapse selected batch
                    //row gets cleared after populating data to time lapse segment
                    this.domain.copyOfSelectedTimeLapseBatchRec = angular.copy(this.domain.currentSelectedTimeLapseBatchRecord);
                }
                if (this.customElementsDataFromDb) {
                    this.updateView(this.customElementsDataFromDb, null, this.domain.currentSelectedBatch, false, groupManagementInfo);
                    this.updatePieceLevelElementsData(this.customElementsDataFromDb, this.domain.currentSelectedBatch);
                    this.loadUILayout(groupManagementInfo);
                    this.loadPieceLevelDataCaptureGrid(groupManagementInfo);
                }
                this.scope.$broadcast('BATCH_NUMBER_UPDATE');
            });
        } else if (isFromSfeInstruction) {
            this.scope.$broadcast('BATCH_NUMBER_UPDATE');
        }
        if (openSerialModal) {
            this.domain.isAllocateSerialModalOpenFromAddButton = true;
            if (isFromSfeInstruction) {
                this.domain.isFromSfeInstruction = true;
            }
            this.selectSerialClicked();
        }
    }

    getWorkOrderSerialNumbersAndBatchRecordsForOpCompletion(groupManagementInfo) {
        this.domain.serialNumbersInfoFetchedForCompletion = true;
        let deferred = this.$q.defer();
        if (this.objectIsEmpty(groupManagementInfo) || this.domain.isStepInfoListForGroupCreationWoSpecific) {
            this.getWorkOrderSerialNumbers(groupManagementInfo, false).then(() => {
                deferred.resolve();
            });
        } else {
            let stepCandidateDetailsForSpecificWo = this.findWorkOrderSpecificGroupStepCandidate(groupManagementInfo.workOrder);
            if (lodash.size(stepCandidateDetailsForSpecificWo) > 0) {
                let serialAssignList = stepCandidateDetailsForSpecificWo[0].gSerialAssignList;
                let serialsUnassignList = stepCandidateDetailsForSpecificWo[0].gSerialUnassigned;
                let serializedWorkOrder = stepCandidateDetailsForSpecificWo[0].serializedWorkOrder;
                this.setWorkOrderSerialRelatedFields(serializedWorkOrder, serialAssignList, serialsUnassignList, groupManagementInfo);
                this.getBatchInfo(groupManagementInfo).then(() => {
                    deferred.resolve();
                });
            } else {
                deferred.resolve();
            }
        }
        return deferred.promise;
    }

    getWorkOrderSerialNumbers(groupManagementInfo, skipGetBatch) {
        this.domain.workOrderSerializable = false;
        let self = this;
        let params = {
            "workOrder":    !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
            "operation":    !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":    !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder : this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "subStepOrder": !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrderSub : this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "controlMfg":   !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opControlManufacturing : this.domain.currentOperationInfo.woOperationStepRecord.opControlManufacturing
        };

        return this.dataService.getGSerialAssignRecords(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.setWorkOrderSerialRelatedFields(data.data.serializedWorkOrder, data.data.gSerialAssignList, data.data.gSerialUnassigned,
                    groupManagementInfo);
                if (!skipGetBatch) {
                    return this.getBatchInfo(groupManagementInfo);
                }
            }
        });
    }

    setWorkOrderSerialRelatedFields(serializedWorkOrder, serialAssignList, serialsUnassigned, groupManagementInfo) {
        this.domain.workOrderSerializable = serializedWorkOrder;
        //Moved scraptStatusSerial manipulation from completions method without changing the code
        this.domain.scrapQty = 0;
        this.hasDestroyedSerial = false;
        if (this.domain.workOrderSerializable) {
            this.domain.workOrderSerialNumbers = serialAssignList;
            this.domain.notCompletedSerials = serialsUnassigned;

            let orderQty = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrderQty : this.domain.selectedWorkOrderData.orderQty;
            this.domain.selectedWoHasLessSerialThanOrderQty = this.domain.workOrderSerialNumbers
                && this.domain.workOrderSerialNumbers.length < orderQty;
            this.updateAlreadySetWorkOrderData(this.domain.selectedWoHasLessSerialThanOrderQty, groupManagementInfo);

            this.domain.scrapStatusBySerial = {};
            for (let key in serialAssignList) {
                this.domain.scrapStatusBySerial[serialAssignList[key].serialnum] = serialAssignList[key].isScrapped;
            }
            for (let key in this.domain.scrapStatusBySerial) {
                this.hasDestroyedSerial = this.hasDestroyedSerial ? this.hasDestroyedSerial : this.domain.scrapStatusBySerial[key];
            }
            for (let key in this.domain.scrapStatusBySerial) {
                if (this.domain.scrapStatusBySerial[key]) {
                    this.domain.scrapQty++;
                }
            }
        }
    }

    doBatchValidation(groupManagementInfo) {
        let orderQuantity = this.objectIsEmpty(groupManagementInfo) ? this.domain.orderQty : groupManagementInfo.workOrderQty;
        if (this.isNullOrEmpty(this.domain.currentSelectedBatch.quantity)) {
            let preventionMsg = this.getVariMessage("THE_WORKING_QUANTITY_CAN_NOT_BE_ZERO");
            this.messageDialogBoxService.show(preventionMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else {
            let allowedQty = this.domain.currentSelectedBatch.quantity;
            if (this.domain.isNewBatch) {
                allowedQty = orderQuantity - this.domain.totalBatchQty;
            } else if (!this.domain.isNewBatch && this.domain.isBatchRecordEdited) {
                allowedQty = orderQuantity - this.domain.totalBatchQty + Number(this.domain.batchList[this.domain.currentSelectedBatchIndex].quantity);
            }
            if (this.domain.currentSelectedBatch.quantity > allowedQty) {
                let preventionMsg = this.getVariMessage("REMAINING_WORKING_QUANTITY_CAN_NOT_BE_GREATER");
                preventionMsg = preventionMsg.replace("%1%", allowedQty);
                this.messageDialogBoxService.show(preventionMsg, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then( () => {
                        this.domain.currentSelectedBatch.quantity = allowedQty;
                    });
                return false;
            }
        }
        return true;
    }

    getTimeLapseNonSerializedBatchSelectGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTimeLapseNonSerializedBatchSelectGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 350;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady - getTimeLapseNonSerializedBatchSelectGridConfig', e );
            superOnContentReady(e);
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData && e.selectedRowsData.length > 0) {
                if (e.selectedRowsData[0].status === 'Completed') {
                    e.component.selectRows(this.domain.currentSelectedTimeLapseBatchRecord);
                } else {
                    this.domain.currentSelectedTimeLapseBatchRecord = e.selectedRowsData[0];
                }
            }
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == "data" && e.data.status === 'Completed') {
                e.rowElement.addClass('tip-light-gray-background');
            }
        };

        gridConfig.stateStoring = initGridStateStoring( this, this.domain.timeLapseNonSerializedBatchSelectGridContainer, this.tcLowerLevelConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.domain.timeLapseNonSerializedBatchSelectGridContainer, this.domain.timeLapseNonSerializedBatchSelectGenericName, this.gridConfigList, this.vari[0] );
        };

        return gridConfig;
    }

    getTimeLapseSerializedBatchSelectGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTimeLapseSerializedBatchSelectGridColumns(this.vari[0]);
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
            $log.info( 'onContentReady - getTimeLapseSerializedBatchSelectGridConfig', e );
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
                e.component.selectRows(this.domain.currentSelectedTimeLapseBatchRecords);
            } else {
                this.domain.currentSelectedTimeLapseBatchRecords = e.selectedRowsData;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'headerRow' && e.command == 'select') {
                e.editorElement.remove();
            }
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == "data" && e.data.isAssigned) {
                e.rowElement.addClass('tip-light-gray-background');
            }
        };

        gridConfig.stateStoring = initGridStateStoring( this, this.domain.timeLapseSerializedBatchSelectGridContainer, this.timeLapseSerializedBatchSelectGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.domain.timeLapseSerializedBatchSelectGridContainer, this.timeLapseSerializedBatchSelectGenericName, this.gridConfigList, this.vari[0] );
        };

        return gridConfig;
    }

    timeLapseNonSerializedBatchSelectPromptClickOk() {
        if (this.isFromSetQuantity && this.domain.currentSelectedTimeLapseBatchRecord && this.setWorkingQtyBatchRow) {
            this.currentSetWorkingQuantityParams.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecord.batchNumber;
            this.isFromSetQuantity = false;
            this.domain.timeLapsePromptCheckDeferred.resolve(this.currentSetWorkingQuantityParams);
            return;
        } else if (this.domain.timeLapsePromptCheckDeferred) {
            this.domain.timeLapsePromptCheckDeferred.resolve();
        }
        if (this.domain.isBatchSelectForWarning) {
            this.domain.isBatchSelectForWarning = false;
            if (this.domain.currentSelectedTimeLapseBatchRecord) {
                let selectedIndex = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.findIndex(row => row.batchNumber === this.domain.currentSelectedTimeLapseBatchRecord.batchNumber);
                if (selectedIndex > -1) {
                    this.currentTimeLapseWarneBatchIndex = selectedIndex;
                    this.initiateTimeLapseWarning();
                }
            }
        } else {
            this.domain.isBatchRecordEdited = true;
            this.initiateNewBatchRecord();
        }
    }

    timeLapseSerializedBatchSelectPromptClickOk() {
        if (this.domain.isBatchSelectForWarning) {
            this.domain.isBatchSelectForWarning = false;
            if (this.domain.currentSelectedTimeLapseBatchRecords && this.domain.currentSelectedTimeLapseBatchRecords.length > 0) {
                let selectedIndex = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.findIndex(row => row.batchNumber === this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber);
                if (selectedIndex > -1) {
                    this.currentTimeLapseWarneBatchIndex = selectedIndex;
                    this.initiateTimeLapseWarning();
                }
            }
        } else {
            this.domain.isBatchRecordEdited = true;
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
            this.domain.currentSelectedBatch.quantity = this.domain.currentSelectedTimeLapseBatchRecords.length;
            this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber] = [];
            let serialNumberList = this.domain.currentSelectedTimeLapseBatchRecords.map(row => row.serialNumber);
            this.formBatchToSerialNumsRelation(serialNumberList);
            this.setCurrentBatchSerialNumbers();
            if (this.domain.currentSelectedTimeLapseBatchRecords && this.domain.currentSelectedTimeLapseBatchRecords.length > 0) {
                //Need to save the copy for instruction batch records as the original time lapse selected batch
                //row gets cleared after populating data to time lapse segment
                if (this.customDataCaptureView && this.customDataCaptureView.length > 0) {
                    this.customDataCaptureView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber;
                    this.customDataCaptureView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = this.frmtDateToDate(this.domain.currentSelectedTimeLapseBatchRecords[0].startDateTime);
                    this.domain.currentSelectedTimeLapseBatchRecords = [];
                } else {
                    this.domain.copyOfSelectedTimeLapseBatchRec = angular.copy(this.domain.currentSelectedTimeLapseBatchRecords[0]);
                    this.scope.$broadcast('BATCH_NUMBER_UPDATE');
                }
            }
            angular.element('#timeLapseSerializedBatchSelectPrompt').modal('hide');
        }
    }

    setStatusTimeLapseWarningBatchSelectList(timeLapseOperationDataList, timeLapseBatchSelectList) {
        timeLapseBatchSelectList.forEach(row => {
            row.startDateTime = this.frmtDateToDate(row.startDateTime);
            let timeLapse = timeLapseOperationDataList.find(x => x.batchNumber === row.batchNumber);
            row.status = "Open";
            row.startDateTime = timeLapse ? timeLapse.completionDate : null;
        });
    }

    allowPrevTimeLapseWarn() {
        return this.currentTimeLapseWarneBatchIndex > 0;
    }

    allowNextTimeLapseWarn() {
        return this.timeLapseWarningResponseData && this.currentTimeLapseWarneBatchIndex < this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.length - 1;
    }

    firstTimeLapseWarnRecord() {
        this.currentTimeLapseWarneBatchIndex = 0;
        this.initiateTimeLapseWarning();
    }

    prevTimeLapseWarnRecord() {
        this.currentTimeLapseWarneBatchIndex -= 1;
        this.initiateTimeLapseWarning();
    }

    nextTimeLapseWarnRecord() {
        this.currentTimeLapseWarneBatchIndex += 1;
        this.initiateTimeLapseWarning();
    }

    lastTimeLapseWarnRecord() {
        this.currentTimeLapseWarneBatchIndex = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.length - 1;
        this.initiateTimeLapseWarning();
    }

    openTimeLapseWarningBatchSelectPrompt(isSerial) {
        this.domain.isBatchSelectForWarning = true;
        if (isSerial) {
            this.domain.timeLapseSerializedBatchPromptFirstLoad = true;
            angular.element('#timeLapseSerializedBatchSelectPrompt').modal('show');
        } else {
            angular.element('#timeLapseNonSerializedBatchSelectPrompt').modal('show');
        }
    }

    createBatchClicked(groupManagementInfo, isFromSfeInstruction) {
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && !this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo)) {
            runClockOn( this.userData.loginId, this.domain, this).then( result => {
                $log.info("checkTraceabilityClockOnCheck", result.clockedOn);
                if (result.lessSerialValidationFailed) {
                    return;
                }
                if ( result.clockedOn ) {
                    this.refreshSfeOperationQuickGrid();
                    this.getClockState();
                }
                this.validateAndInitiateBatchCreation(groupManagementInfo, isFromSfeInstruction);
            });
        } else {
            this.validateAndInitiateBatchCreation(groupManagementInfo, isFromSfeInstruction);
        }
    }

    validateAndInitiateBatchCreation(groupManagementInfo, isFromSfeInstruction) {
        this.domain.nonSerializedWorkingQty = null;
        let orderQty = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrderQty : this.domain.orderQty;
        if (orderQty == this.domain.totalBatchQty) {
            let preventionMsg = this.getVariMessage("NO_REMAINING_WORKING_QUANTITY_AVAILABLE_FOR_THIS_OPERATION");
            this.messageDialogBoxService.show(preventionMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (!this.domain.isTimeLapseElementInStep || this.domain.workOrderSerializable) {
            if (orderQty === 1) {
                this.initiateNewBatchRecord(groupManagementInfo, isFromSfeInstruction, false);
            } else if (this.domain.workOrderSerializable) {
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
        let dataGrid = getGridInstance(this.domain.timeLapseNonSerializedBatchSelectGridContainer);
        dataGrid.deselectAll();
        this.domain.currentSelectedTimeLapseBatchRecord = null;
        angular.element('#timeLapseNonSerializedBatchSelectPrompt').modal('show');
    }

    openWorkingQuantityModal(orderQty) {
        this.domain.workingQtyModalDeffer = this.$q.defer();
        this.domain.nonSerializedWorkingQty = orderQty - this.domain.totalBatchQty;
        angular.element('#nonSerializedWorkingQuantityModal').modal('show');
        return this.domain.workingQtyModalDeffer.promise;
    }

    selectSerialClicked(groupManagementInfo) {
        if (!this.domain.isTimeLapseElementInStep) {
            this.openSelectSerialModal(groupManagementInfo);
            return;
        }

        if (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length > 0) {
            let serials = [];
            this.domain.batchList.forEach(batchRecord =>  {
                if (this.domain.currentSelectedBatch.batchNumber != batchRecord.batchNumber && this.domain.batchToSerialNumsMap[batchRecord.batchNumber] != null) {
                    let batchSerialRecords = this.domain.batchToSerialNumsMap[batchRecord.batchNumber]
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
        let dataGrid = getGridInstance(this.domain.timeLapseSerializedBatchSelectGridContainer);
        dataGrid.refresh();
        dataGrid.repaint();
        dataGrid.selectRows(this.domain.currentSelectedTimeLapseBatchRecords);

        this.domain.timeLapseSerializedBatchPromptFirstLoad = true;

        angular.element('#timeLapseSerializedBatchSelectPrompt').modal('show');
    }

    batchRecordChanged() {
        this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
            if (this.domain.lockedBatchPk == this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.batchLockedByOther) {
                this.domain.isBatchRecordEdited = true;
                this.updateDataSegmentsAccordingToBatchQuantity();
            }
        });
    }

    setElementReadOnly(element) {
        let batchViewOnly =  false;
        if (this.objectIsEmpty(this.domain.currentSelectedBatch) || !this.domain.currentSelectedBatch.batchNumber
            || this.domain.currentSelectedBatch.status == 'C' || this.domain.batchLockedByOther) {
            batchViewOnly = true;
        }
        element.isReadOnly = element.isReadOnlyOrig || batchViewOnly;
        if (element.elementType === "recordAsset") {
            if (element.subElements && element.subElements.length > 0) {
                element.subElements.forEach(subElement => {
                    subElement.isReadOnly = element.isReadOnly;
                });
            }
        } else if (element.elementType == 'attachmentbarWithTextarea') {
            element.attachmentSettings.isViewOnly = element.isReadOnlyOrig || batchViewOnly || this.priorStepIncompleteForSingleQtyWO();
        }
    }

    completeAllOpenQtyValidation(completableQty) {
        if ((this.enableCustomDataCapture || this.customDataCaptureInstView.length > 0 || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture)) && (this.customDataCaptureView.length > 0 || this.customDataCaptureInstView.length > 0)) {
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
                this.messageDialogBoxService.show(preventionMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    disableBatchWorkingQuantity(groupManagementInfo) {
        let groupManagementEditionalCondition = false;
        if (!this.objectIsEmpty(groupManagementInfo)) {
            groupManagementEditionalCondition = !this.domain.isNewBatch;
        }
        let isOperationStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(groupManagementInfo);
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return this.domain.workOrderSerializable || sfeViewOnly || this.objectIsEmpty(this.domain.currentSelectedBatch) || this.domain.currentSelectedBatch.status == 'C' || groupManagementEditionalCondition || (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.commonOperation == 'T' && this.domain.currentOperationInfo.woOperationStepRecord.cloneAssociatedSpecInst == 'F')
        || this.domain.batchLockedByOther || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep || isOperationStepAlreadyReversedFromComplete || !this.doesUserHaveSkill();
    }

    viewSerialNumber() {
        if (this.isNullOrEmpty(this.viewSerialValue)) {
            return;
        }
        let showPrevMsg = false;
        if (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length > 0
            && this.domain.batchList && this.domain.batchList.length > 0 && !this.objectIsEmpty(this.domain.batchToSerialNumsMap)) {
            let serial = this.viewSerialValue;
            let serialRecord = this.domain.workOrderSerialNumbers.find(x => x.serialnum == serial);
            if (serialRecord != null) {
                for (let index in this.domain.batchList) {
                    let batchSerials = this.domain.batchToSerialNumsMap[this.domain.batchList[index].batchNumber];
                    if (batchSerials && batchSerials.length > 0) {
                        let serialRelation = batchSerials.find(x => x.gSerialAssignPk == serialRecord.gserialAssignPk);
                        if (serialRelation != null) {
                            this.domain.currentSelectedBatchIndex = Number(index);
                            this.setRecordDataCapture();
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
            this.messageDialogBoxService.show(preventionMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    disableSelectSerialButton(groupManagementInfo) {
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return (sfeViewOnly && ((!this.domain.selectedWorkOrderData)
            || (this.domain.selectedWorkOrderData && !this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData))))
            || this.objectIsEmpty(this.domain.currentSelectedBatch) || this.domain.batchLockedByOther || !this.doesUserHaveSkill();
    }

    disableSaveDataCollection(groupManagementInfo) {
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return sfeViewOnly || this.objectIsEmpty(this.domain.currentSelectedBatch) || (!this.isCustomElementEdited
            && !this.domain.isBatchRecordEdited) || this.domain.currentSelectedBatch.status == 'C' || this.domain.batchLockedByOther
            || this.priorStepIncomplete() || !this.doesUserHaveSkill();
    }

    disableShopDataNavigation() {
        return this.isCustomElementEdited || this.domain.isBatchRecordEdited;
    }

    disableSelectSerialOp() {
        let orderQuantity;
        let groupManagementAdditionalCond = false;
        if (!this.objectIsEmpty(this.domain.selectedGroupManagementWoTabListingRow)) {
            orderQuantity = this.domain.selectedGroupManagementWoTabListingRow.workOrderQty;
            groupManagementAdditionalCond = !this.domain.isNewBatch || this.domain.shopDataOpenedFromGroupManagement;
        } else {
            orderQuantity = this.domain.orderQty;
        }
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(this.domain.selectedGroupManagementWoTabListingRow);
        return ((this.enableCustomDataCapture || (this.domain.fromSfeInstruction && this.domain.sfeInstEnableCustomDataCapture))
            && (this.objectIsEmpty(this.domain.currentSelectedBatch) || this.domain.currentSelectedBatch.status == 'C')
            || this.domain.batchLockedByOther) || groupManagementAdditionalCond || orderQuantity == 1 || isStepAlreadyReversedFromComplete;
    }


    validateAllRecordAssetNumberElementData(allElements) {
        let deferred = $.Deferred();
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
                this.dataService.validateAllRecordAssetElementData(params).then(result => result.data).then(data => {
                    if (data.message) {
                        let errorMessage = this.vari[0].FOLLOWING_RECORD_ASSET_ELEMENT_HAVE_ERRORS.replace('%1%',
                            getErrorMessageFromErrorMap(JSON.parse(data.message), subElementsForLabel, this.vari[0]));
                        this.messageDialogBoxService.show(errorMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        deferred.reject();
                    } else {
                        deferred.resolve();
                    }
                });
            } else {
                deferred.resolve();
            }
        } else {
            deferred.resolve();
        }

        function getErrorMessageFromErrorMap(errorMap, elements, lang) {
            let errorMessage = '';
            Object.keys(errorMap).forEach(elementId => {
                let assetElements = elements.filter(x=> x.id == elementId);
                if (assetElements && assetElements.length > 0) {
                    let element = assetElements[0];
                    let message = errorMap[elementId];
                    let errorMsg = lang[message] || message;
                    errorMessage += element.label + ' : ' + errorMsg + '\n';
                }
            });
            return errorMessage;
        }

        return deferred.promise();
    }

    initiatePlanRevisionChangeWarning(workOrderObj, stepObj) {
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

    showRevisionChangeWarning(workOrderObj, stepObj) {
        const workOrder = workOrderObj.workOrder;
        const stepOrder = stepObj.stepOrder;
        const stepOrderSub = stepObj.stepOrderSub;
        const operationCode = stepObj.operationCode;
        if (this.messageDialogBoxService) {
            this.messageDialogBoxService
                .show(this.getVariMessage("SFE_WORK_ORDER_PLAN_REVISION_CHANGED_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OKCANCEL)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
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

    getRequestParamsForRevisionChangeWarning(workOrderObj, stepObj) {
        return {
            "operationCode":        stepObj.operationCode,
            "partNumber":           workOrderObj.partNumber,
            "partRevision":         workOrderObj.partRevision,
            "workOrder":            stepObj.workOrder,
            "stepOrder":            stepObj.stepOrder,
            "subStepOrder":         stepObj.stepOrderSub,
            "routeCode":            workOrderObj.templateRouterCodeUsed,
            "routeNumber":          workOrderObj.templateRouteNumberUsed,
            "businessUnit":         this.userData.businessUnit,
            'planNumber':           workOrderObj.planNumber,
            'planRevision':         workOrderObj.planRevision,
            'operator':             this.userData.loginId,
            'isFromSFEInstruction': true
        };
    }

    checkEligibilityToShowRevisionChangeWarning(workOrderObj, stepObj) {
        let request = this.getRequestParamsForRevisionChangeWarning(workOrderObj, stepObj);
        return this.dataService.checkEligibilityToShowRevisionChangeWarning(request)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    if (this.messageDialogBoxService) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }
                } else {
                    return data.response;
                }
            });
    }

    saveRevisionWarningAcknowledgment(workOrderObj, stepObj) {
        let request = this.getRequestParamsForRevisionChangeWarning(workOrderObj, stepObj);
        return this.dataService.saveRevisionWarningAcknowledgment(request)
            .then(result => result.data);
    }

    makeCurrentStepReadOnlyForRevisionChangeWarning() {
        this.enableCompletion(this, false);
        this.enableClockOn(this, false);
        this.disableSubMenu(this);
        this.enableViewTime(this);
        this.enableSerialNumbers(this, false);
        if (!this.checkShopDataInEditState()) {
            this.enableShopData(this, false);
            this.domain.currentOperationInfo.isOperationReadOnly = true;
            this.domain.currentOperationInfo.isOperationNotesReadOnly = true;
            this.scope.$broadcast('OPERATION_CHANGED');
        }
    }

    checkShopDataInEditState() { // duplication code in okShopDataCollection funciton
        let customDataEdited = false;
        this.expirationWarningFromMaterialAllocationLoad = false;
        for (let key in this.editCustomDataRow) {
            if (this.editCustomDataRow[key]) {
                customDataEdited = true;
            }
        }
        if (this.traceabilityEdited || this.isOperationNotesEdited
            || (!this.objectIsEmpty(this.domain.currentSelectedBatch) && (this.isCustomElementEdited || customDataEdited || this.domain.isBatchRecordEdited))) {
            return true;
        }
        return false;
    }
    assetUsage() {
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            this.loadShopRecordToolsData(true);
        } else {
            this.shopToolsGridData = [];
            this.shopToolsGridConfig = this.getShopToolsGridConfig();
            this.sfeRequiredToolListingGridConfiguration = this.getSfeRequiredToolListingGridConfig(this);
            angular.element("#assetUsageModal").modal("show");
            this.setFocusToBarcodeInput("barCodeInputAssetUsageModal");
        }
    }

    checkTraceability() {
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && this.doesUserHaveSkill()) {
            runClockOn( this.userData.loginId, this.domain, this).then( result => {
                $log.info("checkTraceabilityClockOnCheck", result.clockedOn);
                if (result.lessSerialValidationFailed) {
                    return;
                }
                if ( result.clockedOn ) {
                    this.getClockState();
                }
                this.initiateTraceability();
            });
        } else {
            this.initiateTraceability();
        }
    }

    initiateTraceability() {
        let wparams = {
            "workOrder":    this.domain.selectedWorkOrderData.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.shopFloorExecutionService.getTraceableConfigList(wparams).then(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#sfeWarningMess').modal('show');
                if (message === "TRACEABLE_CONFIGURATION_IS_REQUIRED_NONE_EXIST_FOR_WO"
                    || message === "TRACEABLE_CONFIGURATION_IS_NOT_REQUIRED_NONE_EXIST_FOR_WO") {
                    this.recordTraceability();
                }
            } else {
                this.recordTraceability();
            }
        });
    }

    recordTraceability() {
        this.traceableItemOptions = [
            {
                "value": 'lotCode',
                "label": this.getVariMessage('LOT_CODE')
            },
            {
                "value": 'heatCode',
                "label": this.getVariMessage('HEAT_CODE')
            },
            {
                "value": 'dateCode',
                "label": this.getVariMessage('DATE_CODE')
            },
            {
                "value": 'traceCode',
                "label": this.getVariMessage('TRACE_CODE')
            },
            {
                "value": 'inventoryItemNumber',
                "label": this.getVariMessage('INVENTORY_ITEM_NUMBER')
            }
        ];
        this.traceableItemOptions.sort((a, b) => {
            let labelA = a.label.toUpperCase();
            let labelB = b.label.toUpperCase();
            if (labelA > labelB) {
                return 1;
            } else if (labelA < labelB) {
                return -1;
            } else {
                return 0;
            }
        });
        if (this.sendWoMaterialTransactToOracle) {
            this.traceableItemOptions = this.traceableItemOptions.filter(item => item.value != 'LOT' && item.value != 'INVENTORY_ITEM');
        }
        this.traceableItemSelected = null;
        this.valueSelected = "";
        this.snSetupObj = this.snSetup;
        if (!this.snSetupObj) {
            this.getSnSetup();
        }
        this.tcGridLoaded = false;
        this.showCurrentOperationSelected = true;
        this.showOpenQuantityOnly = false;
        this.showTcmItemsOnly = false;
        this.tiOnly = true;
        this.isOperationalizedBom = false; //Initializing this flag
        this.recordIsViewOnly = this.recordIsViewOnly || !this.doesUserHaveSkill();
        this.gridCanEdit = !this.recordIsViewOnly;
        this.lowerLevelAttachSettings.isViewOnly = this.recordIsViewOnly;
        this.tcLowerLevelGridContainer = 'tcLowerLevelShopDataGridContainer';
        this.tcLowerLevelConfigGenericName = 'tcLowerLevelShopData';
        this.openingRecordTraceabilityModal = true;
        this.tcMultipleWorkOrders = [];
        this.tcWorkOrderMap = new Map();
        this.tcWorkOrderMap.set(this.domain.selectedWorkOrderData.workOrder, this.domain.selectedWorkOrderData);
        this.snUpperLevelMap = new Map();
        this.issuedQuantityMap.clear();
        this.populateValuesForInactiveInventory(false);
        this.getLowerLevelTransactionTypeList();
        this.isSerialized = (this.domain.selectedWorkOrderData.woSerialCount && this.domain.selectedWorkOrderData.woSerialCount > 0) ? true : false;
        this.traceabilityEdited = false;
        if (!this.tcLowerLevelGridConfig) {
            this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig(!this.recordIsViewOnly, this.isSerialized, this.sendWoMaterialTransactToOracle);
        } else {
            let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
            let columns = this.shopFloorExecutionService.getLowerLevelGridColumns(this, !this.recordIsViewOnly, this.isSerialized, this.sendWoMaterialTransactToOracle);
            // dataGrid.beginUpdate();
            // for (let column of columns) {
            //     for (let field in column) {
            //         if (field !=  'dataField') {
            //             dataGrid.columnOption(column.dataField, field, column[field]);
            //         }
            //     }
            // }
            // dataGrid.endUpdate();
        }
        this.lowerLevelCustomElementIds = [];
        if (this.objectIsEmpty(this.lowerLevelIdToElementMap)) {
            this.getUILayoutForLowerLevel().then(() => {
                this.getTcLowerLevelListForMassDataEntry();
            });
        } else {
            this.getTcLowerLevelListForMassDataEntry();
        }

        angular.element("#recordTraceabilityModal").modal("show");
        this.setFocusToBarcodeInput("barCodeInputTraceabilityModal");
    }

    okRecordTraceability() {
        if (getGridInstance(this.tcLowerLevelGridContainer).hasEditData() || this.traceabilityEdited || !this.disableRecordTraceabilityApply()) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element('#sfeWarningMess').modal('show');
        } else {
            angular.element("#recordTraceabilityModal").modal("hide");
            this.setFocusToBarcodeInput("barCodeInput");
            if (this.domain.tcLowerLevelDataChanged) {
                this.scope.$broadcast('GET_TC_LOWER_LEVEL_LIST');
            }
            this.tcLowerLevelList = [];
            this.tcOldLowerLevelList = [];
            this.tcModifiedLowerLevelList = [];
            this.tiOnly = true;
            this.tcMultipleWorkOrders = [];
            this.tcWorkOrderMap = new Map();
            this.traceableItemSelected = null;
            this.showTcmItemsOnly = false;
            this.showOpenQuantityOnly = false;
            this.showCurrentOperationSelected = false;
            this.lowerLevelComments = '';
            this.lowerLevelAttachSettings.attachmentGrp = 0;
            this.domain.tcLowerLevelDataChanged = false;
        }
    }

    performActionFromBarcodeSFE(barCodeString) {
        if (this.domain.originalOperationGridData.length > 0 && !this.domain.disableWOButtons && !this.domain.sfeViewOnly && !this.doesUserHaveSkill()) {
            switch (barCodeString.toLowerCase()) {
                case 'partial':
                    if (!this.domain.completionDisabled && !this.domain.customElementsUpdated && this.completionsVisible) {
                        this.performActionFromBarcode("completeParialButton", true);
                    }
                    break;
                case 'complete':
                    if (!this.domain.completionDisabled && !this.domain.customElementsUpdated && this.completionsVisible) {
                        this.performActionFromBarcode("completeAllButton", true);
                    }
                    break;
                case "shop data":
                    if (!this.domain.shopDataDisabled) {
                        this.performActionFromBarcode("shopDataButton", true);
                    }
                    break;
                case 'asset':
                    if (this.domain.currentOperationInfo.operation.launchExternalType === 'N') {
                        this.performActionFromBarcode("assetUsageButton", true);
                    }
                    break;
                case 'traceability':
                    this.performActionFromBarcode("traceabilityButton", true);
                    break;
                case 'serial':
                    if (!this.domain.serialNumbersDisabled) {
                        this.performActionFromBarcode("serialNumberButton", true);
                    }
                    break;
                case 'witness':
                    if (!(!this.domain.selectedWorkOrderData || !this.domain.selectedWorkOrderData.workOrder
                        || this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == 'N'
                        || this.domain.currentOperationInfo.woOperationStepRecord.reqSfeWitness == 'null')) {
                        this.performActionFromBarcode("witnessButton", true);
                    }
                    break;
                case 'clock':
                    if (!(this.userData.businessUnitObj.activateTimeCharging == 'F' || this.userData.businessUnitObj.allowMultiTime == 'T'
                        || this.userData.businessUnitObj.allowClockMultipleOp == 'T'
                        || (this.domain.sfeClockState && this.domain.sfeClockState.transactType != 'O'))) {
                        this.performActionFromBarcode("clockOnButton", true);
                    } else if (!(this.userData.businessUnitObj.activateTimeCharging == 'F' || this.userData.businessUnitObj.allowMultiTime == 'T'
                        || this.userData.businessUnitObj.allowClockMultipleOp == 'T'
                        || !this.domain.sfeClockState || this.domain.sfeClockState.transactType == 'O')) {
                        this.performActionFromBarcode("clockOffButton", true);
                    } else if (!(this.userData.businessUnitObj.activateTimeCharging == 'F' || (this.userData.businessUnitObj.allowMultiTime != 'T' && this.userData.businessUnitObj.allowClockMultipleOp != 'T'))) {
                        this.performActionFromBarcode("multiTimeClockOnButton", true);
                    }
                    break;
                case 'data-entry':
                    //this.performActionFromBarcode("completeParialButton", true);
                    this.scope.$broadcast('FOCUS_ON_INSTRUCTION_DATA_SEGMENT');
                    $log.info("broadcast FOCUS_ON_INSTRUCTION_DATA_SEGMENT");
                    break;
                case 'select':
                    this.performActionFromBarcode("qeInput", false);
                    break;
                case 'view time':
                    this.performActionFromBarcode("viewTimeButton", true);
                    break;
                default:
                    break;
            }
        }
    }

    performActionFromBarcodeModals(barCodeString, fromModal) {
        switch (fromModal) {
            case 'shopDataModal':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.okShopDataCollection();
                }
                break;
            case 'assetUsageModal':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.assetUsageModalClickOk();
                }
                break;
            case "recordTraceabilityModal":
                if (barCodeString.toLowerCase() === 'ok') {
                    this.okRecordTraceability();
                }
                break;
            case 'serialNumbersModal':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.serialNumbersModalClickOk();
                }
                break;
            case 'witnessModal':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.validateAndCompleteAddWitness();
                } else if (barCodeString.toLowerCase() === 'cancel') {
                    this.cancelAddWitness();
                }
                break;
            case 'viewClockedTime':
                if (barCodeString.toLowerCase() === 'ok') {
                    this.viewTimeModalClickOk();
                }
                break;
            default:
                break;
        }
    }

    barCodeInputChanged(keyEvent, fromModal) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            if (this.domain.isMultipleOperationStepSelected && this.barCodeInput != "complete") {
                this.barCodeInput = "";
                return;
            }
            if (!fromModal) {
                this.performActionFromBarcodeSFE(this.barCodeInput);
                this.barCodeInput = "";
                return;
            }
            this.performActionFromBarcodeModals(this.barCodeInput, fromModal);
            this.barCodeInput = "";
        }
    }

    setFocusToBarcodeInput(id) {
        this.timeout(() => {
            angular.element('#' + id).focus();
        }, 100);
    }

    assetUsageModalClickOk() {
        angular.element("#assetUsageModal").modal("hide");
        this.setFocusToBarcodeInput("barCodeInput");
    }

    serialNumbersModalClickOk() {
        angular.element("#serialNumbersModal").modal("hide");
        this.setFocusToBarcodeInput("barCodeInput");
    }

    materialAllocationCureValidation(workOrderOperationStep, serialNumberList) {
        let params = {
            "workOrderOperationStep": workOrderOperationStep,
            "serialNumbers":          serialNumberList ? serialNumberList : []
        };
        return this.dataService.materialAllocationCureValidate(params).then(data => {
            if (data.data.message) {
                let msg = data.data.message;
                this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.data.validationSuccess) {
                this.failedMatAllocs = null;
            } else if (data.data.notCuredMatAllocs && data.data.notCuredMatAllocs.length > 0) {
                this.failedMatAllocs = data.data.notCuredMatAllocs;
            }
        });
    }

    isLastStep(workOrderOperationStep, gridData) {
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

    viewTimeModalClickOk() {
        angular.element("#viewClockedTime").modal("hide");
        this.setFocusToBarcodeInput("barCodeInput");
    }

    getGroupManagementListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'groupNumber',
                "caption":   lang.GROUP_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER,
                "visible":   this.domain.serializedGroup
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_DASH_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang.OPERATION_STATUS,
                "cellTemplate": function (container, options) {
                    if ((options.data.openNcCount == 0) && (options.data.closedNcCount > 0)) {
                        container.addClass('tip-purple-background');
                    } else if ((options.data.openNcCount + options.data.closedNcCount) > 0 ) {
                        container.addClass('tip-red-background');
                    } else if (options.data.operationStatus == "W" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        if (options.data.launchExternalType == "P") {
                            container.addClass('tip-light-gray-background');
                        } else {
                            container.addClass('tip-light-blue-background');
                        }
                    } else if (options.data.operationStatus == "C" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-green-background');
                    } else if (options.data.operationStatus == "S" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-yellow-background');
                    } else if (options.data.operationStatus == "S" && (options.data.openFailchainNcCount > 0 )) {
                        container.addClass('tip-orange-background');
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
                "dataField": 'groupQuantity',
                "caption":   lang.GROUP_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang.WO_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang.MANUFACTURING_COMPLETION_QUANTITY
            },
        ];
        return columns;
    }

    getGroupManagementWoGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'groupNumber',
                "caption":   lang.GROUP_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang.OPERATION_STATUS,
                "cellTemplate": function (container, options) {
                    if ((options.data.openNcCount == 0) && (options.data.closedNcCount > 0)) {
                        container.addClass('tip-purple-background');
                    } else if ((options.data.openNcCount + options.data.closedNcCount) > 0 ) {
                        container.addClass('tip-red-background');
                    } else if (options.data.operationStatus == "W" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        if (options.data.launchExternalType == "P") {
                            container.addClass('tip-light-gray-background');
                        } else {
                            container.addClass('tip-light-blue-background');
                        }
                    } else if (options.data.operationStatus == "C" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-green-background');
                    } else if (options.data.operationStatus == "S" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-yellow-background');
                    } else if (options.data.operationStatus == "S" && (options.data.openFailchainNcCount > 0 )) {
                        container.addClass('tip-orange-background');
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
                "dataField": 'groupQuantity',
                "caption":   lang.GROUP_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'serialNum',
                "caption":      lang.SERIAL_NUMBER,
                "visible":      this.domain.serializedGroup,
                "allowEditing": true
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang.WO_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang.MANUFACTURING_COMPLETION_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WO_NUMBER,
                "allowEditing": true
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_DASH_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }

    disableGroupManagement() {
        return this.userData.businessUnitObj.activateWoGroupProcessing != 'T';
    }

    groupManagementClicked() {
        angular.element('#groupManagementModal').modal('show');
        this.domain.currentGroupManagementModalState = "fullScreen";
        this.toggleBetweenFullScreenAndModal();
    }

    viewExistingGroups() {
        angular.element('#groupManagementModal').modal('hide');
        if (this.domain.selectedGroupOperationListRows && this.domain.selectedGroupOperationListRows.length > 0) {
            this.domain.showGroupManagementFooter = false;
            this.readOnlyShopDataOperationNotes = true;
            angular.element('#sfeGroupManagement').modal('show');
            this.timeout(function() {
                angular.element('#gmListing').trigger('click');
                angular.element('#groupManagementListingTab').addClass('active');
            });
            this.populateGroupListing(this.domain.selectedGroupOperationListRows, false, true);
        } else {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getAllOpenGroupsByBusinessUnit(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.readOnlyShopDataOperationNotes = true;
                    angular.element('#sfeGroupManagement').modal('show');
                    this.timeout(function() {
                        angular.element('#gmListing').trigger('click');
                        angular.element('#groupManagementListingTab').addClass('active');
                    });
                    this.populateGroupListing(data.data.groupListingRecords, false, false, true);
                }
            });
        }
    }

    populateGroupListing(selectedRows, afterCreateGroup, filterOutCompleteGroups, useAllSelectedRowsWithoutFiltering: boolean = false) {
        this.domain.sfeGroupListingGridConfig = this.getGroupListingGridConfig(this);
        this.domain.currentlySelectedGroupManagementRow = {};

        if (selectedRows && selectedRows.length > 0) {
            if (useAllSelectedRowsWithoutFiltering) {
                this.domain.groupListingGridData = angular.copy(selectedRows);
            } else {
                let selectedWorkOrders = selectedRows.map(row => row.workOrder);
                let selectedOperations = null;
                if (this.domain.showGroupOperationList || this.domain.serializedGroup) {
                    selectedOperations = selectedRows.map(row => row.operationCode);
                }
                this.domain.groupListingGridData = [];
                this.domain.groupListingGridData = this.domain.completeGroupListingData.filter(record => {
                    if (selectedWorkOrders.includes(record.workOrder) && ((selectedOperations && selectedOperations.includes(record.operationCode)) || !selectedOperations)) {
                        return record;
                    }
                });
            }
        }

        if (filterOutCompleteGroups) {
            this.domain.groupListingGridData = this.domain.groupListingGridData.filter(record => record.groupStatus != 'C');
        }

        if (afterCreateGroup) {
            let newlyCreatedGroupRows = this.domain.groupListingGridData.filter(record => record.groupNumber == this.domain.newlyCreatedGroup.groupNumber);
            this.domain.currentlySelectedGroupManagementRow = newlyCreatedGroupRows[0];
            this.domain.currentlySelectedGroupManagementRowIndex = this.domain.groupListingGridData.indexOf(this.domain.currentlySelectedGroupManagementRow);
        } else {
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[0];
            this.domain.currentlySelectedGroupManagementRowIndex = 0;
        }
    }

    getGroupListingGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getGroupManagementListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (!e.component.getSelectedRowsData() || e.component.getSelectedRowsData().length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.domain.sfeGroupListingGridContainer, self.domain.sfeGroupListingGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.domain.sfeGroupListingGridContainer, self.domain.sfeGroupListingGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                self.domain.currentlySelectedGroupManagementRow = e.data;
                self.domain.currentlySelectedGroupManagementRowIndex = self.domain.groupListingGridData.indexOf(e.data);
                self.domain.customElementDtoList = [];
                this.timeout(function() {
                    angular.element('#bmWoTab').trigger('click');
                    angular.element('#groupManagementWorkOrderTab').addClass('active');
                });
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.customElementDtoList = [];
                self.domain.currentlySelectedGroupManagementRow = e.selectedRowsData[0];
                self.domain.currentlySelectedGroupManagementRowIndex = self.domain.groupListingGridData.indexOf(e.selectedRowsData[0]);
            }
        };

        return gridConfig;
    }

    getGroupManagementWoGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getGroupManagementWoGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.editing = {
            "mode":          "cell",
            "allowUpdating": "!vm.domain.allowGroupManagementOperation"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (!e.component.getSelectedRowsData() || e.component.getSelectedRowsData().length == 0) {
                e.component.selectRowsByIndexes(self.domain.groupManagementWoTabListingSelectedIdx);
            }
            if (self.domain.focusWoTabWoCell) {
                e.component.focus(e.component.getCellElement(self.domain.groupManagementWoTabListingSelectedIdx, 'workOrder'));
                e.component.editCell(self.domain.groupManagementWoTabListingSelectedIdx, 'workOrder');
                self.domain.woTabWoCellFocusCount += 1;
                if (self.domain.woTabWoCellFocusCount >= 2) {
                    self.domain.focusWoTabWoCell = false;
                }
            } else if (self.domain.focusWoTabSerialCell) {
                e.component.focus(e.component.getCellElement(self.domain.groupManagementWoTabListingSelectedIdx, 'serialNum'));
                e.component.editCell(self.domain.groupManagementWoTabListingSelectedIdx, 'serialNum');
                self.domain.focusWoTabSerialCell = false;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType === "dataRow") {
                if (!self.domain.allowGroupManagementWoGridCellEdit || !self.domain.selectedGroupManagementWoTabListingRow.isNew) {
                    e.editorOptions.readOnly = true;
                }
                let gridInfoObj = {
                    "selectedRow": self.domain.selectedGroupManagementWoTabListingRow,
                    "selectedIdx": self.domain.groupManagementWoTabListingSelectedIdx,
                    "container":   self.domain.sfeGroupManagementWoGridContainer,
                    "gridData":    self.domain.groupManagementWoGridData
                };
                if (e.dataField === "workOrder") {
                    e.editorElement.addClass("uppercase");
                    e.editorOptions.onValueChanged =  (args) => {
                        this.domain.lastEditedWoTabGridCell = 'workOrder';
                        args.value = args.value.toUpperCase();
                        self.validateSerializedGroupCreationRow('workOrder', e.row.data, args, gridInfoObj);
                    };
                }
                if (e.dataField === "stepOrder") {
                    e.editorOptions.onValueChanged =  (args) => {
                        this.domain.lastEditedWoTabGridCell = 'stepOrder';
                        self.validateSerializedGroupCreationRow('stepOrder', e.row.data, args, gridInfoObj);
                    };
                }
                if (e.dataField === "stepOrderSub") {
                    e.editorOptions.onValueChanged =  (args) => {
                        this.domain.lastEditedWoTabGridCell = 'stepOrderSub';
                        self.validateSerializedGroupCreationRow('stepOrderSub', e.row.data, args, gridInfoObj);
                    };
                }
                if (e.dataField == 'serialNum') {
                    e.editorElement.addClass("uppercase");
                    e.editorOptions.onValueChanged = (args) => {
                        args.value = args.value.toUpperCase();
                        this.domain.lastEditedWoTabGridCell = 'serialNum';
                        self.takeActionOnSerialNumberValueGrpCreationGrid(e.row.data, args.value, gridInfoObj);
                    };
                }
            }
        };

        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch (e.jQueryEvent.key) {
                case "Enter":
                    if (self.domain.lastEditedWoTabGridCell == 'serialNum') {
                        e.handled = true;
                        self.domain.focusWoTabWoCell = true;
                    } else if (self.domain.lastEditedWoTabGridCell == 'workOrder') {
                        e.handled = true;
                        self.domain.focusWoTabWoCell = false;
                        self.domain.focusWoTabSerialCell = true;
                        focusGridCell(self.domain.sfeGroupManagementWoGridContainer, self.domain.selectedGroupManagementWoTabListingRow, 'serialNum');
                        getGridInstance(self.domain.sfeGroupManagementWoGridContainer).editCell(self.domain.selectedGroupManagementWoTabListingRow, 'serialNum');
                    }
                    break;
                case "Tab":
                    if (self.domain.lastEditedWoTabGridCell == 'serialNum') {
                        e.handled = true;
                        self.domain.focusWoTabWoCell = true;
                    } else if (self.domain.lastEditedWoTabGridCell == 'workOrder') {
                        e.handled = true;
                        self.domain.focusWoTabWoCell = false;
                        self.domain.focusWoTabSerialCell = true;
                        focusGridCell(self.domain.sfeGroupManagementWoGridContainer, self.domain.selectedGroupManagementWoTabListingRow, 'serialNum');
                        getGridInstance(self.domain.sfeGroupManagementWoGridContainer).editCell(self.domain.selectedGroupManagementWoTabListingRow, 'serialNum');
                    }
                    break;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.domain.sfeGroupManagementWoGridContainer, self.domain.sfeGroupManagementWoGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.domain.sfeGroupManagementWoGridContainer, self.domain.sfeGroupManagementWoGridGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedGroupManagementWoTabListingRow = e.selectedRowsData[0];
                self.domain.groupManagementWoTabListingSelectedIdx = self.domain.groupManagementWoGridData.indexOf(e.selectedRowsData[0]);
                //In case of group management, the selected row will serve as both operation object and work order object
                self.validateUserSkillLevel(self.domain.selectedGroupManagementWoTabListingRow, self.domain.selectedGroupManagementWoTabListingRow);
                if (!this.domain.groupInfoSet && e.currentDeselectedRowKeys.length > 0 && !self.domain.selectedGroupManagementWoTabListingRow.isNew) {
                    self.setGroupInfo();
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes(e.rowIndex);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRowsByIndexes(e.rowIndex);
            }
        };

        return gridConfig;
    }

    goToGroupManagementWorkOrderTab(keepPrevSelection) {
        if (this.domain.showGroupManagementFooter) {
            return;
        }
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };
        this.groupNoteAttachSettings = {
            "isViewOnly":          this.domain.sfeViewOnly,
            "moduleType":          "SN",
            "canInsertAttachment": !this.domain.sfeViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };
        this.domain.customElementDtoList = [];
        this.domain.instructionDataList = [];
        this.customDataCaptureView = [];
        this.domain.sfeGroupManagementWoGridConfig = this.getGroupManagementWoGridConfig(this);
        this.domain.showGroupManagementFooter = true;
        this.domain.groupManagementWoGridData = [];
        this.domain.currentSelectedBatch = {};
        this.domain.groupInfoSet = false;
        this.domain.allowGroupManagementWoGridCellEdit = false;
        this.domain.newGroupRowCount = 0;
        this.domain.lastEditedWoTabGridCell = "";
        this.domain.customElementsAssociatedToTheGroupOp = {};
        if (!keepPrevSelection) {
            this.domain.selectedGroupManagementWoTabListingRow = {};
            this.domain.groupManagementWoTabListingSelectedIdx = 0;
        }

        this.domain.startLoginId = this.vari[0].START_LOGIN_ID + " ";
        this.domain.startDateTime = this.vari[0].START_DATE_TIME + " ";
        this.domain.stopLoginId =  this.vari[0].STOP_LOGIN_ID + " ";
        this.domain.stopDateTime = this.vari[0].STOP_DATE_TIME + " ";

        //preparing for adding additional row
        this.initializeOrResetSerializedGroupcreationValues();

        if (!this.objectIsEmpty(this.domain.currentlySelectedGroupManagementRow)) {
            let params = {
                "groupNumber":  this.domain.currentlySelectedGroupManagementRow.groupNumber,
                "businessUnit": this.domain.currentlySelectedGroupManagementRow.businessUnit
            };
            this.dataService.getSfeGroupManagemenWoListing(params).then(data => {
                if (data.data.message) {
                    let message = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.groupListing && data.data.groupListing.length > 0) {
                    this.domain.groupManagementWoGridData = data.data.groupListing;
                    this.groupNoteText = this.domain.groupManagementWoGridData[0].groupNoteText;
                    this.groupNoteAttachSettings.businessUnit = this.domain.groupManagementWoGridData[0].businessUnit;
                    this.groupNoteAttachSettings.attachmentGrp = this.domain.groupManagementWoGridData[0].groupNoteAttachGrp;
                    this.domain.opCodeForGroup = this.domain.groupManagementWoGridData[0].operationCode;

                    if (this.domain.groupManagementWoGridData[0].serialNum) {
                        this.domain.serializedGroup = true;
                    } else {
                        this.domain.serializedGroup = false;
                    }

                    if (!keepPrevSelection || this.objectIsEmpty(this.domain.selectedGroupManagementWoTabListingRow)) {
                        this.domain.groupManagementWoTabListingSelectedIdx = 0;
                        this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
                    } else {
                        this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
                    }

                    this.domain.startLoginId += this.domain.selectedGroupManagementWoTabListingRow.startLoginId ? this.domain.selectedGroupManagementWoTabListingRow.startLoginId : "";
                    this.domain.stopLoginId += this.domain.selectedGroupManagementWoTabListingRow.stopLoginId ? this.domain.selectedGroupManagementWoTabListingRow.stopLoginId : "";
                    this.domain.startDateTime +=  this.domain.selectedGroupManagementWoTabListingRow.startDateTime ? this.dateToFrmtDateDetailedCorrectHours(this.domain.selectedGroupManagementWoTabListingRow.startDateTime, true) : "";
                    this.domain.stopDateTime +=  this.domain.selectedGroupManagementWoTabListingRow.stopDateTime ? this.dateToFrmtDateDetailedCorrectHours(this.domain.selectedGroupManagementWoTabListingRow.stopDateTime, true) : "";

                    if (this.domain.serializedGroup && (this.objectIsEmpty(this.domain.selectedOperationRecordForGroupCreation)
                        || this.domain.selectedOperationRecordForGroupCreation.operationCode != this.domain.groupManagementWoGridData[0].operationCode)) {
                        this.domain.serializedGroupOpVerified = false;
                    } else {
                        this.domain.serializedGroupOpVerified = true;
                    }

                    this.verifyOpCodeAndFetchValidStepsListForGroupCreation(this.domain.groupManagementWoGridData[0].operationCode, false);
                    if (this.domain.customElementDtoList.length == 0) {
                        let requestDtoList = [];
                        let dbCallSkippeIdx = [];
                        let i = 0;
                        this.domain.groupManagementWoGridData.forEach(record => {
                            this.domain.customElementDtoList.push([]);
                            this.domain.instructionDataList.push({});
                            if ( record  && (record.manufacturingPlanRequired != "T"  || (record.planNumber
                                        && record.planRevision))) {
                                let params = {
                                    "operationCode":        record.operationCode,
                                    "partNumber":           record.partNumber,
                                    "partRevision":         record.partRevision,
                                    "workOrder":            record.workOrder,
                                    "stepOrder":            record.stepOrder,
                                    "subStepOrder":         record.stepOrderSub,
                                    "routeCode":            record.templateRouterCodeUsed,
                                    "routeNumber":          record.templateRouteNumberUsed,
                                    "businessUnit":         this.userData.businessUnit,
                                    'planNumber':           record.planNumber ? record.planNumber : null,
                                    'planRevision':         record.planRevision ? record.planRevision : null,
                                    'isFromSFEInstruction': true,
                                    "opcodeRevision":       record.opcodeRevision,
                                    "gOperationPk":         record.gOperationPk,
                                };
                                requestDtoList.push(params);
                            } else {
                                dbCallSkippeIdx.push(i);
                            }
                            i++;
                        });
                        let reqParam = {
                            "requestDTOs":  requestDtoList,
                            "businessUnit": this.userData.businessUnit
                        };
                        this.dataService.getSfeInstructionDataForGroupManagement(reqParam).then(data => {
                            if (data.data.message) {
                                this.showWarningMessageOk(data.message);
                            } else {
                                if (data.data.customElementsAssociatedToTheGroupOp) {
                                    this.domain.customElementsAssociatedToTheGroupOp = data.data.customElementsAssociatedToTheGroupOp;
                                }
                                if (data.data.responseDTOList && data.data.responseDTOList.length > 0) {
                                    let idx = 0;
                                    data.data.responseDTOList.forEach(response => {
                                        response.stepSn = this.domain.groupManagementWoGridData[idx].stepSn;
                                        if (!dbCallSkippeIdx.includes(idx)) {
                                            this.domain.instructionDataList[idx] = response;
                                            let instData = [];
                                            this.domain.groupManagementWoGridData[idx].enableCustomDataCapture = false;
                                            if (response.instructionData && response.instructionData.length > 0) {
                                                response.instructionData.forEach(inst => {
                                                    let data = {};
                                                    if (inst.customElementsData && inst.customElementsData.length > 0) {
                                                        data.elements = inst.customElementsData;
                                                    }
                                                    if (inst.customRecordDetail) {
                                                        data.customRecordDetail = inst.customRecordDetail;
                                                    }
                                                    instData.push(data);
                                                });
                                            }
                                            this.domain.customElementDtoList[idx] = instData;
                                        }
                                        idx++;
                                    });
                                    this.domain.groupInfoSet = true;
                                    this.setGroupInfo();
                                }
                            }
                        });
                    } else {
                        let dataGrid = getGridInstance(this.domain.sfeGroupManagementWoGridContainer);
                        dataGrid.selectRows(this.domain.selectedGroupManagementWoTabListingRow, false);
                    }
                    // });
                }
            });
        }
    }

    groupManagementWorkOrderTabClicked() {
        this.domain.showGroupManagementFooter = false;
        this.goToGroupManagementWorkOrderTab(this.domain.preserveGroupManageWoTabRowSelection);
        this.domain.preserveGroupManageWoTabRowSelection = false;
        this.inGroupManagementWoTab = true;
    }

    setGroupInfo() {
        this.customCalcNeedToBeSaved = false;
        this.customDataCaptureInstView = [];
        this.domain.currentSelectedBatch = {};
        this.recordIsViewOnly = this.isSfeViewOnlyConsideringGroupManagement(this.domain.selectedGroupManagementWoTabListingRow);
        this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
        //Load custom data capture elements
        let instructionData = this.domain.instructionDataList[this.domain.groupManagementWoTabListingSelectedIdx];
        if (instructionData && instructionData.instructionData && instructionData.instructionData.length > 1) {
            this.domain.showSpecInstIdx = -1;
        } else {
            this.domain.showSpecInstIdx = 0;
        }
        this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
        this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
    }

    goToGroupListingTab() {
        //Syncing group listing tab to work order tab
        if (this.domain.groupManagementWoGridData) {
            this.domain.groupManagementWoGridData.forEach(woTabRow => {
                let correspondingGroupListingRow = this.domain.groupListingGridData.find(row => row.workOrder == woTabRow.workOrder
                    && row.operationCode == woTabRow.operationCode && row.stepOrder == woTabRow.stepOrder && row.stepOrderSub == woTabRow.stepOrderSub
                    && row.groupNumber == woTabRow.groupNumber);
                if (correspondingGroupListingRow) {
                    correspondingGroupListingRow.operationStatus = woTabRow.operationStatus;
                    correspondingGroupListingRow.groupQuantity = woTabRow.groupQuantity;
                }
            });
        }
        this.domain.showGroupManagementFooter = false;
        this.inGroupManagementWoTab = false;
        // this.populateGroupListing(this.domain.selectedGroupOperationListRows);
    }

    setWorkingQuantity() {
        this.messageDialogBoxService.show(this.getVariMessage('WOULD_YOU_LIKE_TO_CREATE_A_WO_QTY_FOR_ALL_OPERATIONS_WITH_UNASSIGNED_OPEN_QTY'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.batchesWithChangedWorkingQty = [];
                let requestDtos = [];
                this.prepareSetWorkingQuantityParams(requestDtos, 0).then(() => {
                    let setWorkingQuantityParam = {
                        "batchCreateInfoList": requestDtos,
                        "businessUnit":        this.userData.businessUnit,
                        "groupNumber":         this.domain.selectedGroupManagementWoTabListingRow.groupNumber
                    };
                    this.dataService.groupManagementSetWorkingQuantity(setWorkingQuantityParam).then(data => {
                        if (data.data.message) {
                            let msg = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                            this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.recordIsViewOnly = this.isSfeViewOnlyConsideringGroupManagement(this.domain.selectedGroupManagementWoTabListingRow);
                            if (data.data.sfeWorkOrderGroupList && data.data.sfeWorkOrderGroupList.length > 0) {
                                let workOrderGroups = data.data.sfeWorkOrderGroupList;
                                if (this.domain.showGroupOperationList) {
                                    workOrderGroups.forEach(workOrderGroup => {
                                        let groupManagementInfo = this.domain.groupManagementWoGridData.find(record => record.minStepSn == workOrderGroup.snsn);
                                        if (groupManagementInfo) {
                                            let affectedRow = this.domain.infoWORoute.gridData.find(record => record.workOrder == groupManagementInfo.workOrder && record.operationCode == groupManagementInfo.operationCode && record.stepOrder == groupManagementInfo.stepOrder && record.stepOrderSub == groupManagementInfo.stepOrderSub);
                                            if (affectedRow) {
                                                affectedRow.availableQuantity -= workOrderGroup.groupQuantity;
                                                affectedRow.associatedToGroup = true;
                                            }
                                        }
                                    });
                                }
                            }
                            let startOperationPromises = [];
                            if (data.data.sfeBatchRecordsList && data.data.sfeBatchRecordsList.length > 0) {
                                let batchRecordDtos = data.data.sfeBatchRecordsList;
                                for (let i = 0; i < batchRecordDtos.length; i++) {
                                    let batchDto = batchRecordDtos[i];
                                    let batch = batchRecordDtos[i].batchReocord;
                                    let groupMangementWoGridRow = this.domain.groupManagementWoGridData.find(record => record.minStepSn == batch.snsn
                                        && record.businessUnit == batch.businessUnit);
                                    groupMangementWoGridRow.sfeBatchRecordsPk = batch.sfeBatchRecordsPk;
                                    groupMangementWoGridRow.batchNumber = batch.batchNumber;
                                    groupMangementWoGridRow.batchRevision = batch.revision;
                                    groupMangementWoGridRow.quantity = batch.quantity;
                                    groupMangementWoGridRow.status = batch.status;
                                    groupMangementWoGridRow.availableQtyForStep = 0;
                                    groupMangementWoGridRow.serialNumbersAssociatedToBatch = batchDto.serialNumbersAssociatedToBatch;
                                    startOperationPromises.push(this.startOperationIfNotStarted(groupMangementWoGridRow));
                                    if (i == (batchRecordDtos.length - 1)) {
                                        this.setGroupManagementListingRows(groupMangementWoGridRow);
                                        this.domain.showGroupManagementFooter = false;
                                        Promise.all(startOperationPromises).then(() => {
                                            this.goToGroupManagementWorkOrderTab(true);
                                        });
                                    }
                                }
                            }
                        }
                    });
                });
            }
        });
    }

    prepareSetWorkingQuantityParams(requestDtos, groupManagementGridIdx) {
        let deferred = this.$q.defer();
        if (groupManagementGridIdx >= this.domain.groupManagementWoGridData.length) {
            deferred.resolve(requestDtos);
        } else {
            let row = this.domain.groupManagementWoGridData[groupManagementGridIdx];
            if (!row.batchNumber && row.availableQtyForStep > 0) {
                let param = {
                    "minStepSn":         row.minStepSn,
                    "remainingQuantity": row.availableQtyForStep
                };
                let highestBatchNumber = row.lastCreatedBatchNumber ? parseInt(row.lastCreatedBatchNumber) + 1 : 1;
                if (highestBatchNumber >= 100) {
                    param.newBatchNumber = highestBatchNumber.toString();
                } else if (highestBatchNumber >= 10) {
                    param.newBatchNumber = "0" + highestBatchNumber;
                } else {
                    param.newBatchNumber = "00" + highestBatchNumber;
                }
                let serialAssignPkList = [];
                this.getWorkOrderSerialNumbers(row, true).then(() => {
                    if (this.domain.workOrderSerializable) {
                        if (this.domain.notCompletedSerials && this.domain.notCompletedSerials.length > 0) {
                            let consumedSerialPks = row.consumedSerialPks;
                            let serialAssignRecords = this.domain.workOrderSerialNumbers.filter(serialRecord => this.domain.notCompletedSerials.includes(serialRecord.serialnum));
                            if (consumedSerialPks && consumedSerialPks.length > 0) {
                                let availableSerials = serialAssignRecords.filter(serial => !consumedSerialPks.includes(serial.gserialAssignPk));
                                serialAssignPkList = availableSerials.map(serial => serial.gserialAssignPk);
                            } else {
                                serialAssignPkList = serialAssignRecords.map(serial => serial.gserialAssignPk);
                            }
                            param.serialAssignPkList = serialAssignPkList;
                        }
                    }
                    //Time lapse check
                    let elements = this.getAllElementsInAStepForGroupManagement(this.domain.customElementDtoList[groupManagementGridIdx]);
                    let timeLapseElem = elements.find(elem => elem.elementType === 'timeLapseEvent' );
                    if (timeLapseElem) {
                        this.domain.timeLapsePromptCheckDeferred = null;
                        this.addTimeLapseRelationForSetQuantity(row, timeLapseElem).then(paramPart => {
                            if (paramPart) {
                                param.operationTimeLapseDataPk = paramPart.operationTimeLapseDataPk;
                                param.opCollectionBatchNumber = paramPart.opCollectionBatchNumber;
                            }
                            requestDtos.push(param);
                            return this.prepareSetWorkingQuantityParams(requestDtos, groupManagementGridIdx + 1).then((data) => {
                                deferred.resolve(requestDtos);
                            });
                        });
                    } else {
                        requestDtos.push(param);
                        return this.prepareSetWorkingQuantityParams(requestDtos, groupManagementGridIdx + 1).then((data) => {
                            deferred.resolve(requestDtos);
                        });
                    }
                });
            } else {
                return this.prepareSetWorkingQuantityParams(requestDtos, groupManagementGridIdx + 1).then((data) => {
                    deferred.resolve(requestDtos);
                });
            }
        }
        return deferred.promise;
    }

    startOrStopGroup(param) {
        let requestDtos = [];
        let batchPks = [];
        let groupsToUpdate = [];
        this.performStartStopGroup(param, requestDtos, groupsToUpdate, batchPks, 0).then(() => {
            let startBatchParams = {
                "requestDtos":    requestDtos,
                "businessUnit":   this.userData.businessUnit,
                "groupsToUpdate": groupsToUpdate
            };
            this.dataService.saveCustomElementsInBatches(startBatchParams).then(data => {
                if (data.data.message) {
                    let msg = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.success) {
                    this.isCustomElementEdited = false;
                    if (data.data.updatedGroups && data.data.updatedGroups.length > 0) {
                        data.data.updatedGroups.forEach(group => {
                            let correspondingRow = this.domain.groupManagementWoGridData.find(row => row.sfeWorkOrderGroupsPk == group.sfeWorkOrderGroupsPk);
                            correspondingRow.revision = group.revision;
                            correspondingRow.groupQuantity = group.groupQuantity;
                            correspondingRow.startLoginId = group.startLoginId;
                            correspondingRow.startDateTime = group.startDateTime;
                            correspondingRow.stopLoginId = group.stopLoginId;
                            correspondingRow.stopDateTime = group.stopDateTime;
                        });
                        if (param == 'start') {
                            this.domain.startDateTime = this.vari[0].START_DATE_TIME + " " + data.data.updatedGroups[0].startDateTime;
                            this.domain.startLoginId = this.vari[0].START_LOGIN_ID + " " + data.data.updatedGroups[0].startLoginId;
                        } else {
                            this.domain.stopDateTime = this.vari[0].STOP_DATE_TIME + " " + data.data.updatedGroups[0].stopDateTime;
                            this.domain.stopLoginId = this.vari[0].STOP_LOGIN_ID + " " + data.data.updatedGroups[0].stopLoginId;
                        }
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
                                if (groupMangementWoGridRow) {
                                    groupMangementWoGridRow.batchRevision = batch.revision;
                                }
                            });
                        }
                    });
                    this.setGroupManagementListingRows(this.domain.selectedGroupManagementWoTabListingRow);
                    this.domain.showGroupManagementFooter = false;
                    this.goToGroupManagementWorkOrderTab(true);
                    // this.setGroupInfo();
                }
            });
        });
    }

    performStartStopGroup(param, requestDtos, groupsToUpdate, batchPks, index) {
        let deferred = this.$q.defer();
        let elements = this.getAllElementsInAStepForGroupManagement(this.domain.customElementDtoList[index]);
        let timeControlledElements = elements.filter(elem => {
            return elem.elementType == "timeControlled";
        });
        if (timeControlledElements && timeControlledElements.length > 0) {
            batchPks.push(this.domain.groupManagementWoGridData[index].sfeBatchRecordsPk);
            let elements = [];
            for (let j = 0; j < timeControlledElements.length; j++) {
                timeControlledElements[j].dataSourceName = 'customElementData';
                timeControlledElements[j].bindValue = timeControlledElements[j].elementId;
                timeControlledElements[j].bindValue2 = timeControlledElements[j].elementId + 'ev2';
                timeControlledElements[j].bindValue3 = timeControlledElements[j].elementId + 'ev3';
                elements.push(timeControlledElements[j]);
            }
            this.startOrStopGroupAndPrepareSaveParam(param, elements, index).then(data => {
                if (!this.objectIsEmpty(data)) {
                    requestDtos.push(data);
                    let groupRecord = this.prepareGroupRecordParam(this.domain.groupManagementWoGridData[index]);
                    groupsToUpdate.push(groupRecord);
                }
                index += 1;
                if (index == this.domain.customElementDtoList.length) {
                    deferred.resolve();
                } else {
                    return this.performStartStopGroup(param, requestDtos, groupsToUpdate, batchPks, index).then(() => {
                        deferred.resolve();
                    });
                }
            });
        } else {
            let groupManagementWoGridRow = this.domain.groupManagementWoGridData[index];
            index += 1;
            if (index == this.domain.groupManagementWoGridData.length) {
                this.startOrStopGroupOperationWithoutCustomElem(groupManagementWoGridRow, param, groupsToUpdate).then(() => {
                    deferred.resolve();
                });
            } else {
                this.startOrStopGroupOperationWithoutCustomElem(groupManagementWoGridRow, param, groupsToUpdate).then(() => {
                    return this.performStartStopGroup(param, requestDtos, groupsToUpdate, batchPks, index).then(() => {
                        deferred.resolve();
                    });
                });
            }
        }
        return deferred.promise;
    }

    startOrStopGroupAndPrepareSaveParam(param, elements, groupManagementWoGridIdx) {
        let deferred = this.$q.defer();
        this.customElemetsData = {};
        let groupManagementWoGridRow = this.domain.groupManagementWoGridData[groupManagementWoGridIdx];
        let ids = [];
        for (let i = 0; i < elements.length;  i++) {
            ids.push(elements[i].elementId);
        }

        if (this.domain.customElementDtoList && this.domain.customElementDtoList.length > groupManagementWoGridIdx) {
            this.setSpecificInstructions(this.domain.instructionDataList[groupManagementWoGridIdx], this.domain.groupManagementWoGridData[groupManagementWoGridIdx], true);
        }

        let getSaveElemsParam = {
            "elementId":    ids,
            "moduleSn":     groupManagementWoGridRow.minStepSn,
            "businessUnit": this.userData.businessUnit,
            "screenName":   "specificInstructions"
        };
        this.shopFloorExecutionService.getSavedCustomElementDataForSn(getSaveElemsParam).then(data => {
            if (data.message) {
                let msg = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.resolve({});
            } else {
                elements = this.customDataCaptureInstView.filter(elem => ids.includes(elem.elementId));
                for (let i = 0; i < elements.length; i++) {
                    let element = elements[i];
                    this.customElementData = {};
                    let dataSource = this.getMultiPartObjectFromThis(element.dataSourceName);
                    if (dataSource) {
                        element.dataSource = dataSource;
                        if (element.defaultValue) {
                            element.dataSource[element.bindValue] = element.defaultValue;
                        }
                    }
                    if (data.customElementsData && data.customElementsData.length > 0) {
                        let batchSpecData = data.customElementsData.find(dataFromDb => dataFromDb.batchNumber == groupManagementWoGridRow.batchNumber && dataFromDb.elementId == element.elementId);
                        if (batchSpecData) {
                            let batchRecord = {
                                "batchNumber": groupManagementWoGridRow.batchNumber
                            };
                            let dataFromDb = [];
                            dataFromDb.push(batchSpecData);
                            this.updateInstView(dataFromDb, null, batchRecord, groupManagementWoGridRow);
                        }
                    }
                    if (param == 'start') {
                        this.startStampClickEvent(element, groupManagementWoGridRow);
                    } else {
                        this.stopStampClickEvent(element);
                    }
                }
                let self = this;
                self.dataService.getCurrentDBTime().then(result => {
                    if (param == 'start') {
                        groupManagementWoGridRow.startDateTime = result.data.currentDate;
                        groupManagementWoGridRow.startLoginId = self.userData.loginId;
                    } else {
                        groupManagementWoGridRow.stopDateTime = result.data.currentDate;
                        groupManagementWoGridRow.stopLoginId = self.userData.loginId;
                    }
                    self.saveInitCustomElementsData(groupManagementWoGridRow, ids);
                    deferred.resolve(self.prepareCustomElemetSaveParam(self.dataToSave, groupManagementWoGridRow, false));
                });
            }
        });
        return deferred.promise;
    }

    startOrStopGroupOperationWithoutCustomElem(groupManagementWoGridRow, param, groupsToUpdate) {
        let deferred = this.$q.defer();
        this.startOperationIfNotStarted(groupManagementWoGridRow).then(() => {
            this.dataService.getCurrentDBTime().then(result => {
                if (param == 'start') {
                    groupManagementWoGridRow.startDateTime = result.data.currentDate;
                    groupManagementWoGridRow.startLoginId = this.userData.loginId;
                } else {
                    groupManagementWoGridRow.stopDateTime = result.data.currentDate;
                    groupManagementWoGridRow.stopLoginId = this.userData.loginId;
                }
                groupsToUpdate.push(this.prepareGroupRecordParam(groupManagementWoGridRow));
                deferred.resolve();
            });
        });
        return deferred.promise;
    }

    disableStopAndCompleteGroup() {
        let startLoginId = lodash.get(this, "domain.selectedGroupManagementWoTabListingRow.startLoginId", null);
        let openGroups = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.groupStatus == "O") : null;
        let zeroOrWaitingOperations = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.operationStatus == "W" || record.groupQuantity == 0) : null;
        return (zeroOrWaitingOperations && zeroOrWaitingOperations.length > 0)
        || !openGroups || openGroups.length == 0 || this.domain.allowGroupManagementWoGridCellEdit || this.isNullOrEmptyString(startLoginId)
        || (this.isCustomElementEdited || this.domain.isBatchRecordEdited);
    }

    disableStartGroup() {
        let startLoginId = lodash.get(this, "domain.selectedGroupManagementWoTabListingRow.startLoginId", null);
        let openGroups = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.groupStatus == "O") : null;
        let zeroQtyGroups = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.groupQuantity == 0) : null;
        return (zeroQtyGroups && zeroQtyGroups.length > 0) || !openGroups || openGroups.length == 0 || this.domain.allowGroupManagementWoGridCellEdit || !this.isNullOrEmptyString(startLoginId);
    }

    disableSetWorkingQuantity() {
        let zeroQtyGroups = this.domain.groupManagementWoGridData ? this.domain.groupManagementWoGridData.filter(record => record.groupQuantity == 0) : null;
        return !zeroQtyGroups || zeroQtyGroups.length == 0;
    }

    disableDeleteGroupWoRow() {
        return !(this.domain.groupManagementWoGridData && this.domain.groupManagementWoGridData.length > 0) || !this.domain.selectedGroupManagementWoTabListingRow || (this.domain.selectedGroupManagementWoTabListingRow.groupStatus == 'C');
    }

    disableNewGroupWoRow() {
        let disableNew = true;
        if (this.domain.groupManagementWoGridData && this.domain.groupManagementWoGridData.length > 0) {
            let completedGroup = this.domain.groupManagementWoGridData.filter(woGridRow => woGridRow.groupStatus != 'C');
            if (completedGroup && completedGroup.length > 0) {
                disableNew = false;
            }
        }
        return !this.domain.serializedGroup || disableNew || this.disableStartGroup();
    }

    disableGroupNavFirst(param) {
        if (param == 'groupListing') {
            return this.domain.currentlySelectedGroupManagementRowIndex != null ? this.domain.currentlySelectedGroupManagementRowIndex <= 0 : true;
        } else if (param == 'groupManagementWo') {
            return this.domain.groupManagementWoTabListingSelectedIdx != null ? this.domain.groupManagementWoTabListingSelectedIdx <= 0 : true;
        }
    }
    disableGroupNavLast(param) {
        if (param == 'groupListing') {
            return  this.domain.groupListingGridData ? this.domain.currentlySelectedGroupManagementRowIndex >= this.domain.groupListingGridData.length - 1 : true;
        } else if (param == 'groupManagementWo') {
            return this.domain.groupManagementWoGridData ? this.domain.groupManagementWoTabListingSelectedIdx >= this.domain.groupManagementWoGridData.length - 1 : true;
        }
    }

    navThroughGroupListFirst(param) {
        if (param == 'groupListing') {
            this.domain.currentlySelectedGroupManagementRowIndex = 0;
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[this.domain.currentlySelectedGroupManagementRowIndex];
            let dataGrid = getGridInstance(this.domain.sfeGroupListingGridContainer);
            dataGrid.selectRows(this.domain.currentlySelectedGroupManagementRow, false);
        } else if (param == "groupManagementWo") {
            this.domain.groupManagementWoTabListingSelectedIdx = 0;
            this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
            let dataGrid = getGridInstance(this.domain.sfeGroupManagementWoGridContainer);
            dataGrid.selectRows(this.domain.selectedGroupManagementWoTabListingRow, false);
            this.domain.groupInfoSet = true;
            this.setGroupInfo();
        }
    }

    navThroughGroupListPrev(param) {
        if (param == 'groupListing') {
            this.domain.currentlySelectedGroupManagementRowIndex -= 1;
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[this.domain.currentlySelectedGroupManagementRowIndex];
            let dataGrid = getGridInstance(this.domain.sfeGroupListingGridContainer);
            dataGrid.selectRows(this.domain.currentlySelectedGroupManagementRow, false);
        } else if (param == "groupManagementWo") {
            this.domain.groupManagementWoTabListingSelectedIdx -= 1;
            this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
            let dataGrid = getGridInstance(this.domain.sfeGroupManagementWoGridContainer);
            dataGrid.selectRows(this.domain.selectedGroupManagementWoTabListingRow, false);
            this.domain.groupInfoSet = true;
            this.setGroupInfo();
        }
    }

    navThroughGroupListNext(param) {
        if (param == 'groupListing') {
            this.domain.currentlySelectedGroupManagementRowIndex += 1;
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[this.domain.currentlySelectedGroupManagementRowIndex];
            let dataGrid = getGridInstance(this.domain.sfeGroupListingGridContainer);
            dataGrid.selectRows(this.domain.currentlySelectedGroupManagementRow, false);
        } else if (param == "groupManagementWo") {
            this.domain.groupManagementWoTabListingSelectedIdx += 1;
            this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
            let dataGrid = getGridInstance(this.domain.sfeGroupManagementWoGridContainer);
            dataGrid.selectRows(this.domain.selectedGroupManagementWoTabListingRow, false);
            this.domain.groupInfoSet = true;
            this.setGroupInfo();
        }
    }

    navThroughGroupListLast(param) {
        if (param == 'groupListing') {
            this.domain.currentlySelectedGroupManagementRowIndex = this.domain.groupListingGridData.length - 1;
            this.domain.currentlySelectedGroupManagementRow = this.domain.groupListingGridData[this.domain.currentlySelectedGroupManagementRowIndex];
            let dataGrid = getGridInstance(this.domain.sfeGroupListingGridContainer);
            dataGrid.selectRows(this.domain.currentlySelectedGroupManagementRow, false);
        } else if (param == "groupManagementWo") {
            this.domain.groupManagementWoTabListingSelectedIdx = this.domain.groupManagementWoGridData.length - 1;
            this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
            let dataGrid = getGridInstance(this.domain.sfeGroupManagementWoGridContainer);
            dataGrid.selectRows(this.domain.selectedGroupManagementWoTabListingRow, false);
            this.domain.groupInfoSet = true;
            this.setGroupInfo();
        }
    }

    deleteGroupManagementWoRow() {
        if (this.domain.selectedGroupManagementWoTabListingRow.isNew) {
            let index = this.domain.groupManagementWoGridData.indexOf(this.domain.selectedGroupManagementWoTabListingRow);
            if (index) {
                this.domain.groupManagementWoGridData.splice(index, 1);
                this.domain.newGroupRowCount -= 1;
                if (this.domain.newGroupRowCount == 0) {
                    this.domain.allowGroupManagementWoGridCellEdit = false;
                }
            }
            return;
        }
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "groupNumber":  this.domain.selectedGroupManagementWoTabListingRow.groupNumber,
                    "snsn":         this.domain.selectedGroupManagementWoTabListingRow.minStepSn,
                    "businessUnit": this.domain.selectedGroupManagementWoTabListingRow.businessUnit,
                    "serialNum":    this.domain.selectedGroupManagementWoTabListingRow.serialNum
                };
                this.dataService.deleteSfeWorkOrderGroupRow(params).then(data => {
                    if (data.data.messsage) {
                        let msg = this.vari[0][data.data.messsage] ? this.vari[0][data.data.messsage] : data.data.messsage;
                        this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let removedRowIndex = this.domain.groupListingGridData.findIndex(record => record.groupNumber == this.domain.selectedGroupManagementWoTabListingRow.groupNumber
                            && record.workOrder == this.domain.selectedGroupManagementWoTabListingRow.workOrder
                            && record.operationCode == this.domain.selectedGroupManagementWoTabListingRow.operationCode);
                        if (removedRowIndex != -1) {
                            this.domain.groupListingGridData.splice(removedRowIndex, 1);
                        }
                        this.setGroupManagementListingRows(this.domain.selectedGroupManagementWoTabListingRow);
                        this.domain.showGroupManagementFooter = false;
                        this.goToGroupManagementWorkOrderTab();
                    }
                });
            }
        });
    }

    makeParamForSfeWorkOrderGroupCreation(groupCreateOption) {
        let groupCreateDtoList = [];
        if (groupCreateOption == 'serializedCreationPrompt') {
            this.domain.serializedGroup = true;
            if (this.domain.sfeSerialListingForGroupCreationGridData && this.domain.sfeSerialListingForGroupCreationGridData.length > 0) {
                if (this.validateSerializedGroupCreateRowEntries(this.domain.sfeSerialListingForGroupCreationGridData)) {
                    this.domain.sfeSerialListingForGroupCreationGridData.forEach(serialzedGroupCreateRow => {
                        let groupCreateDto = {
                            "minStepSn":       serialzedGroupCreateRow.minStepSn,
                            "groupQuantity":   1,
                            "serialNumber":    serialzedGroupCreateRow.serialNumber,
                            "gSerialAssignPk": this.domain.serialNumToSerialPkForGroupCreation[serialzedGroupCreateRow.serialNumber]
                        };
                        groupCreateDtoList.push(groupCreateDto);
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALID_WORK_ORDER_SERIAL_NUMBER_COMBINATION_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        } else if (groupCreateOption == 'regularSelectedRecord') {
            angular.element('#createGroupModal').modal('hide');
            if (this.validateGroupOperationRows(this.domain.selectedGroupOperationListRows)) {
                this.domain.serializedGroup = false;
                let selectedSteps = this.domain.selectedGroupOperationListRows;
                if (selectedSteps != null && selectedSteps.length > 0) {
                    selectedSteps.forEach(step => {
                        let groupCreateDto = {
                            "minStepSn":     step.minStepSn,
                            "groupQuantity": 0
                        };
                        groupCreateDtoList.push(groupCreateDto);
                    });
                }
            }
        } else if (groupCreateOption == 'addNewRowUnderGroup') {
            this.domain.serializedGroup = true;
            let newRowsToBeAdded = this.domain.groupManagementWoGridData.filter(groupRow => groupRow.isNew);
            if (newRowsToBeAdded != null && newRowsToBeAdded.length > 0) {
                if (this.validateSerializedGroupCreateRowEntries(newRowsToBeAdded)) {
                    newRowsToBeAdded.forEach(row => {
                        let groupCreateDto = {
                            "minStepSn":       row.minStepSn,
                            "groupQuantity":   1,
                            "serialNumber":    row.serialNum,
                            "gSerialAssignPk": this.domain.serialNumToSerialPkForGroupCreation[row.serialNum]
                        };
                        groupCreateDtoList.push(groupCreateDto);
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALID_WORK_ORDER_SERIAL_NUMBER_COMBINATION_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.domain.allowGroupManagementWoGridCellEdit = false;
            }
        }

        if (groupCreateDtoList.length > 0) {
            let createGroupParams = {
                "groupCreateInfoList": groupCreateDtoList,
                "businessUnit":        this.userData.businessUnit,
                "groupNumber":         groupCreateOption == 'addNewRowUnderGroup' ? this.domain.groupManagementWoGridData[0].groupNumber : null
            };
            this.createSfeWorkOrderGroups(createGroupParams, groupCreateOption);
        }
    }

    validateGroupOperationRows(selectedRows) {
        if (lodash.size(selectedRows) > 0) {
            let canCreateGroup = true;
            let referenceRow = selectedRows[0];
            let preventionMessageForGroupCreation = null;
            let iter = 0;
            for (; iter < selectedRows.length; iter++) {
                let groupCandidate = selectedRows[iter];
                preventionMessageForGroupCreation = this.validateGroupCreationBySelectedRecordsForAsingleRow(groupCandidate, referenceRow);
                if (!this.isNullOrEmpty(preventionMessageForGroupCreation)) {
                    canCreateGroup = false;
                    break;
                }
            }
            if (!canCreateGroup) {
                this.messageDialogBoxService.show(preventionMessageForGroupCreation, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            return canCreateGroup;
        } else {
            return false;
        }
    }

    validateGroupCreationBySelectedRecordsForAsingleRow(rowData, referenceRow) {
        let validationFailMessage = null;
        if (rowData.operationStatus != 'W') {
            validationFailMessage =  this.getVariMessage("YOU_HAVE_SELECTED_A_RECORD_WHERE_THE_OPERATION_STATUS_IS_ALREADY_STARTED");
            return validationFailMessage;
        }

        if (rowData.availableQuantity <= 0) {
            validationFailMessage =  this.getVariMessage("YOU_HAVE_SELECTED_A_RECORD_WHERE_THERE_IS_NO_OPEN_AVAILABLE_QUANTITY");
            return validationFailMessage;
        }

        if (rowData.operationCode != referenceRow.operationCode || rowData.opcodeRevision != referenceRow.opcodeRevision) {
            validationFailMessage =  this.getVariMessage("MORE_THAN_ONE_OPERATION_CODE_IN_GROUP");
            return validationFailMessage;
        }

        return validationFailMessage;
    }

    createSfeWorkOrderGroups(params, groupCreateOption) {
        return this.dataService.createSfeWorkOrderGroups(params).then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.sfeWorkOrderGroupList && data.data.sfeWorkOrderGroupList.length > 0) {
                    if (groupCreateOption == 'addNewRowUnderGroup') {
                        this.domain.allowGroupManagementWoGridCellEdit = false;
                        this.setUpAfterGroupCreated(data.data.sfeWorkOrderGroupList, groupCreateOption);
                    } else {
                        if (this.domain.serializedGroup) {
                            angular.element('#createGroupBySelectSerialModal').modal('hide');
                        }
                        this.createdGroupNumber = data.data.sfeWorkOrderGroupList[0].groupNumber;
                        let preventionMsg = this.getVariMessage("GROUP_HAS_BEEN_CREATE_FOR_SELECTED_WORKORDER_STEPS");
                        preventionMsg = preventionMsg.replace('%1%', this.createdGroupNumber);
                        this.messageDialogBoxService.show(preventionMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                            this.readOnlyShopDataOperationNotes = true;
                            angular.element('#sfeGroupManagement').modal('show');
                            this.setUpAfterGroupCreated(data.data.sfeWorkOrderGroupList, groupCreateOption);
                        });
                    }
                }
            }
        });
    }

    setUpAfterGroupCreated(groupList, groupCreateOption) {
        this.domain.currentGroupManagementModalState = groupCreateOption != 'regularSelectedRecord' ? "modal" : "fullScreen";
        this.toggleBetweenFullScreenAndModal();
        this.updateGroupListingTabData(groupList).then(() => {
            let self = this;
            if (groupCreateOption == 'addNewRowUnderGroup') {
                self.domain.showGroupManagementFooter = false;
                this.goToGroupManagementWorkOrderTab();
            } else {
                this.timeout(function() {
                    self.domain.showGroupManagementFooter = false;
                    angular.element('#bmWoTab').trigger('click');
                    angular.element('#groupManagementWorkOrderTab').addClass('active');
                });
            }
        });
    }

    updateGroupListingTabData(workOrderGroupList) {
        let deferred = this.$q.defer();
        let params = {
            "groupNumber":  workOrderGroupList[0].groupNumber,
            "businessUnit": workOrderGroupList[0].businessUnit,
        };
        this.dataService.getSfeGroupManagemenWoListing(params).then(data => {
            if (data.data.message) {
                let message = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject();
            } else if (data.data.groupListing && data.data.groupListing.length > 0) {
                this.domain.completeGroupListingData = this.domain.completeGroupListingData ? this.domain.completeGroupListingData.concat(data.data.groupListing)
                    : data.data.groupListing;
                this.domain.newlyCreatedGroup = data.data.groupListing[0];
                let selectedGroupsToShow = [];
                if (this.domain.selectedGroupOperationListRows) {
                    selectedGroupsToShow = angular.copy(this.domain.selectedGroupOperationListRows);
                }
                if (this.domain.serializedGroup && this.domain.sfeSerialListingForGroupCreationGridData
                    && this.domain.sfeSerialListingForGroupCreationGridData.length > 0) {
                    selectedGroupsToShow = selectedGroupsToShow.concat(this.domain.sfeSerialListingForGroupCreationGridData);
                }
                if (selectedGroupsToShow.length > 1) {
                    this.populateGroupListing(selectedGroupsToShow, true);
                } else {
                    this.populateGroupListing(this.domain.completeGroupListingData, true, false, true);
                }
                deferred.resolve();
            }
        });
        return deferred.promise;
    }

    formCompletionFailMsg(message, rec, skipWorderSpecificInfo) {
        let msg = this.getVariMessage("COMPLETE_GROUP_FAILURE_MESSAGE");
        if (skipWorderSpecificInfo) {
            return message;
        } else {
            msg = msg.replace("%1%", rec.workOrder);
            msg = msg.replace("%2%", rec.stepOrder);
            msg = msg.replace("%3%", rec.stepOrderSub);
        }
        msg = msg.replace("%4%", message);
        return msg;
    }

    confirmCompleteGroup() {
        this.messageDialogBoxService.show(this.getVariMessage("WOULD_YOU_LIKE_TO_PERFORM_COMPLETION_VALIDATAION_ON_ALL_OPERATION_STEPS"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.completeGroup();
            }
        });
    }

    completeGroup() {
        let saveDataGetReqDtos = [];
        let completeGroupStartTime = new Date();
        $log.info("Complete group stats at " + completeGroupStartTime);
        for (let i = 0; i < this.domain.groupManagementWoGridData.length; i++) {
            let groupManagementWoGridRow = this.domain.groupManagementWoGridData[i];
            if (groupManagementWoGridRow.groupStatus == 'O') {
                let elemsInStep = this.getAllElementsInAStepForGroupManagement(this.domain.customElementDtoList[i]);
                let elemIds = elemsInStep.map(elem => elem.elementId);
                let reqDto = {
                    "elementId":    elemIds,
                    "moduleSn":     groupManagementWoGridRow.minStepSn,
                    "businessUnit": groupManagementWoGridRow.businessUnit,
                    "rStatus":      "A"
                };
                saveDataGetReqDtos.push(reqDto);
            }
        }
        let params = {
            "requestDtos":  saveDataGetReqDtos,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getSavedElementDataForMultipleSn(params).then(data => {
            if (data.data.message) {
                this.showWarningMessageOk(data.message);
            } else {
                if (data.data.stepsCustomElementsData && data.data.stepsCustomElementsData.length > 0) {
                    this.domain.saveElementDataForGroupManagment = data.data.stepsCustomElementsData;
                } else {
                    this.domain.saveElementDataForGroupManagment = null;
                }
                this.domain.groupManagementCompleteBatchDeferred = null;
                this.domain.groupManagementCompletionStatusAndMsg = [];
                this.domain.groupManagementWoGridData.forEach(row => {
                    let statusObj = {
                        "stepSn": row.minStepSn,
                        "status": row.groupStatus == "O" && row.operationStatus != "C" ? this.enums.GROUP_MANAGEMENT_VALIDATION_NOT_STARTED
                            : this.enums.GROUP_MANGEMENT_VALIDATION_COMPLETED,
                        "warningMsg":           "",
                        "failureMsg":           "",
                        "sfeWorkOrderGroupsPk": row.sfeWorkOrderGroupsPk
                    };
                    this.domain.groupManagementCompletionStatusAndMsg.push(statusObj);
                });
                this.domain.preventCompletionInGroup = false;
                this.performCompleteGroups().then(groupManagementCompletionResolveObj => {
                    let completeGroupEndTime = new Date();
                    $log.info("Complete group ends at " + completeGroupEndTime);
                    let timeTakenForCompleteGroup = (completeGroupEndTime - completeGroupStartTime) / 1000;
                    $log.info("Complete group takes: " + Math.abs(timeTakenForCompleteGroup));
                    this.fromGroupManagement = false;
                    this.completeGroupRow = null;
                    let failedMsg = "";
                    this.domain.groupManagementCompletionStatusAndMsg.forEach(obj => {
                        if (this.doesValidationFailForGroupCompletion(obj.status)) {
                            let rec = this.domain.groupManagementWoGridData.find(record => record.sfeWorkOrderGroupsPk == obj.sfeWorkOrderGroupsPk);
                            if (this.domain.preventCompletionInGroup && !this.isNullOrEmpty(obj.failureMsg)) {
                                failedMsg += this.formCompletionFailMsg(obj.failureMsg, rec, groupManagementCompletionResolveObj.skipWorkOrderSpecificInfoFromFailMsg);
                            } else if (!this.domain.preventCompletionInGroup && !this.isNullOrEmpty(obj.warningMsg)) {
                                failedMsg += this.formCompletionFailMsg(obj.warningMsg, rec, groupManagementCompletionResolveObj.skipWorkOrderSpecificInfoFromFailMsg);
                            }
                        }
                    });
                    if (failedMsg != "") {
                        if (this.domain.preventCompletionInGroup) {
                            this.messageDialogBoxService.show(failedMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.actionAfterGroupCompletionProcessDone();
                        } else {
                            this.messageDialogBoxService.show(failedMsg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.completeGroup();
                                } else {
                                    this.actionAfterGroupCompletionProcessDone();
                                }
                            });
                        }
                    } else {
                        this.actionAfterGroupCompletionProcessDone();
                    }
                });
            }
        });
    }

    doesValidationFailForGroupCompletion(status) {
        return status == this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED || status == this.enums.GROUP_MANAGEMENT_DATA_SEGMENT_VALIDATION_FAILED;
    }

    actionAfterGroupCompletionProcessDone() {
        this.domain.preventCompletionInGroup = false;
        this.setGroupManagementListingRows(this.domain.selectedGroupManagementWoTabListingRow);
        this.domain.showGroupManagementFooter = false;
        this.goToGroupManagementWorkOrderTab(true);
    }

    performCompleteGroups() {
        this.domain.groupManagementCompleteBatchDeferred = this.$q.defer();
        for (let i = 0; i < this.domain.groupManagementWoGridData.length; i++) {
            let groupManagementWoGridRow = this.domain.groupManagementWoGridData[i];
            groupManagementWoGridRow.woGridIdx = i;
            if (groupManagementWoGridRow.groupStatus == "O" && groupManagementWoGridRow.operationStatus != "C") {
                this.completions(false, true, groupManagementWoGridRow);
                break;
            }
        }
        return this.domain.groupManagementCompleteBatchDeferred.promise;
    }

    addTimeLapseRelationForSetQuantity(groupManagementInfo, element) {
        this.domain.timeLapsePromptCheckDeferred = this.$q.defer();
        this.getMinStepSn(groupManagementInfo).then(minStepSn => {
            var dataFetchParams = {
                "businessUnit":   this.userData.businessUnit,
                "gOperationPk":   groupManagementInfo.gOperationPk,
                "gUiElementPk":   element.guiElementsPk,
                "opCodeRevision": groupManagementInfo.opcodeRevision,
                "workOrder":      groupManagementInfo.workOrder,
                "snsn":           minStepSn
            };
            this.shopFloorExecutionService.getTimeLapseInfoGridData(dataFetchParams).then(data => {
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                        this.currentSetWorkingQuantityParams = {};
                        this.currentSetWorkingQuantityParams.operationTimeLapseDataPk = data.timeLapseOperationDataList[0].dateTimeRow.operationTimeLapseDataPk;
                        this.domain.isTimeLapseElementInStep = true;
                        this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                        this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                        if (this.domain.timeLapseBatchSelectGridData.length == 1) {
                            this.currentSetWorkingQuantityParams.opCollectionBatchNumber = this.domain.timeLapseBatchSelectGridData[0].batchNumber;
                        } else {
                            let filteredList = this.domain.timeLapseBatchSelectGridData.filter(row =>
                                row.quantity === this.currentSetWorkingQuantityParams.remainingQuantity);
                            if (filteredList && filteredList.length === 1) {
                                this.currentSetWorkingQuantityParams.opCollectionBatchNumber = this.domain.timeLapseBatchSelectGridData[0].batchNumber;
                            } else {
                                let dataGrid = getGridInstance(this.domain.timeLapseNonSerializedBatchSelectGridContainer);
                                dataGrid.deselectAll();
                                this.domain.currentSelectedTimeLapseBatchRecord = null;
                                this.isFromSetQuantity = true;
                                this.setWorkingQtyBatchRow = groupManagementInfo;

                                angular.element('#timeLapseNonSerializedBatchSelectPrompt').modal('show');
                            }
                        }
                    } else {
                        this.domain.timeLapsePromptCheckDeferred.resolve();
                    }
                }
            });
        });
        return this.domain.timeLapsePromptCheckDeferred.promise;
    }

    setGroupManagementListingRows(groupManagementInfo) {
        if (this.domain.groupListingGridData && this.domain.groupListingGridData.length > 0) {
            let groupSpecificRows = this.domain.groupListingGridData.filter(record => record.groupNumber == groupManagementInfo.groupNumber);
            if (groupSpecificRows && groupSpecificRows.length > 0) {
                this.domain.currentlySelectedGroupManagementRow = groupSpecificRows[0];
                this.domain.currentlySelectedGroupManagementRowIndex = this.domain.groupListingGridData.indexOf(this.domain.currentlySelectedGroupManagementRow);
            }
        }
    }

    groupManagementOkClick() {
        if (!this.disableSaveDataCollection() || this.domain.allowGroupManagementWoGridCellEdit) {
            this.showSaveCancelChangesWarningMessage();
        } else {
            angular.element('#sfeGroupManagement').modal('hide');
            this.clearGroupManagementInfo();
            this.$state.go("app.shopfloorexecution.sfelist");
            this.scope.$broadcast('GROUP_MANAGEMENT_MODAL_CLOSED');
        }
    }

    groupManagementCancelClicked() {
        this.clearGroupManagementInfo();
        //Need to refresh data to reflect changes made in group management
        this.$state.go("app.shopfloorexecution.sfelist");
        this.scope.$broadcast('GROUP_MANAGEMENT_MODAL_CLOSED');
    }

    clearGroupManagementInfo() {
        this.domain.currentlySelectedGroupManagementRow = null;
        this.domain.currentlySelectedGroupManagementRowIndex = -1;
        this.domain.selectedGroupManagementWoTabListingRow = null;
        this.domain.groupManagementWoTabListingSelectedIdx = -1;
        this.domain.serializedGroup = false;
        this.readOnlyShopDataOperationNotes = false;
        this.clockOnFromGroupManagement = false;
    }

    disableCreateGroupByUsingSelectedRecords() {
        let disabled = true;
        if (this.domain.showGroupOperationList) {
            let condSatisfiedOps = this.domain.selectedGroupOperationListRows.filter(row => row.allowGroupOpCompletion === "T" && row.operationStatus != "C");
            disabled = !(condSatisfiedOps && condSatisfiedOps.length > 0);
            if (this.domain.selectedGroupOperationListRows.length == 1) {
                disabled = disabled || this.domain.selectedGroupOperationListRows[0].availableQuantity <= 0;
            }
        }
        return disabled;
    }

    toggleBetweenFullScreenAndModal() {
        if (this.domain.currentGroupManagementModalState == 'modal') {
            this.domain.currentGroupManagementModalState = "fullScreen";
            document.getElementById('groupManagementModalDocument').style.setProperty("margin", "0px", "important");
            document.getElementById('groupManagementModalDocument').style.width = "100%";
            document.getElementById('groupManagementModalDocument').style.height = "100%";
            document.getElementById('groupManagementModalContent').style.height = "auto";
            document.getElementById('groupManagementModalContent').style.minHeight = "100%";
        } else if (this.domain.currentGroupManagementModalState == 'fullScreen') {
            this.domain.currentGroupManagementModalState = "modal";
            document.getElementById('groupManagementModalDocument').style.removeProperty("margin");
            document.getElementById('groupManagementModalDocument').style.setProperty("margin-top", "50px", "important");
            document.getElementById('groupManagementModalDocument').style.setProperty("margin-bottom", "5px", "important");
            document.getElementById('groupManagementModalDocument').style.width = "70%";
            document.getElementById('groupManagementModalDocument').style.height = "";
            document.getElementById('groupManagementModalContent').style = "";
        }
    }

    setSpecificInstructions(instructionData, groupManagementInfo, reloadElements) {
        if (document.getElementById('opInstDivGroupManagement')) {
            document.getElementById('opInstDivGroupManagement').innerHTML = "";
        }
        this.instructionImage = [];
        this.memoText = "";
        //$("#instructionsMemo").html("");
        $("#instructionsMemo").css("height", 200);
        let maxHeight = window.innerHeight / 1.35;
        // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        this.instructionAttachSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrpList = 0;

        if (instructionData && instructionData.instructionData && instructionData.instructionData.length > 0) {
            if (this.domain.showSpecInstIdx == -1) {
                this.memoText = instructionData.instructionConcatenated.memoText;
                this.instructionImage = instructionData.instructionConcatenated.visableAttatchment;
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
                        this.instructionImage.push(thisInstruction.attatchment);
                    } else {
                        this.memoHeight = 735;
                    }
                    this.memoText = thisInstruction.memoText;
                    this.instructionAttachSettings.attachmentGrpList = instructionData.instructionConcatenated.attatchmentGrp.concat(instructionData.nonViewableAttachments);
                    this.instructionAttachSettings.attachmentGrp = 0;
                    this.instructionAttachSettings.businessUnit = thisInstruction.attachmentGrpBusinessUnit;
                }
            }

            const div = document.createElement('div');
            div.className = 'col-md-12';
            this.removeDeleteButtonFromSpecInst(this.memoText);
            div.innerHTML = this.memoText;
            if (document.getElementById('opInstDivGroupManagement')) {
                document.getElementById('opInstDivGroupManagement').innerHTML = "";
                document.getElementById('opInstDivGroupManagement').appendChild(div);
            }
            if (!reloadElements) {
                this.customDataCaptureInstView = instructionData.instructionData[this.domain.showSpecInstIdx] ? instructionData.instructionData[this.domain.showSpecInstIdx].customElementsData : [];
                this.customRecordDetail = instructionData.instructionData[this.domain.showSpecInstIdx] ? instructionData.instructionData[this.domain.showSpecInstIdx].customRecordDetail : null;
                this.populateInstPkToCustomElement(this.customDataCaptureInstView, instructionData.instructionData[this.domain.showSpecInstIdx]);
            } else {
                //Reload elements for start/stop group purpose
                this.customDataCaptureInstView = [];
                if (instructionData.instructionData && instructionData.instructionData.length > 0) {
                    instructionData.instructionData.forEach(instData => {
                        this.customDataCaptureInstView = this.customDataCaptureInstView.concat(instData.customElementsData ? instData.customElementsData : instData.customElementsData);
                        this.customRecordDetail = instData.customRecordDetail;
                    });
                    this.buildCustomDataElements(instructionData, groupManagementInfo);
                }
            }
        } else {
            this.memoHeight = 735;
        }
    }

    getElementTypesThatRequiresToFetchMetaData() {
        //These elements need to fetch element specifc metadata from database
        return [ "timeLapseEvent", "recordAsset" ];
    }

    buildCustomDataElements(instructionData, groupManagementInfo, fromCompletion) {
        let deferred = this.$q.defer();
        //this.setSpecificInstructions(instructionData);
        let customElementCounter = 0;
        this.customElementData = !this.customElementData ? {} : this.customElementData;
        let elementTypesThatRequiresToFetchMetaData = this.getElementTypesThatRequiresToFetchMetaData();
        if (this.customDataCaptureInstView != null) {
            this.instCustomElementAttachmentBarSettings = [];
            this.customDataCaptureInstView.forEach(element => {
                element.drawRedBackGround = false;
                element.embeddedHtml = true;
                element.id = element.elementId;
                element.isRequired = (element.isRequired === "T" || element.isRequired == true) ? true : false;
                element.mruCapable = element.mruCapable === "T" ? true : false;

                let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);

                if (sfeViewOnly || this.recordIsViewOnly || this.objectIsEmpty(this.domain.currentSelectedBatch)
                || !this.domain.currentSelectedBatch.batchNumber || this.domain.currentSelectedBatch.status == 'C'
                || (!this.objectIsEmpty(groupManagementInfo) && this.isNullOrEmpty(groupManagementInfo.startLoginId))) {
                    element.isReadOnly = true;
                } else {
                    element.isReadOnly = false;
                }
                element.isVisible = true;
                element.canDelete = false;
                element.startStampClickEventName = 'startStampClickEvent';
                element.stopStampClickEventName = 'stopStampClickEvent';
                element.ngChangeEventName = 'customeElementDataInstUpdated';
                element.dataSourceName = 'customElementData';
                if (element.elementType == 'timeControlled') {
                    element.startDateFieldChangeEventName = 'startStampClickEvent';
                    element.stopDateFieldChangeEventName = 'stopStampClickEvent';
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
                    lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
                    lData.tempNumMinValue = angular.copy(lData.numMinValue);
                    lData.numMaxValue = null;
                    lData.numMinValue = null;
                    for (let key in lData) {
                        element[key] = lData[key];
                    }
                }
                if (element.defaultSelectedOption) {
                    this.customElementData[element.bindValue] = element.defaultSelectedOption;
                } else {
                    this.customElementData[element.bindValue] = null;
                }
                if (element.maxLimitTc) {
                    element.minLimitTc = element.minLimitTc ? element.minLimitTc : 0;
                //this.customElementData[element.bindValue4] = element.maxLimitTc;
                }
                if (element.elementType === 'attachmentbarWithTextarea') {
                    element.attachmentSettings = this.getAttachmentSettings(false, groupManagementInfo);
                    this.instCustomElementAttachmentBarSettings.push(element.attachmentSettings);
                    element.attachmentSaveEvent = () => {
                        this.customeElementDataInstUpdated();
                        if (!this.customElementData[element.id]) {
                            this.customElementData[element.id] = "";
                        }
                    };
                }
                if (element.elementType === 'spcDataEntry') {
                    this.customElementData[element.bindValue] = true;
                    element.startSessionEventName = 'startSessionEvent';
                    element.viewPastResultsEventName = 'viewPastResultsEvent';
                    if (element.method == '%') {
                        element.methodDesc = this.vari[0].PERCENTAGE;
                    } else {
                        element.methodDesc = this.vari[0].FIXED_SIZE;
                    }
                    let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
                    if (element.method === '%') {
                        // element.sampleQty = Math.ceil((this.domain.selectedWorkOrderData.orderQty * 100) / sampleSize);
                        this.setSpcDataEntrySampleQtyForPercentage(element);
                    } else {
                        element.sampleQty = sampleSize;
                    }
                    element.showSpcDataEntryGrid = element.showSpcDataEntryGrid || false;
                    element.spcDataEntryListContainer = this.enums.SPC_DATA_ENTRY_LIST_CONTAINER + element.label;
                    element.spcDataEntryGenericName = this.enums.SPC_DATA_ENTRY_GENERIC_NAME + element.label;
                    element.spcDataEntryList = element.spcDataEntryList || [];
                    element.spcDataEntryListConfig = this.getSpcDataEntryGridConfig(element);
                    element.spcDataEntryCanEdit = this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
                }
                if (element.elementType === 'timeLapseEvent') {
                    this.getMinStepSn(groupManagementInfo).then(minStepSn => {
                        var dataFetchParams = {
                            "businessUnit":   this.userData.businessUnit,
                            "gOperationPk":   this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.goperationPk : groupManagementInfo.gOperationPk,
                            "gUiElementPk":   element.guiElementsPk,
                            "opCodeRevision": this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision : groupManagementInfo.opcodeRevision,
                            "workOrder":      this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
                            "snsn":           minStepSn,
                            "screenName":     "specificInstructions"
                        };

                        if (element.snSpecInstructionsPk) {
                            dataFetchParams.modulePk = element.snSpecInstructionsPk;
                        } else if (instructionData && instructionData.instructionData && this.domain.showSpecInstIdx && instructionData.instructionData[this.domain.showSpecInstIdx]) {
                            dataFetchParams.modulePk = instructionData.instructionData[this.domain.showSpecInstIdx].snSpecInstructionsPk;
                        }

                        this.shopFloorExecutionService.getTimeLapseInfoGridData(dataFetchParams).then(data => {
                            if (data.message) {
                                this.showWarningMessageOk(data.message);
                            } else {
                                if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                                    this.domain.timeLapseOperationBatchData = data;
                                    this.domain.isTimeLapseElementInStep = true;
                                    this.domain.timeLapseElementIndex = this.customDataCaptureInstView.indexOf(element);
                                    this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                                    this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                                    this.updateTimeLapseView(this.customDataCaptureInstView, this.customInstElementsDataFromDb, this.customElementData, groupManagementInfo);
                                }
                            }

                            customElementCounter += 1;
                            if (customElementCounter == this.customDataCaptureInstView.length) {
                                deferred.resolve();
                            }
                        });
                    });
                }
                if (element.elementType === 'customDataCalculation') {
                    element.dataFetched = false;
                    element.gridGenerated = false;
                    let customDataCalcGridMaintData = element.customGrid ? element.customGrid : [];
                    this.customDataCalcGridData[element.id] = customDataCalcGridMaintData;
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
                    this.currentSnCustomData[element.id] = snCustomDataCalc;
                    this.customDataCalcGridData[element.id] = angular.copy(gridData);
                    this.currentCustomGrid[element.id] = angular.copy(this.customDataCalcGridData[element.id]);
                    this.editCustomDataRow[element.id] = false;
                    this.numOfCustomRows[element.id] = this.currentCustomGrid[element.id].length;
                    this.customDataCalculationElements.push(element);
                    this.elementIdtoCustomElement[element.id] = this.customDataCalculationElements.length - 1;
                }

                if (element.elementType == 'recordAsset' && element.assetInputType == 'undefined') {
                    this.buildRecordAssetElementForUndefinedInputType(element);
                } else if (element.elementType === 'recordAsset') {
                    let getAssetSpecParam = {
                        "GUiCustomRecordsPk": this.customRecordDetail.guiCustomRecordsPk,
                        "GUiElementsId":      element.elementId,
                        "screenName":         "specificInstructions",
                        "businessUnit":       this.userData.businessUnit
                    };
                    this.dataService.getGUiAssetSpecData(getAssetSpecParam).then(data => {
                        if (data.data.message) {
                            let message = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.groupToRequiredAssetValMap = {};
                            if (data.data.assetSpecData && data.data.assetSpecData.length > 0) {
                                this.domain.recordAssetGroupsGridData = data.data.assetSpecData;
                            } else {
                                this.domain.recordAssetGroupsGridData = element.recordAssetGroupsGrid ? element.recordAssetGroupsGrid : [];
                            }
                            let subElements = [];
                            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                                let groupNames = [];
                                let groupsToShow = [];
                                this.domain.recordAssetGroupsGridData.forEach(record => {
                                    if (!groupNames.includes(record.groupName)) {
                                        this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                        groupNames.push(record.groupName);
                                        groupsToShow.push(record);
                                    } else {
                                        if (this.isNullOrUndefined(this.groupToRequiredAssetValMap[record.groupNo])) {
                                            this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        }
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                    }
                                });
                                //TWJ-3721: For record asset segment, only group level required checkbox will be applicable
                                //therefore element isRequired needs to be derived from group level checkboxes
                                element.isRequired = false;
                                for (let j = 0; j < groupsToShow.length; j++) {
                                    let elem = angular.copy(element);
                                    elem.required = groupsToShow[j].isRequired == 'T' ? true : false;
                                    elem.isReadOnly = elem.isReadOnlyOrig;
                                    element.isRequired = element.isRequired || elem.required;
                                    elem.drawRedBorder = elem.required;
                                    let label;
                                    if (element.assetInputType == 'assetNumber') {
                                        label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                                    } else if (element.assetInputType == 'assetFamily') {
                                        label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
                                    }
                                    elem.label = label.replace('%1%', groupsToShow[j].groupName ?  groupsToShow[j].groupName : '');
                                    elem.id = element.id + "-" + j;
                                    elem.ngBlurEventName = 'assetNumberLostFocus';
                                    elem.ngfocusEventName = 'assetNumberGotFocus';
                                    elem.maxlength = 32;
                                    elem.hasValidInput = true;
                                    elem.labelOrig = elem.label;
                                    elem.groupNo = groupsToShow[j].groupNo;
                                    elem.bindValue = this.formKeyForRecordAssetDataSegment(element.elementId, groupsToShow[j].groupNo);
                                    subElements.push(elem);
                                }
                            } else {
                                let elem = angular.copy(element);
                                elem.required = element.required == 'T';
                                elem.label = '""';
                                subElements.push(element);
                            }
                            this.assignUILayoutDataSources(subElements);
                            element.subElements = subElements;
                        }

                        customElementCounter += 1;
                        if (customElementCounter == this.customDataCaptureInstView.length) {
                            deferred.resolve();
                        }
                    });
                }

                if (!elementTypesThatRequiresToFetchMetaData.includes(element.elementType) || (element.assetInputType == 'undefined')) {
                    //increment the element counter and resolve if it reaches the last element
                    customElementCounter += 1;
                    if (customElementCounter == this.customDataCaptureInstView.length) {
                        deferred.resolve();
                    }
                }
            });
            //this.assignUILayoutDataSources(this.customDataCaptureInstView);
            if (!fromCompletion) {
                let self = this;
                var fillElements = document.getElementsByClassName("customElement");
                for (var n = 0; n < fillElements.length; n++) {
                    if (fillElements[n].id != 0) {
                        let html = angular.element(`<span ng-repeat="element in vm.customDataCaptureInstView | filter:{elementId:${fillElements[n].id}}"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
                        if (isNaN(fillElements[n].id)) {
                            html = angular.element(`<span ng-repeat="element in vm.customDataCaptureInstView | filter:{id:'${fillElements[n].id}'}:true"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
                        }
                        let element = document.getElementById(fillElements[n].id);
                        element = angular.element(element);
                        element.append(html);
                        html = self.$compile(html)(self.scope);
                    }
                }
            }
            //this.domain.customElementsUpdated = false;
            this.assignUILayoutDataSources(this.customDataCaptureInstView);

            //Syncing subelements datasource to element dataSource for recordAsset
            let recordAssetElements = this.customDataCaptureInstView.filter(element => element.elementType == "recordAsset");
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
        return deferred.promise;
    }

    extraElementArguments() {
        let string = `
        <div class="row" style="margin-bottom: 10px;" ng-show="element.elementType === 'customDataCalculation'" >
            <div class='col-sm-3 text-left'>
                <label>{{vm.vari[0].CUSTOM_DATA_CALCULATION}}</label>
            </div>
            <div class="col-sm-3">
                <label ng-mouseenter="vm.openHelpInfo('Description', vm)" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].CHARACTERISTIC_DESCRIPTION}}</label>
                <div class="row">
                    <div class="col-sm-12">
                        <input type="text" class="form-control" readonly ng-model="element.label"  name="none" autocomplete="off"/>
                    </div>
                </div>
            </div>
            <div class = "col-sm-3">
                <button class="btn btn-md btn-sm btn-primary" ng-hide = "!vm.hideAcceptForMachine(element) || element.elementType != 'customDataCalculation'" ng-disabled="vm.isMachineDisabled(element)" ng-click="vm.machine(element)"> {{ vm.vari[0].MACHINE }}</button>
                <button class="btn btn-md btn-sm btn-primary" ng-hide = "vm.hideAcceptForMachine(element)" ng-click="vm.acceptPolingValueForMachineFunction(element)"> {{ vm.vari[0].ACCEPT }}</button>
            </div>
            <div class="col-sm-3">
                <button class="btn" ng-attr-title="{{vm.vari[0].BEGINNING}}" ng-disabled="vm.disableBackCustom(element)" ng-click="vm.goFirstCustom(element)">
                    <i class="glyphicon glyphicon-step-backward noMargin"></i>
                </button>
                <button class="btn" ng-attr-title="{{vm.vari[0].BACK}}" ng-disabled="vm.disableBackCustom(element)" ng-click="vm.goBackCustom(element)">
                    <i class="glyphicon glyphicon-backward noMargin"></i>
                </button>
                <button class="btn" ng-attr-title="{{vm.vari[0].FORWARD}}" ng-disabled="vm.disableForwardCustom(element)" ng-click="vm.goForwardCustom(element)">
                    <i class="glyphicon glyphicon-forward noMargin"></i>
                </button>
                <button class="btn" ng-attr-title="{{vm.vari[0].END}}" ng-disabled="vm.disableForwardCustom(element)" ng-click="vm.goLastCustom(element)">
                    <i class="glyphicon glyphicon-step-forward noMargin"></i>
                </button>
                <button class="btn" title="Save" ng-disabled="!vm.editCustomDataRow[element.id] ||vm.objectIsEmpty(vm.domain.currentSelectedBatch)" ng-click="vm.saveCustomDataChanges(element)"><i class="glyphicon glyphicon-ok noMargin"></i></button>
                <button class="btn" title="Cancel" ng-disabled="!vm.editCustomDataRow[element.id] ||vm.objectIsEmpty(vm.domain.currentSelectedBatch)" ng-click="vm.cancelCustomDataChanges(element)"><i class="glyphicon glyphicon-remove noMargin"></i></button>
                <!-- <button type="button" class="btn btn-primary center-block" ng-attr-title="{{vm.vari[0].OK }}" ng-click = "vm.customModalClickOk()"><div class="fixed-length" style="width: 60px;">{{ vm.vari[0].OK }}</div></button> -->
            </div>
        </div>
        <div class="row margin-btn-rows" ng-show="element.elementType === 'customDataCalculation'" >
            <div class='col-xs-12 margin-btn-rows' style="height: 400px">
                    <tipgrid gridcontainer="vm.customDataCalcGridContainer + element.id"
                    gridconfig="vm.customDataCalcGridConfig"
                    results="vm.customDataCalcGridData[element.id]"
                    lang= "vm.vari[0]"
                    pagescope= "vm"></tipgrid>
            </div>
        </div>
        <div class="margin-btn-rows" style="margin:5px;" ng-if="element.elementType === 'timeLapseEvent'">
            <div class="row">
                <div class="col-sm-9">
                    <h3><strong>{{vm.vari[0].TIME_LAPSE_EVENT}}</strong></h3>
                </div>
                <div class="col-sm-3">
                    <div class="row">
                        <label>{{vm.vari[0].BATCH_NUMBER}}</label>
                    </div>
                    <div class="row">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.opCollectionBatchNumber" />
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <label ng-mouseenter="vm.openHelpInfo('Operation_Code', vm)" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].OPERATION_CODE}}</label>
                </div>
                <div class="col-sm-3" style="padding: 0px">
                    <div class="col-sm-6">
                        <label ng-mouseenter="vm.openHelpInfo('Step_Order_Sub_Step_Order', vm)" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].STEP_ORDER}}</label>
                    </div>
                    <div class="col-sm-6">
                        <label>{{vm.vari[0].SUB_DASH_STEP_ORDER}}</label>
                    </div>
                </div>
                <div class="col-sm-3">
                    <label>{{vm.vari[0].SEGMENT_NAME}}</label>
                </div>
                <div class="col-sm-3">
                    <label>{{vm.vari[0].COMPLETION_DATE_TIME}}</label>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.operationCode" />
                </div>
                <div class="col-sm-3" style="padding: 0px">
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.stepOrder" />
                    </div>
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.subStepOrder" />
                    </div>
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.segmentName" />
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="true" ng-model="element.dateTimeRow.completionDate" />
                </div>
            </div>
            <hr class="sqm-hr">
            <div class="row">
                <div class="col-sm-8">
                    <div class="row">
                        <div class="col-sm-12">
                            <label ng-mouseenter="vm.openHelpInfo('End_Time', vm)" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].END_TIME}}</label>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-sm-6">
                            <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="!element.dateTimeRow.completionDate" ng-model="vm.customElementData[element.id]" />
                        </div>
                        <div class="col-sm-1">
                            <button class="btn btn-default btn-sm" ng-if="!vm.customElementData[element.id]" ng-disabled="vm.isTimeLapseEndTimeStampDisabled() || !element.dateTimeRow.completionDate" ng-click="element.startStampClickEvent(element)">
                                {{vm.vari[0].STAMP}}
                            </button>
                            <button class="btn btn-default btn-sm" ng-if="vm.customElementData[element.id]" ng-disabled="vm.isTimeLapseEndTimeStampDisabled()" ng-click="element.startStampClickEvent(element)">
                                {{vm.vari[0].UN_STAMP}}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row" style="padding-top: 5px;">
                <div class='col-xs-12 col-sm-12 margin-btn-rows'>
                    <!--+ element.id-->
                    <tipgrid
                        gridcontainer="vm.sfeTimeLapseInfoGridContainer + element.id"
                        gridconfig="vm.timeLapseInfoGridConfig"
                        results="vm.timeLapseInfoGridDataCollection[element.id]"
                        gridcanedit="false"
                        stategenericname="vm.sfeTimeLapseInfoGridGenericName"
                        lang="vm.vari[0]"
                        pagescope="vm">
                    </tipgrid>
                </div>
            </div>
        </div>`;
        return string;
    }

    getSavedElementsInstData(snTransHistSn, groupManagementInfo) {
        let promise1 = this.getWorkOrderSerialNumbers(groupManagementInfo);
        Promise.all([ promise1 ]).then(data => {
            if (!this.objectIsEmpty(groupManagementInfo)) {
                if (this.domain.workOrderSerializable) {
                    this.domain.timeLapseSerializedBatchSelectGridConfig = this.getTimeLapseSerializedBatchSelectGridConfig();
                } else {
                    this.domain.timeLapseNonSerializedBatchSelectGridConfig = this.getTimeLapseNonSerializedBatchSelectGridConfig();
                }
                this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig(this);
                this.domain.groupInfoSet = false;
            }
            let elementIdList = [];
            if (this.customDataCaptureInstView) {
                for (let key in this.customDataCaptureInstView) {
                    if (this.customDataCaptureInstView[key] && this.customDataCaptureInstView[key].elementId) {
                        elementIdList.push(this.customDataCaptureInstView[key].elementId);
                    }
                }
            }

            return this.getMinStepSn(groupManagementInfo).then(minStepSn => {
                if (minStepSn) {
                    return this.getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn, groupManagementInfo); // ModuleSn
                }
            });
        });
    }

    getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn, groupManagementInfo) {
        if (minStepSn) {
            let params = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    "specificInstructions"
            };
            return this.shopFloorExecutionService.getSavedCustomElementDataForSn(params).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessageOk(data.message);
                } else {
                    $log.info('customElementsData', data.customElementsData);
                    if (data.customElementsData) {
                        //this.customDataCaptureInstView = data.customElementsData;
                        this.customInstElementsDataFromDb = data.customElementsData;
                        if (data.assetCustomData && data.assetCustomData.length > 0) {
                            this.domain.recordAssetSavedData = data.assetCustomData;
                        }
                        if (!this.objectIsEmpty(groupManagementInfo)) {
                            this.buildCustomDataElements(this.domain.instructionDataList[this.domain.groupManagementWoTabListingSelectedIdx], groupManagementInfo);
                            this.updateInstView(data.customElementsData, snTransHistSn, this.domain.currentSelectedBatch, groupManagementInfo);
                        } else {
                            this.buildCustomDataElements();
                            this.updateInstView(data.customElementsData, snTransHistSn, this.domain.currentSelectedBatch);
                        }
                        //this.updateInstView(this.instructionData.instructionData[this.domain.showSpecInstIdx].customElementsData);
                    }
                }
            });
        }
    }

    updateInstView(dataFromDb, snTransHistSn, batchRecord, groupManagementInfo) {
        let batchNumber = null;
        if (!this.objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
        }
        this.customElementData = {};
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureInstView.length; j++) {
                    if (dataFromDb[i].elementId == this.customDataCaptureInstView[j].elementId && this.customDataCaptureInstView[j].dataCaptureLevel == 'O' && dataFromDb[i].batchNumber == batchNumber) { //Do this only for operation level elements
                        switch (this.customDataCaptureInstView[j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup': {
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            }
                            case 'textarea':
                            case 'attachmentbarWithTextarea': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementData[dataFromDb[i].elementId] = "";
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView[j].memoTextOriginal = angular.copy(this.customElementData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.customDataCaptureInstView[j].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            }
                            case 'spcDataEntry': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView[j].memoTextOriginal = angular.copy(this.customElementData[dataFromDb[i].elementId]);
                                        let fields = JSON.parse(data.text);
                                        this.customDataCaptureInstView[j].showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
                                        this.customDataCaptureInstView[j].spcDataEntryList = fields.spcDataEntryList || [];
                                    });
                                }
                                break;
                            }
                            case 'number': {
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCaptureInstView[j].drawRedBackGround = !this.numberFieldToleranceValidate(this.customDataCaptureInstView[j], this.customElementData);
                                break;
                            }
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp': {
                                this.customElementData[dataFromDb[i].elementId] = this.frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            }
                            case 'timeControlled': {
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementData[dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate(dataFromDb[i].endTime, true);
                                this.customElementData[dataFromDb[i].elementId + 'oven'] = dataFromDb[i].textValue;
                                if (dataFromDb[i].startTime) {
                                    this.loadAssociatedMaterialAllocationRecords(dataFromDb[i].elementId, groupManagementInfo);
                                }
                                this.customDataCaptureInstView[j].drawRedBackGround = !this.timeControlledToleranceValidate(this.customDataCaptureInstView[j], this.customElementData);
                                break;
                            }
                            case 'timeLapseEvent': {
                                var endDate = this.frmtDateToDate(dataFromDb[i].dateValue);
                                this.customElementData[dataFromDb[i].elementId] = endDate;
                                if (this.customDataCaptureInstView[i].dateTimeRow && this.customDataCaptureInstView[i].dateTimeRow.completionDate) {
                                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[dataFromDb[i].elementId], endDate, this.customDataCaptureInstView[i].dateTimeRow.completionDate);
                                }
                                break;
                            }
                            case 'customDataCalculation': {
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCalculationElements[this.elementIdtoCustomElement[dataFromDb[i].elementId]].gridGenerated = true;
                                break;
                            }
                            case 'recordAsset': {
                                if (this.customDataCaptureInstView[j].assetInputType == 'undefined') {
                                    this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                    break;
                                }
                                if (this.domain.recordAssetSavedData && this.domain.recordAssetSavedData.length > 0) {
                                    let recordAssetSavedData = this.domain.recordAssetSavedData.filter(record => record.snCustomDataPk == dataFromDb[i].snCustomDataPk);
                                    if (recordAssetSavedData) {
                                        recordAssetSavedData.forEach(row => {
                                            let key = this.formKeyForRecordAssetDataSegment(dataFromDb[i].elementId, row.groupNo);
                                            this.customElementData[key] = row.assetValue;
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
        this.assignUILayoutDataSources(this.customDataCaptureInstView);

        //Syncing subelements datasource to element dataSource for recordAsset
        let recordAssetElements = this.customDataCaptureInstView.filter(element => element.elementType == "recordAsset");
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
    }

    customeElementDataInstUpdated() {
        const isNewBatchRecord = this.isNullOrEmpty(lodash.get(this, "domain.currentSelectedBatch.sfeBatchRecordsPk", 0));
        if (!isNewBatchRecord && (this.domain.lockedBatchPk != this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.domain.batchLockedByOther)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk == this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.domain.batchLockedByOther) {
                    this.domain.customElementsUpdated = true;
                    this.isCustomElementEdited = true;
                }
            });
        } else {
            this.domain.customElementsUpdated = true;
            this.isCustomElementEdited = true;
        }
    }

    getAllElementsInAStepForGroupManagement(customElementObjList) {
        let elements = [];
        if (customElementObjList && customElementObjList.length > 0) {
            customElementObjList.forEach(customElement => {
                elements = elements.concat(customElement.elements && customElement.elements.length > 0 ? customElement.elements : []);
            });
        }
        return elements;
    }

    firstSpec (instructionData) {
        if (instructionData.instructionData.length > 1) {
            this.domain.showSpecInstIdx = -1;
        } else {
            this.domain.showSpecInstIdx = 0;
        }
        this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
        this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
    }

    prevSpec (instructionData) {
        if (instructionData.instructionData.length > 1) {
            if ( this.domain.showSpecInstIdx > -1 ) {
                this.domain.showSpecInstIdx--;
            }
        } else {
            if ( this.domain.showSpecInstIdx > 0 ) {
                this.domain.showSpecInstIdx--;
            }
        }
        this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
        this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
    }

    nextSpec (instructionData) {
        if ( this.domain.showSpecInstIdx < instructionData.instructionData.length - 1 ) {
            this.domain.showSpecInstIdx++;
            this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
            this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
        }
    }

    lastSpec (instructionData) {
        this.domain.showSpecInstIdx = instructionData.instructionData.length - 1;
        this.setSpecificInstructions(instructionData, this.domain.selectedGroupManagementWoTabListingRow, false);
        this.getSavedElementsInstData(null, this.domain.selectedGroupManagementWoTabListingRow);
    }

    firstSpecDisable(instructionData) {
        var ok = false;
        if (instructionData && instructionData.instructionData.length > 1) {
            if (this.domain.showSpecInstIdx == -1) {
                ok = true;
            }
        } else {
            if (this.domain.showSpecInstIdx == 0) {
                ok = true;
            }
        }
        if (!instructionData) {
            ok = true;
        }
        return ok;
    }

    nextSpecDisable(instructionData) {
        var ok = false;
        if (instructionData && this.domain.showSpecInstIdx == instructionData.instructionData.length - 1) {
            ok = true;
        }
        if (!instructionData) {
            ok = true;
        }
        if (instructionData && instructionData.instructionData.length == 0) {
            ok = true;
        }
        return ok;
    }

    completePartialModalClickCancel() {
        if (this.domain.fromSfeInstruction) {
            this.scope.$broadcast('OPERATION_CHANGED');
        }
        if (!this.objectIsEmpty(this.domain.currentSelectedBatch)) {
            this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
        }
    }

    initiateMachineFunction(element) {
        if (this.vari[0].GET_REQUEST_URL_PREFIX && this.vari[0].GET_REQUEST_URL_PREFIX != null) {
            let url = this.vari[0].GET_REQUEST_URL_PREFIX;
            let params = this.getMachineDataParams(element);
            if (params.machineDataRetrievalMethod == 'S') {
                this.machineFunction(element, url, params, element.selectedRowIndex);
            } else if (params.machineDataRetrievalMethod == 'P') {
                element.isInPollingMode = true;
                this.machineFunction(element, url, params, element.selectedRowIndex);
            }
        } else {
            return;
        }
    }

    hideTraceableItemAndValue() {
        return (lodash.get(this, 'userData.businessUnitObj.materialTransaction', 'F') != 'T');
    }

    sortTraceableGrid() {
        this.tcLowerLevelList = lodash.sortBy(this.tcLowerLevelList, [ "ulWorkOrder", "llUlsn", "llPartNumber", "snLowerLevelPk" ]);
    }

    inventoryItemNumberBarcodEvent(keyEvent) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            let barCodeString = this.selectedInventoryItemNumber;
            if (barCodeString && barCodeString.startsWith('PN:')) {
                let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
                if (keyValuePair['INV']) {
                    this.selectedInventoryItemNumber = keyValuePair['INV'];
                }
            }
            keyEvent.preventDefault();
            this.inventoryCheckCalledInternally = true;
            this.prepareTempInventoryItemDataOnBlur();
        }
    }

    formateBeforeSaving(params) {
        const self = this;
        if (typeof params.inventory.dateOfInventory === 'object') {
            params.inventory.dateOfInventory = self.dateToFrmtDateDetailedWithoutAmPm(params.inventory.dateOfInventory);
        }

        if (typeof params.inventory.dateRevised === 'object') {
            params.inventory.dateRevised = self.frmtDateDetailedToDate(params.inventory.dateRevised);
        }

        if (typeof params.inventory.shelfLifeExpirationDate === 'object') {
            params.inventory.shelfLifeExpirationDate = self.dateToFrmtDate(params.inventory.shelfLifeExpirationDate);
        }

        if (typeof params.inventory.dateReceiverCompleted === 'object') {
            params.inventory.dateReceiverCompleted = self.dateToFrmtDate(params.inventory.dateReceiverCompleted);
        }

        if (typeof params.inventory.manufactureDate === 'object') {
            params.inventory.manufactureDate = self.dateToFrmtDate(params.inventory.manufactureDate);
        }

        if (typeof params.inventory.shelfLifeWipExpirationDate === 'object') {
            params.inventory.shelfLifeWipExpirationDate = self.dateToFrmtDateDetailedWithoutAmPm(params.inventory.shelfLifeWipExpirationDate);
        }

        if (typeof params.inventory.dateContainerOpened === 'object') {
            params.inventory.dateContainerOpened = self.dateToFrmtDateDetailedWithoutAmPm(params.inventory.dateContainerOpened);
        }

        if (typeof params.inventory.lifeLimitExpDate === 'object') {
            params.inventory.lifeLimitExpDate = self.dateToFrmtDate(params.inventory.lifeLimitExpDate);
        }
    }

    openGroupNoteModal() {
        this.isGroupAttRevised = false;
        this.isGroupTextRevised = false;
        angular.element("#groupNoteModal").modal("show");
    }

    groupNoteModalOkClicked() {
        if (this.isGroupAttRevised || this.isGroupTextRevised) {
            let params = {
                "groupList":     [],
                "groupNoteText": this.isGroupTextRevised ? this.groupNoteText : null,
                "businessUnit":  this.userData.businessUnit
            };
            this.domain.groupManagementWoGridData.forEach(row => {
                params.groupList.push(this.prepareGroupRecordParam(row));
            });

            this.dataService.saveSfeGroupNotes(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.sfeWorkOrderGroupList && data.data.sfeWorkOrderGroupList.length > 0) {
                    this.domain.groupManagementWoGridData.forEach(row => {
                        let group = data.data.sfeWorkOrderGroupList.find(grp => row.sfeWorkOrderGroupsPk === grp.sfeWorkOrderGroupsPk);
                        row.groupNoteAttachGrp = group.groupNoteAttachGrp;
                        row.groupNoteMtsn = group.groupNoteMtsn;
                        row.revision = group.revision;
                    });
                }
            });
        }
    }

    groupTextModified() {
        this.isGroupTextRevised = true;
    }

    saveGroupNoteAttachment(attachmentGrp) {
        this.domain.groupManagementWoGridData.forEach(row => {
            row.groupNoteAttachGrp = attachmentGrp;
        });
        this.isGroupAttRevised = true;
    }

    getSerialListingForGroupCreationGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": true,
                "caption":      lang.WORK_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "allowEditing": true,
                "caption":      lang.SERIAL_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "allowEditing": true,
                "caption":      lang.STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "allowEditing": true,
                "caption":      lang.STEP_ORDER_SUB
            },
            {
                "alignment":    'center',
                "dataField":    'dataSegments',
                "allowEditing": false,
                "caption":      lang.DATA_SEGMENTS
            },
        ];
        return columns;
    }

    getSerialListingForGroupCreationGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getSerialListingForGroupCreationGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (self.domain.focusWorkOrderCell) {
                let cell = e.component.getCellElement(self.domain.currentSelectedSerailListingForGroupCreationIdx, 'workOrder');
                e.component.focus(cell);
                e.component.editCell(self.domain.currentSelectedSerailListingForGroupCreationIdx, 'workOrder');
                self.domain.newRowWoCellFocusCount += 1;
                if (self.domain.newRowWoCellFocusCount >= 2) {
                    self.domain.focusWorkOrderCell = false;
                }
            } else if (self.domain.focusSerialNumberCell) {
                let cell = e.component.getCellElement(self.domain.currentSelectedSerailListingForGroupCreationIdx, 'serialNumber');
                e.component.editCell(self.domain.currentSelectedSerailListingForGroupCreationIdx, 'serialNumber');
                e.component.focus(cell);
                self.domain.focusSerialNumberCell = false;
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.domain.sfeSerialListingForGroupCreationGridContainer, self.domain.sfeSerialListingForGroupCreationGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.domain.sfeSerialListingForGroupCreationGridContainer, self.domain.sfeSerialListingForGroupCreationGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType === "dataRow") {
                let gridInfoObj = {
                    "selectedRow": self.domain.currentSelectedSerialListingForGroupCreationRow,
                    "selectedIdx": self.domain.currentSelectedSerailListingForGroupCreationIdx,
                    "container":   self.domain.sfeSerialListingForGroupCreationGridContainer,
                    "gridData":    self.domain.sfeSerialListingForGroupCreationGridData
                };
                if (e.dataField === "workOrder") {
                    e.editorElement.addClass("uppercase");
                    this.domain.lastEditedSerializedGridCell = 'workOrder';
                    e.editorOptions.onValueChanged =  (args) => {
                        args.value = args.value.toUpperCase();
                        self.validateSerializedGroupCreationRow('workOrder', e.row.data, args, gridInfoObj);
                    };
                }
                if (e.dataField === "stepOrder") {
                    this.domain.lastEditedSerializedGridCell = 'stepOrder';
                    e.editorOptions.onValueChanged =  (args) => {
                        args.value = args.value;
                        self.validateSerializedGroupCreationRow('stepOrder', e.row.data, args, gridInfoObj);
                    };
                }
                if (e.dataField === "stepOrderSub") {
                    this.domain.lastEditedSerializedGridCell = 'stepOrderSub';
                    e.editorOptions.onValueChanged =  (args) => {
                        args.value = args.value;
                        self.validateSerializedGroupCreationRow('stepOrderSub', e.row.data, args, gridInfoObj);
                    };
                }
                if (e.dataField == 'serialNumber') {
                    e.editorElement.addClass("uppercase");
                    this.domain.lastEditedSerializedGridCell = 'serialNumber';
                    e.editorOptions.onValueChanged = (args) => {
                        args.value = args.value.toUpperCase();
                        self.takeActionOnSerialNumberValueGrpCreationGrid(e.row.data, args.value, gridInfoObj);
                    };
                }
            }
        };

        gridConfig.onKeyDown = (e) => {
            if (e.jQueryEvent) {
                $log.info('onKeyDown', e.jQueryEvent.key);
                switch (e.jQueryEvent.key) {
                    case "Enter":
                        if (self.domain.lastEditedSerializedGridCell == 'serialNumber') {
                            e.handled = true;
                        } else if (self.domain.lastEditedSerializedGridCell == 'workOrder') {
                            e.handled = true;
                            self.domain.focusWorkOrderCell = false;
                            focusGridCell(self.domain.sfeSerialListingForGroupCreationGridContainer, self.domain.currentSelectedSerialListingForGroupCreationRow, 'serialNumber');
                            getGridInstance(self.domain.sfeSerialListingForGroupCreationGridContainer).editCell(self.domain.currentSelectedSerialListingForGroupCreationRow, 'serialNumber');
                        }
                        break;
                    case "Tab":
                        if (self.domain.lastEditedSerializedGridCell == 'serialNumber') {
                            e.handled = true;
                        } else if (self.domain.lastEditedSerializedGridCell == 'workOrder') {
                            e.handled = true;
                            self.domain.focusWorkOrderCell = false;
                            focusGridCell(self.domain.sfeSerialListingForGroupCreationGridContainer, self.domain.currentSelectedSerialListingForGroupCreationRow, 'serialNumber');
                            getGridInstance(self.domain.sfeSerialListingForGroupCreationGridContainer).editCell(self.domain.currentSelectedSerialListingForGroupCreationRow, 'serialNumber');
                        }
                        break;
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes(e.rowIndex);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRowsByIndexes(e.rowIndex);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            self.domain.currentSelectedSerialListingForGroupCreationRow = e.selectedRowsData[0];
            self.domain.currentSelectedSerailListingForGroupCreationIdx = self.domain.sfeSerialListingForGroupCreationGridData.indexOf(e.selectedRowsData[0]);
        };

        return gridConfig;
    }

    //field name is the field currently being validated, row data is the current snapshot of selected row
    //args contains the previous and current value of selected field
    //gridInfoObj contains current selected row and index of specifc grid as the validation being performed for multiple grids
    validateSerializedGroupCreationRow(fieldName, rowData, args, gridInfoObj) {
        this.getStepsInfoForGroupOpCodeAndWoSpecific(fieldName, args).then(() => {
            this.validateSerializedGroupCreationGridFieldsEntry(fieldName, rowData, args.value, gridInfoObj).then(failObj => {
                this.actionAfterValidatingGroupCreationGridFields(failObj, fieldName, args.value, args.previousValue, gridInfoObj);
            });
        });
    }

    actionAfterValidatingGroupCreationGridFields(failObj, fieldVerified, fieldValue, previousFielValue, gridInfoObj) {
        if (failObj) {
            this.takeValidationFailMeasurementsForSerializedGroupRow(failObj, fieldVerified, previousFielValue, gridInfoObj);
        } else {
            this.takeValidationPassMeasurementsForSerialziedGroupRow(fieldVerified, fieldValue, gridInfoObj);
        }
    }

    takeValidationPassMeasurementsForSerialziedGroupRow(fieldVerified, fieldValue, gridInfoObj) {
        gridInfoObj.selectedRow[fieldVerified] = fieldValue.toUpperCase();
        if (fieldVerified == 'workOrder') {
            if (gridInfoObj.container == 'sfeSerialListingForGroupCreationGridContainer') {
                this.domain.focusWorkOrderCell = false;
                this.domain.focusSerialNumberCell = true;
            } else {
                this.domain.focusWoTabWoCell = false;
                this.domain.focusWoTabSerialCell = true;
            }
        } else if (fieldVerified == 'stepOrder' || fieldVerified == 'stepOrderSub') {
            this.validateSerialNumberOnStepSubStepPopulation(gridInfoObj);
        }
    }

    takeValidationFailMeasurementsForSerializedGroupRow(failObj, fieldVerified, previousFielValue, gridInfoObj) {
        this.messageDialogBoxService.show(failObj.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            if (failObj.failedField == 'dataSegments') {
                this.initiateDeleteSerializedGroupCreationGridRow(gridInfoObj, true);
            } else {
                gridInfoObj.selectedRow[fieldVerified] = previousFielValue;
            }
        });
    }

    validateSerialNumberOnStepSubStepPopulation(gridInfoObj) {
        if (this.isNullOrEmpty(gridInfoObj.selectedRow.stepOrder) || this.isNullOrEmpty(gridInfoObj.selectedRow.stepOrderSub) || this.isNullOrEmpty(gridInfoObj.selectedRow.serialNumber)) {
            getGridInstance(gridInfoObj.container).selectRows(gridInfoObj.selectedRow, false);
            return;
        } else {
            this.takeActionOnSerialNumberValueGrpCreationGrid(gridInfoObj.selectedRow, gridInfoObj.selectedRow.serialNumber, gridInfoObj);
        }
    }

    //selectedRow is the snapshot of row data from grid that are currently being updated and not finalised
    validateSerializedGroupCreationGridFieldsEntry(fieldToBeVerified, selectedRow, fieldValue, gridInfoObj) {
        let deferred = this.$q.defer();
        //this is the last stable version of this row
        let currentSelectedRow = gridInfoObj.selectedRow;
        let failureMessage = this.getVariMessage("THE_WORK_ORDER_ENTERED_DOES_NOT_EXIST_ON_THE_ROUTING_WITH_AN_OPEN_OPERATION_STATUS");
        let validationFailObj = {
            "message":     failureMessage,
            "failedField": fieldToBeVerified
        };
        if (this.isNullOrEmpty(this.domain.validStepsCandidateForGroupCreate) || this.domain.validStepsCandidateForGroupCreate.length == 0) {
            deferred.resolve(validationFailObj);
            return deferred.promise;
        }
        let recordFound = null;
        if (fieldToBeVerified == 'workOrder') {
            recordFound = this.domain.validStepsCandidateForGroupCreate.filter(record =>
                record.workOrder == fieldValue);

            let lessSerialValidationFailureMessage = this.validateLessSerialNumberInWorkOrderForGroupManagement(fieldValue,
                this.domain.groupCreationStepsCandidateDetailInfo);
            if (!this.isNullOrEmpty(lessSerialValidationFailureMessage)) {
                validationFailObj.message = lessSerialValidationFailureMessage;
                deferred.resolve(validationFailObj);
                return deferred.promise;
            }

            if (recordFound && recordFound.length == 1) {
                currentSelectedRow.stepOrder = recordFound[0].stepOrder;
                currentSelectedRow.stepOrderSub = recordFound[0].stepOrderSub;
                currentSelectedRow.operationCode = this.domain.selectedOperationRecordForGroupCreation.operationCode;
                currentSelectedRow.operationDesc = this.domain.selectedOperationRecordForGroupCreation.operationDesc;
            } else if (recordFound && recordFound.length > 1) {
                this.serialGroupStepSelectGridContainer = 'serialGroupStepSelectGridContainer';
                this.serialGroupStepSelectGridGenericName = 'serialGroupSelectGridGenericName';
                this.serialGroupStepSelectGridConfig = this.getSerialGroupStepSelectGridConfig();
                this.serialGroupStepSelectGridData = angular.copy(recordFound);
                angular.element('#serialGroupStepSelectModal').modal('show');
            }
        } else if (fieldToBeVerified == 'stepOrder' || fieldToBeVerified == 'stepOrderSub') {
            if (this.isNullOrEmpty(selectedRow.workOrder)) {
                deferred.resolve(validationFailObj);
                return deferred.promise;
            }
            let stepOrder = fieldToBeVerified == 'stepOrder' ? fieldValue : selectedRow.stepOrder;
            let stepOrderSub = fieldToBeVerified == 'stepOrderSub' ? fieldValue : selectedRow.stepOrderSub;
            recordFound = this.domain.validStepsCandidateForGroupCreate.filter(record =>
                record.workOrder == selectedRow.workOrder
                && record.operationCode == this.domain.selectedOperationRecordForGroupCreation.operationCode
                && record.stepOrder == stepOrder
                && record.stepOrderSub == stepOrderSub);
        }
        if ((recordFound && recordFound.length > 0 && fieldToBeVerified != 'workOrder') || (recordFound && recordFound.length == 1)) {
            this.prepareAndPerformDataSegmentListingValidation(this.domain.woOpStepToDataSegmentListMap, currentSelectedRow, recordFound[0], gridInfoObj).then(message => {
                if (!this.isNullOrEmpty(message)) {
                    deferred.resolve({
                        "message":     message,
                        "failedField": 'dataSegments'
                    });
                }
                deferred.resolve(null);
            });
        } else {
            if (!recordFound || recordFound.length == 0) {
                deferred.resolve(validationFailObj);
            }
        }
        return deferred.promise;
    }

    getSerialGroupStepSelectGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSerialGroupStepSelectGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.serialGroupStepSelectGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.serialGroupStepSelectModalOkClicked();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    serialGroupStepSelectModalOkClicked() {
        angular.element('#serialGroupStepSelectModal').modal('hide');

        var groupCreationDataGrid = getGridInstance(this.domain.sfeSerialListingForGroupCreationGridContainer);
        var groupCreationkeys = groupCreationDataGrid.getSelectedRowKeys();
        var stepSelectDataGrid = getGridInstance(this.serialGroupStepSelectGridContainer);
        var stepSelectkeys = stepSelectDataGrid.getSelectedRowKeys();

        if (groupCreationkeys && groupCreationkeys.length == 1 && stepSelectkeys && stepSelectkeys.length == 1) {
            let newValue = angular.copy(stepSelectkeys[0].workOrder);
            let previousValue = angular.copy(groupCreationkeys[0].workOrder);

            groupCreationkeys[0].stepOrder = stepSelectkeys[0].stepOrder;
            groupCreationkeys[0].stepOrderSub = stepSelectkeys[0].stepOrderSub;
            groupCreationkeys[0].operationCode = this.domain.selectedOperationRecordForGroupCreation.operationCode;
            groupCreationkeys[0].operationDesc = this.domain.selectedOperationRecordForGroupCreation.operationDesc;

            let gridInfoObj = {
                "selectedRow": this.domain.currentSelectedSerialListingForGroupCreationRow,
                "selectedIdx": this.domain.currentSelectedSerailListingForGroupCreationIdx,
                "container":   this.domain.sfeSerialListingForGroupCreationGridContainer,
                "gridData":    this.domain.sfeSerialListingForGroupCreationGridData
            };

            this.prepareAndPerformDataSegmentListingValidation(this.domain.woOpStepToDataSegmentListMap, groupCreationkeys[0], stepSelectkeys[0], gridInfoObj).then(message => {
                let failObj = null;
                if (!this.isNullOrEmpty(message)) {
                    failObj = {
                        "message":     message,
                        "failedField": 'dataSegments'
                    };
                }
                this.actionAfterValidatingGroupCreationGridFields(failObj, 'workOrder', newValue, previousValue, gridInfoObj);
            });
        }
    }

    getSerialGroupStepSelectGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.STEP_ORDER_SUB
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang.OPERATION_CODE_DESCRIPTION
            },
        ];
        return columns;
    }

    prepareAndPerformDataSegmentListingValidation(opStepToDataSegmentListingMap, currentSelectedRow, stepCandidate, gridInfoObj) {
        let deferred = this.$q.defer();
        let currentSerializedRowIndex = gridInfoObj.selectedIdx;
        let gridData = gridInfoObj.gridData;
        let workOrderData = this.findWorkOrderSpecificGroupStepCandidate(stepCandidate.workOrder).map(detailInfo => detailInfo.workOrder);
        let opStepObj = {
            "operationStep": stepCandidate,
            "workOrder":     workOrderData[0],
            "operationCode": this.domain.selectedOperationRecordForGroupCreation
        };
        this.validateDataSegmentListingForSerializedGroupCreation(opStepToDataSegmentListingMap, opStepObj,
            currentSerializedRowIndex > 0 ? gridData[currentSerializedRowIndex - 1].dataSegments : null).then(validationResult => {
            if (validationResult.success) {
                currentSelectedRow.dataSegments = validationResult.dataSegments;
                deferred.resolve(null);
            } else {
                deferred.resolve(validationResult.message);
            }
        });
        return deferred.promise;
    }

    validateDataSegmentListingForSerializedGroupCreation(opStepToDataSegmentListingMap, opStepObj, previousListing) {
        let deferred = this.$q.defer();
        this.findDataSegmentListingForOpStep(opStepToDataSegmentListingMap, opStepObj).then(currentDataSegmentListing => {
            if (previousListing && previousListing != currentDataSegmentListing) {
                let message = this.getVariMessage("THE_WORK_ORDER_SERIAL_NUMBER_HAS_DATA_SEGMENTS_THAT_DO_NOT_MATCH_THE_PREVIOUS_ENTRY_FOR_THE_GROUP");
                message = message.replace("%1%", currentDataSegmentListing);
                message = message.replace("%2%", previousListing);
                deferred.resolve({
                    "success": false,
                    "message": message
                });
            } else {
                deferred.resolve({
                    "success":      true,
                    "dataSegments": currentDataSegmentListing
                });
            }
        });
        return deferred.promise;
    }

    findDataSegmentListingForOpStep(opStepToDataSegmentListingMap, opStepObj) {
        let deferred = this.$q.defer();
        let keyForOpStep = this.formUniqueKeyForSpecificOpStep(opStepObj.operationStep);
        if (this.objectIsEmpty(opStepToDataSegmentListingMap) || this.isNullOrEmpty(opStepToDataSegmentListingMap[keyForOpStep])) {
            this.fetchCustomDataSegmentsFromBothOpAndSpecInst(opStepObj).then(dataSegmentListing => {
                opStepToDataSegmentListingMap[keyForOpStep] = dataSegmentListing;
                deferred.resolve(dataSegmentListing);
            });
        } else {
            deferred.resolve(opStepToDataSegmentListingMap[keyForOpStep]);
        }
        return deferred.promise;
    }

    fetchCustomDataSegmentsFromBothOpAndSpecInst(opStepObj) {
        let operationStepData = opStepObj.operationStep;
        let workOrderData = opStepObj.workOrder;
        let operationData = opStepObj.operationCode;
        let params = this.populateParamsForFechingCustomElementsFromOpAndSpecInst(operationStepData, workOrderData, operationData);
        return this.dataService.getCustomElementsFromBothOpAndSpecInst(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    return "";
                });
            } else if (data.data.customElementsFromOpAndSpecInst.length > 0) {
                return this.getDataSegmentListingString(data.data.customElementsFromOpAndSpecInst);
            } else {
                return "";
            }
        });
    }

    populateParamsForFechingCustomElementsFromOpAndSpecInst(operationStepData, workOrderData, operationData) {
        return {
            "operationCode":        operationStepData.operationCode,
            "opcodeRevision":       operationStepData.opcodeRevision,
            "partNumber":           workOrderData.partNumber,
            "partRevision":         workOrderData.partRevision,
            "workOrder":            operationStepData.workOrder,
            "stepOrder":            operationStepData.stepOrder,
            "subStepOrder":         operationStepData.stepOrderSub,
            "routeCode":            workOrderData.templateRouteCodeUsed,
            "routeNumber":          workOrderData.templateRouteNumberUsed,
            "businessUnit":         this.userData.businessUnit,
            'planNumber':           operationStepData.planNumber,
            'planRevision':         operationStepData.planRevision,
            //this is for feching spec inst custom data
            'isFromSFEInstruction': true,
            'gOperationPk':         operationData.goperationPk,
        };
    }

    getDataSegmentListingString(customElementsList) {
        let segmentNames = customElementsList.map(customElement => customElement.label);
        segmentNames.sort();
        return segmentNames.toString();
    }

    addAdditionalInfoForValidSerializedGroupCreateRow(rowData) {
        let stepSpecificInfo = this.findSpecificStepFromAllCandidates(rowData);
        if (stepSpecificInfo) {
            rowData.minStepSn = stepSpecificInfo.minStepSn;
            //populate serial to serialPk map
            let gSerialRecord = stepSpecificInfo.gSerialAssignList.find(serialRecord => serialRecord.serialnum == rowData.serialNumber || serialRecord.serialnum == rowData.serialNum);
            let serialNum = "";
            if (rowData.serialNumber) {
                serialNum = rowData.serialNumber;
            } else {
                serialNum = rowData.serialNum;
            }
            this.domain.serialNumToSerialPkForGroupCreation[serialNum] = gSerialRecord.gserialAssignPk;
        }
    }

    takeActionOnSerialNumberValueGrpCreationGrid(rowData, changedSerialValue, gridInfoObj) {
        this.validateSerialNumberForSerializedGroupCreation(rowData, changedSerialValue, gridInfoObj).then(errorObj => {
            if (errorObj) {
                if (errorObj.deleteRow) {
                    this.initiateDeleteSerializedGroupCreationGridRow(gridInfoObj, true);
                } else {
                    this.domain.currentSelectedSerialListingForGroupCreationRow.serialNumber = changedSerialValue;
                    getGridInstance(this.domain.sfeSerialListingForGroupCreationGridContainer).selectRows(this.domain.currentSelectedSerialListingForGroupCreationRow, false);
                }
            } else {
                this.serializedGroupGridSerialNumberValidationPassAction(changedSerialValue, gridInfoObj);
            }
        });
    }

    serializedGroupGridSerialNumberValidationPassAction(changedSerialValue, gridInfoObj) {
        if (gridInfoObj.container == 'sfeSerialListingForGroupCreationGridContainer') {
            gridInfoObj.selectedRow.serialNumber = changedSerialValue;
            this.addAdditionalInfoForValidSerializedGroupCreateRow(gridInfoObj.selectedRow);
            this.addNewSerializedGroupCreationRow();
        } else {
            gridInfoObj.selectedRow.serialNum = changedSerialValue;
            this.addAdditionalInfoForValidSerializedGroupCreateRow(gridInfoObj.selectedRow);
            this.addNewRowUnderAGroup();
        }
    }

    validateSerialNumberForSerializedGroupCreation(selectedRow, serialEntered, gridInfoObj) {
        var deferred = this.$q.defer();
        let errorObj = {
            "deleteRow": true
        };
        let failureMessage = this.getVariMessage("PLEASE_ENTER_A_WORK_ORDER_SERIAL_NUMBER_COMBINATION");

        //Validate whether this seial is a valid serial under the wo and not already completed
        let stepSpecificCandidate = this.findSpecificStepFromAllCandidates(selectedRow);
        if (this.objectIsEmpty(stepSpecificCandidate) || !stepSpecificCandidate.serializedWorkOrder
            || !stepSpecificCandidate.gSerialUnassigned || stepSpecificCandidate.gSerialUnassigned.length == 0) {
            this.showValidationMsgForSerialNumberField(failureMessage);
            deferred.resolve(errorObj);
            return deferred.promise;
        }

        //Chcek if there are any open serials that are already not assigned to a group
        let availableSerials = angular.copy(stepSpecificCandidate.gSerialUnassigned);
        if (stepSpecificCandidate.existingGroupsForSerials && stepSpecificCandidate.existingGroupsForSerials.length > 0) {
            let assignedSerialsInGroup = stepSpecificCandidate.existingGroupsForSerials.map(woGroup => woGroup.serialNum);
            availableSerials = stepSpecificCandidate.gSerialUnassigned.filter(serialNum => !assignedSerialsInGroup.includes(serialNum));
            if (!availableSerials || availableSerials.length == 0 || (stepSpecificCandidate.gSerialUnassigned.includes(serialEntered) && !availableSerials.includes(serialEntered))) {
                this.showValidationMsgForSerialNumberField(this.getVariMessage("SERIAL_ALREADY_ASSIGNED_TO_GROUP"));
                deferred.resolve(errorObj);
                return deferred.promise;
            }
        }

        if (!availableSerials.includes(serialEntered)) {
            this.showValidationMsgForSerialNumberField(failureMessage);
            deferred.resolve(errorObj);
            return deferred.promise;
        }

        if (this.isNullOrEmpty(selectedRow.stepOrder) || this.isNullOrEmpty(selectedRow.stepOrderSub) || this.isNullOrEmpty(selectedRow.workOrder)) {
            this.showValidationMsgForSerialNumberField(failureMessage);
            errorObj.deleteRow = false;
            deferred.resolve(errorObj);
            return deferred.promise;
        }

        //check for duplicate rows
        if (gridInfoObj.gridData && gridInfoObj.gridData.length > 0) {
            let idx = 0;
            let alreadyHaveThisCombination = false;
            gridInfoObj.gridData.forEach(serializedGroupRow => {
                let { workOrder, serialNumber, stepOrder, stepOrderSub, serialNum } = serializedGroupRow;
                if (idx != this.domain.currentSelectedSerailListingForGroupCreationIdx
                    && workOrder == gridInfoObj.selectedRow.workOrder
                    && (serialNumber == serialEntered || serialNum == serialEntered)
                    && stepOrder == gridInfoObj.selectedRow.stepOrder
                    && stepOrderSub == gridInfoObj.selectedRow.stepOrderSub) {
                    alreadyHaveThisCombination = true;
                }
            });
            if (alreadyHaveThisCombination) {
                this.showValidationMsgForSerialNumberField(this.getVariMessage("DUPLICATE_WORK_ORDER_SERIAL_NUMBER_COMBINATION"));
                deferred.resolve(errorObj);
                return deferred.promise;
            }
            idx += 1;
        }

        //Serial completion validation, requiremnt no WR-TWJ-2038-JMW-0002.15
        let groupMangementInfo = {
            "workOrder":                stepSpecificCandidate.workOrderOperationStep.workOrder,
            "operationCode":            stepSpecificCandidate.workOrderOperationStep.operationCode,
            "stepOrder":                stepSpecificCandidate.workOrderOperationStep.stepOrder,
            "stepOrderSub":             stepSpecificCandidate.workOrderOperationStep.stepOrderSub,
            "gworkOrderOperStepsPk":    stepSpecificCandidate.workOrderOperationStep.gworkOrderOperStepsPk,
            "allOpStepsForWo":          stepSpecificCandidate.allStepsInWo,
            "preventIfPriorIncomplete": this.domain.selectedOperationRecordForGroupCreation.preventIfPriorIncomplete
        };
        let serialList = [
            {
                "serialnum": serialEntered
            }
        ];
        this.prevalidate(serialList, false, groupMangementInfo).then(() => {
            if (!this.objectIsEmpty(this.domain.failedOpSerialNumbers)) {
                this.showValidationMsgForSerialNumberField(this.getVariMessage("WARN_PREVENT_PRIOR_SERIALIZED_SIMPLE"));
                errorObj.deleteRow = true;
                deferred.resolve(errorObj);
            } else if (!this.objectIsEmpty(this.domain.openNcSerialNumbers)) {
                if (this.domain.selectedOperationRecordForGroupCreation.warnOfOpenNc == 'T') {
                    let message = this.getVariMessage("WARN_MSG_WHEN_OPEN_NC").replace("%1%", this.domain.openNcSerialNumbers.toString());
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                deferred.resolve(null);
                            } else {
                                deferred.resolve(errorObj);
                            }
                        });
                } else if (this.domain.selectedOperationRecordForGroupCreation.allowProWOpennc == 'F') {
                    let message = this.getVariMessage("ALLOW_PROCESS_WHEN_OPEN_NC_MSG").replace("%1%", this.domain.openNcSerialNumbers.toString());
                    this.showValidationMsgForSerialNumberField(message);
                    deferred.resolve(errorObj);
                }
            } else {
                deferred.resolve(null);
            }
        });

        return deferred.promise;
    }

    showValidationMsgForSerialNumberField(message) {
        this.focusId = "";
        this.domain.warningMessage = message;
        angular.element('#sfeWarningMsgWithDomainMessage').modal('show');
    }

    findSpecificStepFromAllCandidates(selectedRow) {
        let stepSpecificCandidate = this.domain.groupCreationStepsCandidateDetailInfo.find(record =>
            record.workOrderOperationStep.workOrder == selectedRow.workOrder
            && record.workOrderOperationStep.operationCode == this.domain.selectedOperationRecordForGroupCreation.operationCode
            && record.workOrderOperationStep.stepOrder == selectedRow.stepOrder
            && record.workOrderOperationStep.stepOrderSub == selectedRow.stepOrderSub);
        return stepSpecificCandidate;
    }

    createSfeWorkOrderGroupsBySelectingSerialNum() {
        angular.element('#createGroupModal').modal('hide');
        this.initializeOrResetSerializedGroupcreationValues();
        this.domain.sfeSerialListingForGroupCreationGridConfig = this.getSerialListingForGroupCreationGridConfig(this);
        this.domain.rowIdentifierForGroupCreationRow = 0;
        angular.element('#createGroupBySelectSerialModal').modal('show');
        this.verifyAndPrePopulateOpCodeOnSerialGroupCreatePrompt();
    }

    verifyAndPrePopulateOpCodeOnSerialGroupCreatePrompt() {
        let operationCode = lodash.get(this, "domain.currentOperationInfo.woOperationStepRecord.operationCode", null);
        if (!this.isNullOrEmpty(operationCode)) {
            this.domain.opCodeForGroup = operationCode;
            this.validateOpCodeAndFetchStepsListForGroupCreation(operationCode, true);
        }
    }

    initializeOrResetSerializedGroupcreationValues() {
        this.domain.sfeSerialListingForGroupCreationGridData = [];
        this.domain.currentSelectedSerialListingForGroupCreationRow = {};
        this.domain.currentSelectedSerailListingForGroupCreationIdx = -1;
        this.domain.validStepsCandidateForGroupCreate = [];
        this.domain.groupCreationStepsCandidateDetailInfo = [];
        this.domain.selectedOperationRecordForGroupCreation =  {};
        this.domain.serialNumToSerialPkForGroupCreation = {};
        this.domain.opCodeForGroup = "";
        this.domain.lastEditedSerializedGridCell = "";
        this.domain.serializedGroupOpVerified = false;
        this.domain.woOpStepToDataSegmentListMap = {};
        /**
         * This flag (this.domain.isStepInfoListForGroupCreationWoSpecific) is to check whether we need to lazy load the validation related data for a specific Work Order or not.
         * If false: the verifyOpCodeAndFetchValidStepsListForGroupCreation method has already retrieved all the necessary validation related data for all the Op Steps
         * and we don't need to lazy load validation data for specific work order.
        */
        this.domain.isStepInfoListForGroupCreationWoSpecific = true;
    }

    cancelSerializedGroupCreation() {
        this.messageDialogBoxService.show(this.getVariMessage('ALL_DATA_IN_THE_GRID_WILL_BE_REMOVED_AND_THE_GROUP_CREATION_WILL_BE_CANCELLED_DO_YOU_WISH_TO_CONTINUE'),
            this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                angular.element('#createGroupBySelectSerialModal').modal('hide');
                this.initializeOrResetSerializedGroupcreationValues();
            }
        });
    }

    verifyOpCodeAndFetchValidStepsListForGroupCreation(operationCode, skipSwowingInvalidMessage) {
        let deferred = this.$q.defer();

        if (this.domain.serializedGroupOpVerified) {
            deferred.resolve();
            return deferred.promise;
        }
        if (this.isNullOrEmpty(operationCode)) {
            deferred.resolve();
            return deferred.promise;
        }
        this.domain.serializedGroupOpVerified = true;
        let params = {
            "operationCode": operationCode,
            "businessUnit":  this.userData.businessUnit
        };
        this.dataService.verifyOpAndGetStepsListForGroupCreation(params).then(data => {
            let message = data.data.message;
            if (message) {
                this.manageValidationFailureForGroupManagementCreationOpCode(message, skipSwowingInvalidMessage, deferred);
            } else if (data.data.stepsInfoList && data.data.stepsInfoList.length > 0) {
                this.domain.isStepInfoListForGroupCreationWoSpecific = false;
                this.setValuesForGroupManagementCreation(data.data);
                deferred.resolve();
            }
        });
        return deferred.promise;
    }

    manageValidationFailureForGroupManagementCreationOpCode(warningMessage, skipShowingInvalidMessage, deferred) {
        this.domain.serializedGroupOpVerified = false;
        if (warningMessage == "PLEASE_ENTER_A_VALID_OPERATION_CODE_THAT_ALLOWS_GROUP_OPERATION_COMPLETION") {
            if (skipShowingInvalidMessage) {
                //If the flag is on, we are not gonna show the message but take necessary action
                this.takeActionForInvalidGroupManagementCreationOpCode();
                deferred.resolve();
            } else {
                this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.takeActionForInvalidGroupManagementCreationOpCode();
                    deferred.resolve();
                });
            }
        } else {
            //For any other failure or exception
            this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                deferred.resolve();
            });
        }
    }

    takeActionForInvalidGroupManagementCreationOpCode() {
        this.domain.opCodeForGroup = "";
        angular.element('#createGroupBySerialOpCode').focus();
    }

    opCodeForGroupCreationChange() {
        this.domain.serializedGroupOpVerified = true;
        if (this.domain.sfeSerialListingForGroupCreationGridData.length == 1) {
            if (this.checkForEmptySerializedGroupRow(this.domain.sfeSerialListingForGroupCreationGridData[0])) {
                this.domain.sfeSerialListingForGroupCreationGridData = [];
                this.domain.serializedGroupOpVerified = false;
            }
        } else if (this.domain.sfeSerialListingForGroupCreationGridData.length == 0) {
            this.domain.serializedGroupOpVerified = false;
        }
    }

    addNewSerializedGroupCreationRow() {
        let emptyRow = {
            "workOrder":    "",
            "serialNumber": "",
            "stepOrder":    "",
            "stepOrderSub": "",
            "identifier":   this.domain.rowIdentifierForGroupCreationRow
        };
        this.domain.sfeSerialListingForGroupCreationGridData.push(emptyRow);
        this.domain.rowIdentifierForGroupCreationRow += 1;
        this.domain.currentSelectedSerailListingForGroupCreationIdx = this.domain.sfeSerialListingForGroupCreationGridData.length - 1;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        this.domain.focusWorkOrderCell = true;
        this.domain.newRowWoCellFocusCount = 0;
        let dataGrid = getGridInstance(this.domain.sfeSerialListingForGroupCreationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSerialListingForGroupCreationRow, false);
        dataGrid.refresh();
    }

    deleteSerializedGroupCreationRow(datagrid, rowKeys, gridInfoObj) {
        let index = gridInfoObj.gridData.indexOf(rowKeys[0]);
        gridInfoObj.gridData.splice(index, 1);
        if (index > 0) {
            index -= 1;
            datagrid.selectRowsByIndexes([ index ]);
            if (gridInfoObj.container == 'sfeGroupManagementWoGridContainer') {
                this.domain.newGroupRowCount -= 1;
                if (this.domain.newGroupRowCount == 0) {
                    this.domain.allowGroupManagementWoGridCellEdit = false;
                }
            }
        }
    }

    initiateDeleteSerializedGroupCreationGridRow(gridInfoObj, deleteDueToValidationFail) {
        let dataGrid = getGridInstance(gridInfoObj.container);
        let rowKeys = dataGrid.getSelectedRowKeys();
        if (rowKeys && rowKeys.length > 0) {
            if (deleteDueToValidationFail) {
                this.deleteSerializedGroupCreationRow(dataGrid, rowKeys, gridInfoObj);
            } else {
                let warningMsg = this.vari[0].DELETE_RECORD_CONFIRM;
                this.messageDialogBoxService.show(warningMsg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.deleteSerializedGroupCreationRow(dataGrid, rowKeys, gridInfoObj);
                    }
                });
            }
        }
    }

    disableDeleteSerializedGroupCreateRow() {
        return !this.domain.sfeSerialListingForGroupCreationGridData
        || this.domain.sfeSerialListingForGroupCreationGridData.length == 0
        || this.objectIsEmpty(this.domain.currentSelectedSerialListingForGroupCreationRow);
    }

    openGroupCreationOptionPrompt() {
        angular.element('#groupManagementModal').modal('hide');
        angular.element('#createGroupModal').modal('show');
    }

    serializedGroupCreateOpCodeBarCodeEvent(keyEvent) {
        if (keyEvent.keyCode == 13) {
            this.validateOpCodeAndFetchStepsListForGroupCreation(this.domain.opCodeForGroup);
        }
    }

    addNewRowUnderAGroup() {
        this.domain.allowGroupManagementWoGridCellEdit = true;
        let newGroupRow = {
            "groupNumber":   this.domain.selectedGroupManagementWoTabListingRow.groupNumber,
            "groupQuantity": 1,
            "isNew":         true
        };
        this.domain.groupManagementWoGridData.push(newGroupRow);
        this.domain.focusWoTabWoCell = true;
        this.domain.woTabWoCellFocusCount = 0;
        this.domain.newGroupRowCount += 1;
        this.domain.groupManagementWoTabListingSelectedIdx = this.domain.groupManagementWoGridData.length - 1;
        this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[this.domain.groupManagementWoTabListingSelectedIdx];
        let dataGrid = getGridInstance(this.domain.sfeGroupManagementWoGridContainer);
        dataGrid.refresh();
        dataGrid.selectRowsByIndexes(this.domain.groupManagementWoTabListingSelectedIdx);
    }

    cancelGroupMangementWoGridChanges() {
        this.domain.allowGroupManagementWoGridCellEdit = false;
        this.domain.groupManagementWoGridData = this.domain.groupManagementWoGridData.filter(woGridRow => !woGridRow.isNew);
        this.domain.selectedGroupManagementWoTabListingRow = this.domain.groupManagementWoGridData[0];
        this.domain.groupManagementWoTabListingSelectedIdx = 0;
        let dataGrid = getGridInstance(this.domain.sfeGroupManagementWoGridContainer);
        dataGrid.selectRows(this.domain.selectedGroupManagementWoTabListingRow, false);
    }

    disableNavBackInSerializedGroupCreate() {
        return !this.domain.sfeSerialListingForGroupCreationGridData || this.domain.sfeSerialListingForGroupCreationGridData.length == 0
            || this.domain.currentSelectedSerailListingForGroupCreationIdx == 0;
    }

    disableNavForwardInSerializedGroupCreate() {
        return !this.domain.sfeSerialListingForGroupCreationGridData || this.domain.sfeSerialListingForGroupCreationGridData.length == 0
            || this.domain.currentSelectedSerailListingForGroupCreationIdx == this.domain.sfeSerialListingForGroupCreationGridData.length - 1;
    }

    navForwardInSerializedGroupCreate() {
        this.domain.currentSelectedSerailListingForGroupCreationIdx = this.domain.currentSelectedSerailListingForGroupCreationIdx + 1;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        let dataGrid = getGridInstance(this.domain.sfeSerialListingForGroupCreationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSerialListingForGroupCreationRow, false);
    }

    navBackInSerializedGroupCreate() {
        this.domain.currentSelectedSerailListingForGroupCreationIdx = this.domain.currentSelectedSerailListingForGroupCreationIdx - 1;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        let dataGrid = getGridInstance(this.domain.sfeSerialListingForGroupCreationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSerialListingForGroupCreationRow, false);
    }

    navToFirstInSerializedGroupCreate() {
        this.domain.currentSelectedSerailListingForGroupCreationIdx = 0;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        let dataGrid = getGridInstance(this.domain.sfeSerialListingForGroupCreationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSerialListingForGroupCreationRow, false);
    }

    navToLastInSerializedGroupCreate() {
        this.domain.currentSelectedSerailListingForGroupCreationIdx = this.domain.sfeSerialListingForGroupCreationGridData.length - 1;
        this.domain.currentSelectedSerialListingForGroupCreationRow = this.domain.sfeSerialListingForGroupCreationGridData[this.domain.currentSelectedSerailListingForGroupCreationIdx];
        let dataGrid = getGridInstance(this.domain.sfeSerialListingForGroupCreationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSerialListingForGroupCreationRow, false);
    }

    validateSerializedGroupCreateRowEntries(enteredRows) {
        let allValueInsertedProperly = true;
        enteredRows.forEach(serializedGroupRow => {
            if (this.checkForEmptySerializedGroupRow(serializedGroupRow)) {
                let idx = enteredRows.indexOf(serializedGroupRow);
                enteredRows.splice(idx, 1);
            } else if (this.isNullOrEmpty(serializedGroupRow.workOrder)
                || (this.isNullOrEmpty(serializedGroupRow.serialNumber) && this.isNullOrEmpty(serializedGroupRow.serialNum))
                || this.isNullOrEmpty(serializedGroupRow.stepOrder) || this.isNullOrEmpty(serializedGroupRow.stepOrderSub)) {
                allValueInsertedProperly = false;
            }
        });
        return allValueInsertedProperly;
    }

    checkForEmptySerializedGroupRow(dataRow) {
        return this.isNullOrEmpty(dataRow.workOrder) && this.isNullOrEmpty(dataRow.serialNmber)
            && this.isNullOrEmpty(dataRow.stepOrder) && this.isNullOrEmpty(dataRow.stepOrderSub)
            && this.isNullOrEmpty(dataRow.serialNum);
    }

    disableSerializedGroupCreateOk() {
        return !(this.domain.sfeSerialListingForGroupCreationGridData && this.domain.sfeSerialListingForGroupCreationGridData.length > 0);
    }

    validateNcWorkFlowHoldStatus(groupManagementInfo, serialNumberList) {
        let deferred = this.$q.defer();
        if (!serialNumberList || serialNumberList.length == 0) {
            deferred.resolve();
        } else {
            let params = {
                "workOrder":     !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrder : this.domain.selectedWorkOrderData.workOrder,
                "operationCode": !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.operationCode : this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":     !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrder : this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":  !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepOrderSub : this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "controlMfg":    !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.opControlManufacturing : this.domain.currentOperationInfo.woOperationStepRecord.opControlManufacturing,
                "serialList":    serialNumberList,
                "moduleType":    "SFE",
                "businessUnit":  this.userData.businessUnit
            };
            this.formLoaded.ncWorkFlowHoldStatus = true;
            setTimeout(() => {
                openNcWorkflowHoldStatusPrompt(this, params, deferred);
            }, 0);
        }
        return deferred.promise;
    }

    ncWorkFlowHoldStatusPromptOkClicked() {
        this.timeout(() => {
            this.formLoaded.ncWorkFlowHoldStatus = false;
        }, 0);
    }

    unconfirmLowerLevel(lowerLevel) {
        lowerLevel.qaConfirmed = 'F';
        lowerLevel.whoQaConfirmed = null;
        lowerLevel.dateQaConfirmed = null;
    }

    witnessModalTabChange(event, tabId) {
        if (tabId == 'witnessHistory') {
            this.getWitnessTransQuantityWithLoginIdDetails();
        } else if (tabId == 'witnessAuthenticate') {
            $("#witnessLoginId").trigger("focus");
        }
        openTab(event, tabId);
    }

    witnessHistClickOk(event) {
        angular.element("#witnessModal").modal("hide");
        openTab(event, 'witnessAuthenticate');
    }

    getWitnessHistConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.shopFloorExecutionService.getWitnessHistListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( self.witnessHistContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( (keys.length == 0 || self.forceSelectFirstRow) && self.witnessHistGridData && self.witnessHistGridData.length > 0 ) {
                e.component.selectRowsByIndexes( 0 );
                self.forceSelectFirstRow = false;
                let rowdata = e.component.getSelectedRowsData( 0 )[0];
                if ( rowdata ) {
                    self.loadMemoText ( rowdata, self );
                    self.witnessHistCommentAttachSettings.attachmentGrp = rowdata.attachmentGrp || 0;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.loadMemoText (  e.data, self );
                self.witnessHistCommentAttachSettings.attachmentGrp = e.data.attachmentGrp || 0;
            }
        };
        return gridConfig;
    }

    reverseOperationStatus(warrningMessage) {
        this.messageDialogBoxService.show(warrningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.shopFloorExecutionService.reverseOperationStatus(this.getWorkOrderStep()).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.disableReverseFunction = true;
                        this.domain.currentOperationInfo.woOperationStepRecord.operationStatus = data.reversedOperationStatus;
                        if (data.reversedOperationStatus == "S") {
                            this.domain.currentOperationInfo.woOperationStepRecord.isStepReversedFromComplete = "T";
                        }
                        if (data.reversedOperationStatus == "W") {
                            this.domain.currentOperationInfo.woOperationStepRecord.mfgPercentageCmplt = 0;
                        }
                        let dataGrid = getGridInstance(this.domain.sfeOperationQuickGridContainer) ;
                        dataGrid.selectRows(this.domain.currentOperationInfo.woOperationStepRecord.stepSn, false);
                        this.domain.opQuickGridDoNotSelectRow = true;
                        //To refresh batch records and operation record
                        let selectedOperationRow = this.domain.currentOperationInfo.woOperationStepRecord;
                        this.setCurrentOperation(selectedOperationRow, this);
                        this.changeSelectedOpRow(selectedOperationRow);
                    }
                });
            }
        });
    }

    disableReverseFunction() {
        return this.domain.sfeViewOnly || this.objectIsEmpty(this.domain.currentOperationInfo) || this.objectIsEmpty(this.domain.currentOperationInfo.woOperationStepRecord) ||
            this.objectIsEmpty(this.domain.selectedWorkOrderData) || this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData) ||
            this.domain.disableReverseFunction || this.checkingForStatertedOperation() || this.checkingForCompletedOperation() || !this.doesUserHaveSkill();
    }

    checkingForStatertedOperation() {
        if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus !== 'S') {
            return false;
        }
        return !(this.domain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' &&
            this.domain.sfePwAdmin.allowReverseStartedOpStep === 'T'
            && this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg == 0);
    }

    checkingForCompletedOperation() {
        if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus !== 'C') {
            return false;
        }
        return !(this.domain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' &&
            this.domain.sfePwAdmin.allowReverseCompletedOpStep === 'T');
    }

    traceabilityMultipleWorkOrderClicked() {
        const currentWorkOrder = lodash.get(this, "domain.selectedWorkOrderData.workOrder", null);
        const workOrderFindFormParams = {
            "partNumber":                lodash.get(this, "domain.selectedWorkOrderData.partNumber", null),
            "disablePartNumber":         true,
            "partRevision":              lodash.get(this, "domain.selectedWorkOrderData.partRevision", null),
            "disablePartRevision":       true,
            "alternate":                 lodash.get(this, "domain.selectedWorkOrderData.alternate", null),
            "disableAlternate":          true,
            "checkAlternate":            true,
            "excludingWorkOrders":       currentWorkOrder ? [ currentWorkOrder ] : [],
            "excludeClsWorkOrders":      true,
            "projectId":                 lodash.get(this, "domain.selectedWorkOrderData.projectId", null),
            "taskId":                    lodash.get(this, "domain.selectedWorkOrderData.taskId", null),
            "planningGroup":             lodash.get(this, "domain.selectedWorkOrderData.planningGroup", null),
            "warehouse":                 lodash.get(this, "domain.selectedWorkOrderData.warehouse", null),
            "hostOrganization":          lodash.get(this, "domain.selectedWorkOrderData.hostOrganization", null),
            "parametersNeedToBeChecked": [ "projectId", "taskId", "planningGroup", "warehouse", "hostOrganization" ],
        };
        this.formLoaded.workorder = true;
        this.timeout(() => {
            angular.element('#WorkOrderFind').modal('show');
            this.domain.workOrderFindFormContext = this.WORK_ORDER_FIND_FORM_CONTEXT.TRACEABILITY_MULTIPLE_WORK_ORDER;
            openWorkOrderFindForm(this, this.WORK_ORDER_FIND_FORM_CONTEXT.TRACEABILITY_MULTIPLE_WORK_ORDER, null, null, true, workOrderFindFormParams);
        }, 100);
    }

    selectInput(id) {
        this.timeout(() => {
            angular.element('#' + id).select();
        }, 50);
    }

    async handleTraceabilityMultipleWorkOrders(workOrders: WorkOrderFindFormEvent) {
        if (!workOrders) {
            workOrders = [];
        }
        let newWorkOrders = workOrders.filter(woObj => !this.tcWorkOrderMap.has(woObj.workOrder));
        newWorkOrders.forEach(workOrder => {
            this.tcWorkOrderMap.set(workOrder.workOrder, workOrder);
            this.tcMultipleWorkOrders.push(workOrder);
        });
        let oneOrMoreWorkOrderHasOpenTc = newWorkOrders.length == 0 || await this.loadOpenTraceableConfigurationsForWorkOrders(newWorkOrders);
        if (!oneOrMoreWorkOrderHasOpenTc) {
            this.messageDialogBoxService.show(this.getVariMessage("NO_MATCHING_OPEN_TRACEABLE_CONFIGURATION_RECORD_FOUND"), this.enums.MESSAGE_DIALOG_BOX, OK);
        } else {
            this.handleUpdatedTcLowerLevelList();
        }
    }

    /**
     *
     * @param workOrders array of work order object (must have the following properties: workOrder, orderQty)
     * @returns false if none of the work orders has any active open traceable configurations
     * Otherwise will return true
     */
    async loadOpenTraceableConfigurationsForWorkOrders(workOrders) {
        let oneOrMoreWorkOrderHasOpenTc = false;
        for (let workOrder of workOrders) {
            let params = {
                "workOrder":                      workOrder.workOrder,
                "businessUnit":                   this.userData.businessUnit,
                "excludeCompletedConfigurations": true
            };
            const data = await this.tcDetailService.filterTraceableConfiguration(params);
            if (!data.message && data.itemList) {
                const hasTc = data.itemList.filter(item => item && item.lowerConfigurationList && item.lowerConfigurationList.length).length;
                if (hasTc) {
                    this.tcDetailService.updateTcDetailData(data.itemList, this, workOrder, true);
                    this.addCustomElementDataToLowerLevelRecords();
                    this.addCustomElementColumnsToLowerLevelGrid();
                    oneOrMoreWorkOrderHasOpenTc = true;
                }
            }
        }
        return oneOrMoreWorkOrderHasOpenTc;
    }

    //Moving time lapse batch select grid columns to controller
    //so that these can be accessible from instruction tab

    getTimeLapseNonSerializedBatchSelectGridColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'status',
                "caption":   lang.BATCH_STATUS
            },
            {
                "alignment": "center",
                "dataField": 'startDateTime',
                "dataType":  'datetime',
                "caption":   lang.START_DATE_TIME
            },
            {
                "alignment": "center",
                "dataField": 'quantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": "center",
                "dataField": 'batchNumber',
                "caption":   lang.BATCH_NO
            }
        ];
    }

    getTimeLapseSerializedBatchSelectGridColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'status',
                "caption":   lang.BATCH_STATUS
            },
            {
                "alignment": "center",
                "dataField": 'startDateTime',
                "dataType":  'datetime',
                "caption":   lang.START_DATE_TIME
            },
            {
                "alignment": "center",
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'batchNumber',
                "caption":   lang.BATCH_NO
            }
        ];
    }

    serializeDateBeforeUpdatingLowerLevel(lowerLevels) {
        if (lowerLevels && lowerLevels.length > 0) {
            lowerLevels.forEach(lower => {
                lower.shelfLifeExpiration = this.dateToFrmtDateDetailedWithoutAmPm(lower.shelfLifeExpiration);
                lower.shelfLifeWipExpiration = this.dateToFrmtDateDetailedWithoutAmPm(lower.shelfLifeWipExpiration);
            });
        }
    }

    clearScreen() {
        this.setHeaderInfo(null, this);
        this.subMenuDisableAll(this);
        this.setSfeOperationQuickGridData();
        this.domain.clear();
        this.domain.clearDomainForClearScreen();
        this.dataService.setOriginalOperationGridData(this.domain.originalOperationGridData);
        this.dataService.setSelectedWorkOrderData();
        this.dataService.setCurrentOperationInfo();
        let goToState = 'app.shopfloorexecution.sfelist';
        if (this.currentStateName == goToState) {
            this.$state.go(goToState, { 'reload': goToState });
        } else {
            this.$state.go(goToState);
        }
    }

    productIdentReportDisabled() {
        if (!this.domain.selectedWorkOrderData || !this.domain.selectedWorkOrderData.workOrder) {
            return true;
        }
        return false;
    }

    triggerProductIdentReport() {
        let dataGrid = getGridInstance( this.serialNumbersGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();

        this.productIdentReport.barcodeLabelOption = "C";
        this.productIdentReport.pdfType = "M";
        if (selectedRows.length > 0) {
            this.productIdentReport.labelOption = "S";
            this.productIdentReport.optionDisabled = false;
        } else {
            this.productIdentReport.labelOption = "Q";
            this.productIdentReport.optionDisabled = true;
        }
        angular.element('#productIdentReportModal').modal('show');
    }

    prepProductIdentReportFunction () {
        downloadFileFromServer('POST', 'sfeProductIdentReport', this.prepParamsForProductIdentReport());
    }

    // downloadProductIdentReport () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + "sfeProductIdentReport";
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadProductIndentForm( form );

    //     document.body.appendChild( form );

    //     return form;
    // }
    // addFieldsToDownloadProductIndentForm ( form ) {
    //     let params = this.prepParamsForProductIdentReport();

    //     Object.keys( params ).forEach( function ( key ) {
    //         var value = params[key];

    //         var hiddenField = document.createElement( "input" );
    //         hiddenField.setAttribute( "type", "hidden" );
    //         hiddenField.setAttribute( "name", key );
    //         hiddenField.setAttribute( "value", value );

    //         form.appendChild( hiddenField );
    //     } );
    // }

    prepParamsForProductIdentReport () {
        let params = {};
        params.workOrder = this.domain.selectedWorkOrderData.workOrder ? this.domain.selectedWorkOrderData.workOrder : "";
        params.businessUnit = this.domain.selectedWorkOrderData.businessUnit;
        params.partNumber = this.domain.selectedWorkOrderData.partNumber ? this.domain.selectedWorkOrderData.partNumber : "";
        params.barcodeLabelOption = this.productIdentReport.barcodeLabelOption;
        params.labelOption = this.productIdentReport.labelOption;
        params.pdfType = this.productIdentReport.pdfType;
        let dataGrid = getGridInstance( this.serialNumbersGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        var serialList = [];
        for (var i = 0; i < selectedRows.length; i++) {
            serialList.push(selectedRows[i].serialNum);
        }
        params.serialNumbers = serialList;
        return params;
    }

    checkAuthenticationModalEvent(scope = this, event, currentlyFocusedId, modalId) {
        if (event.keyCode == 13) {
            scope.carriageReturnPressed(scope, currentlyFocusedId, modalId);
        } else if (event.keyCode == 9) {
            scope.tabPressed(scope, currentlyFocusedId, modalId);
        }
    }

    carriageReturnPressed(scope = this, id, modalId) {
        let isValidate = false;
        let idsOnCurrentModal = [];
        let currentModalAction = function() {};
        if (modalId === 'supervisorOverride') {
            isValidate = true;
            idsOnCurrentModal = [ "loginIdInput", "passwordInput", "authenticateSupervisor" ];
            currentModalAction = scope.validateSupervisor;
        } else if (modalId === 'witnessAuthenticate') {
            idsOnCurrentModal = [ "witnessLoginId", "witnessPassword", "witnessAuthenticate" ];
            currentModalAction = scope.authWitnessLogin;
        }

        switch (id) {
            case idsOnCurrentModal[0]:
                $("#" + idsOnCurrentModal[1]).trigger("focus");
                break;
            case idsOnCurrentModal[1]:
            case idsOnCurrentModal[2]:
                currentModalAction(scope, isValidate);
                break;
            default:
                $("#" + idsOnCurrentModal[0]).trigger("focus");
                break;
        }
    }

    tabPressed(scope = this, id, modalId) {
        let isValidate = false;
        let idsOnCurrentModal = [];
        let currentModalAction = function() {};
        if (modalId === 'supervisorOverride') {
            isValidate = true;
            idsOnCurrentModal = [ "loginIdInput", "passwordInput", "authenticateSupervisor" ];
            currentModalAction = scope.validateSupervisor;
        } else if (modalId === 'witnessAuthenticate') {
            idsOnCurrentModal = [ "witnessLoginId", "witnessPassword", "witnessAuthenticate" ];
            currentModalAction = scope.authWitnessLogin;
        }

        switch (id) {
            case idsOnCurrentModal[1]:
                break;
            case idsOnCurrentModal[2]:
                currentModalAction(scope, isValidate);
                break;
            default:
                break;
        }
    }

    getDuplicateInventoryWarningGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();  //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getDuplicateInventoryWarningGridConfigColumns(this.vari[0]);

        gridConfig.height = 300;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };

        gridConfig.stateStoring = initGridStateStoring(this, this.duplicateInventoryForTcLowerGridContainer,
            this.duplicateInventoryForTcLowerGridGenericName);

        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.duplicateInventoryForTcLowerGridContainer,
                this.duplicateInventoryForTcLowerGridGenericName, this.gridConfigList, this.vari[0]);
        };

        return gridConfig;
    }

    duplicateInventoryModalClickOk() {
        angular.element("#duplicateInventoryWarningModalForTCLower").modal("hide");
        this.setFocusToBarcodeInput("selectedInventoryItemNumber");
        angular.element('#inventoryItemNumberPrompt').modal('show');
    }

    validatePartialQty(partialQty, groupManagementInfo) {
        // let gridData = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.allOpStepsForWo : this.domain.originalOperationGridData;
        // let row = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo : this.domain.currentOperationInfo.woOperationStepRecord;
        // let selectedRowIndex = gridData.findIndex(gWoOperationStep => gWoOperationStep.gworkOrderOperStepsPk === row.gworkOrderOperStepsPk);

        // let latestStepOrder = -1, latestQty = 0, currentQty = partialQty;// + row.qtyMfg;
        // for (let i = selectedRowIndex - 1; i >= 0; i--) {
        //     if (gridData[i].operationStatus == 'S') {
        //         latestStepOrder = gridData[i].stepOrder;
        //         latestQty = gridData[i].qtyMfg;
        //         break;
        //     }
        // }

        // if (latestStepOrder != -1 && currentQty > latestQty) {
        //     let warningMessage = this.getVariMessage("COMPLETION_QTY_CANNOT_BE_HIGHER_THAN_REMAINING_QTY").replace("%1%", currentQty);
        //     this.warningMessage = warningMessage.replace("%2%", latestQty);
        //     angular.element('#sfeWarningMess').modal('show');
        //     return false;
        // }

        let workOrderQty = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty : groupManagementInfo.workOrderQty;
        let qtyMfg = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg : groupManagementInfo.qtyMfg;

        if (partialQty > (workOrderQty - qtyMfg)) {
            let warningMessage = this.getVariMessage("COMPLETION_QTY_CANNOT_BE_HIGHER_THAN_REMAINING_QTY").replace("%1%", partialQty);
            this.warningMessage = warningMessage.replace("%2%", workOrderQty - qtyMfg);
            angular.element('#sfeWarningMess').modal('show');
            return false;
        }

        return true;
    }

    setFailedOpSerialNumbers(failedOpList, groupManagementInfo) {
        let lastInCompleteOperation = null;
        let gridData = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.allOpStepsForWo : angular.copy(this.domain.originalOperationGridData);
        let row = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo : this.domain.currentOperationInfo.woOperationStepRecord;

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

    handleLlSerialNumberChange (row, newValue) {
        if (row.traceBySerialNumber == 'T') {
            if (row.llSerialNumber != newValue && this.userData.businessUnitObj.materialTransaction != 'T') {
                this.timeout(() => {
                    this.clearTraceability(row);
                }, 0);
            } else if (!newValue) {
                this.timeout(() => {
                    this.clearTraceability(row);
                }, 0);
            }
        }
    }

    handleLotCodeChange (row, newValue) {
        if (row.traceByLotCode == 'T' && row.lotCode != newValue && (this.userData.businessUnitObj.usePickListCreateConfig == 'T' || this.userData.businessUnitObj.materialTransaction == 'T')) {
            this.timeout(() => {
                this.clearTraceability(row);
            }, 0);
        }
    }

    clearTraceability (row, forReceiverNumber = false) {
        row.receiverNumber = null;
        row.dateCode = null;
        row.heatCode = null;
        row.traceCode = null;
        if (row.traceByInventoryItemNumber != 'T' || this.userData.businessUnitObj.materialTransaction != 'T') {
            row.inventoryItemNumber = null;
            row.container = null;
            row.shelfLifeExpiration = null;
            row.shelfLifeWipExpiration = null;
        }
        if (this.userData.businessUnitObj.usePickListCreateConfig == 'T') {
            if (row.traceBySerialNumber == 'T' && row.traceByLotCode == 'F') {
                row.lotCode = null;
            } else if (row.traceBySerialNumber == 'F' && row.traceByLotCode == 'T') {
                row.llSerialNumber = null;
            }
        } else if (this.userData.businessUnitObj.materialTransaction == 'T') {
            if (row.traceBySerialNumber == 'F') {
                row.llSerialNumber = null;
            }
        } else if (forReceiverNumber) {
            row.lotCode = null;
            row.llSerialNumber = null;
        }
        row.isModified = true;
        this.traceabilityEdited = true;
    }

    evaluateReceiver (lowerRecord) {
        this.lowerRecordReturned = false;
        this.evaluatedLowerRecord = lowerRecord;
        if (this.evaluatedLowerRecord.traceBySerialNumber == 'F' && this.evaluatedLowerRecord.traceByLotCode == 'F'
                && this.evaluatedLowerRecord.traceByInventoryItemNumber == 'F') {
            return;
        }
        if (!this.evaluatedLowerRecord.receiverNumber &&
                (this.evaluatedLowerRecord.traceBySerialNumber == 'T' ||
                 this.evaluatedLowerRecord.traceByLotCode == 'T' ||
                 this.evaluatedLowerRecord.traceByInventoryItemNumber == 'T')) {
            this.clearTraceability(this.evaluatedLowerRecord, true);
        } else if (this.evaluatedLowerRecord.receiverNumber) {
            if (this.evaluatedLowerRecord.traceBySerialNumber == 'T' && this.evaluatedLowerRecord.llSerialNumber) {
                this.timeout(() => {
                    openRiTraceSelect(this, this.evaluatedLowerRecord.llPartNumber, this.evaluatedLowerRecord.receiverNumber, 'beginningSn', this.evaluatedLowerRecord.llSerialNumber);
                }, 0);
            } else if (this.evaluatedLowerRecord.traceByInventoryItemNumber == 'T' && this.evaluatedLowerRecord.inventoryItemNumber) {
                this.timeout(() => {
                    openRiTraceSelect(this, this.evaluatedLowerRecord.llPartNumber, this.evaluatedLowerRecord.receiverNumber, 'inventoryItemNumber', this.evaluatedLowerRecord.inventoryItemNumber);
                }, 0);
            } else if (this.evaluatedLowerRecord.traceByLotCode == 'T' && this.evaluatedLowerRecord.lotCode) {
                this.timeout(() => {
                    openRiTraceSelect(this, this.evaluatedLowerRecord.llPartNumber, this.evaluatedLowerRecord.receiverNumber, 'lotCode', this.evaluatedLowerRecord.lotCode);
                }, 0);
            } else if (this.userData.businessUnitObj.usePickListCreateConfig == 'T') {
                this.messageDialogBoxService.show(this.getVariMessage('RECEIVER_CANNOT_BE_ENTERED_NO_PICKLIST'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.editReceiverNumber();
                });
            } else if (this.userData.businessUnitObj.materialTransaction == 'T') {
                this.messageDialogBoxService.show(this.getVariMessage('RECEIVER_CANNOT_BE_ENTERED_NO_MATERIAL_TRANSACTION'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.editReceiverNumber();
                });
            } else {
                this.timeout(() => {
                    openRiTraceSelect(this, this.evaluatedLowerRecord.llPartNumber, this.evaluatedLowerRecord.receiverNumber);
                }, 0);
            }
        }
    }

    riTraceSelectGridClickOK (row) {
        this.timeout(() => {
            if (row) {
                this.setTraceableFields(row);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('RECEIVER_IS_NOT_TRACEABLE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        this.editReceiverNumber();
                    }
                    this.evaluatedLowerRecord.isModified = true;
                    this.traceabilityEdited = true;
                });
            }
        }, 0);
    }

    isTraceabilityReadOnly (data) {
        return ((data.traceBySerialNumber == 'T' && data.llSerialNumber) ||
                (data.traceByLotCode == 'T' && data.lotCode) ||
                (data.traceByInventoryItemNumber == 'T' && data.inventoryItemNumber)) && data.receiverNumber;
    }

    setTraceableFields (row) {
        this.evaluatedLowerRecord.lotCode = row.lotCode;
        this.evaluatedLowerRecord.llSerialNumber = row.beginningSn;
        this.evaluatedLowerRecord.dateCode = row.dateCode;
        this.evaluatedLowerRecord.heatCode = row.heatCode;
        this.evaluatedLowerRecord.traceCode = row.traceCode;
        this.evaluatedLowerRecord.inventoryItemNumber = row.inventoryItemNumber;
        this.evaluatedLowerRecord.container = row.container;
        this.evaluatedLowerRecord.shelfLifeExpiration = row.shelfLifeExpire;
        this.evaluatedLowerRecord.shelfLifeWipExpiration = null;
        this.evaluatedLowerRecord.isModified = true;
        this.traceabilityEdited = true;
    }

    editReceiverNumber (lowerRecordReturned = true) {
        this.lowerRecordReturned = lowerRecordReturned;
        this.timeout(() => {
            let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
            let rowIndex = dataGrid.getRowIndexByKey(this.evaluatedLowerRecord.id);
            let cellElement = dataGrid.getCellElement(rowIndex, "receiverNumber");
            dataGrid.focus(cellElement);
            dataGrid.editCell(rowIndex, "receiverNumber");
        }, 250);
    }

    riTraceSelectGridClickCancel () {
        this.editReceiverNumber(false);
        this.evaluatedLowerRecord.isModified = true;
        this.traceabilityEdited = true;
    }

    performSnUpperLevelRevValidation() {
        let params = {
            "ulsn":         this.currentLowerRecord.llUlsn,
            "businessUnit": this.currentLowerRecord.businessUnit
        };
        if (!this.snUpperLevelMap.has(this.currentLowerRecord.llUlsn)) {
            this.tcDetailService.getTraceableConfig(params).then(data => {
                if (data.mesasge) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.snUpperLevelMap.set(data.snUpperLevel.ulsn, data.snUpperLevel.ulRev);
                    if (this.currentLowerRecord.ulRev != data.snUpperLevel.ulRev) {
                        this.messageDialogBoxService.show(this.getVariMessage("CONFIG_HAS_BEEN_UPDATED_WARN"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
    }

    selectCurrentOperation() {
        let selectedOperationStepsn = ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.stepSn ) ? this.domain.currentOperationInfo.woOperationStepRecord.stepSn : null;
        if (selectedOperationStepsn) {
            let alreadySelectedOperation = this.domain.originalOperationGridData.find(x => (x.stepSn == selectedOperationStepsn && x.operationStatus != 'C'));
            if (alreadySelectedOperation) {
                this.domain.opResIndex = this.domain.opGridResults.indexOf(this.domain.currentOperationInfo.woOperationStepRecord);
                this.setCurrentOperation(alreadySelectedOperation, this);
            }
        }
    }

    performReverse() {
        let message = "";
        if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus === "S") {
            if (this.domain.eligibleForPerformingReverse) {
                message = this.getVariMessage("REVERSING_THIS_OPERATION_WILL_DELETE_ANY_RECORDED_DATA_SEGMENT_INFORMATION");
                this.reverseOperationStatus(message);
            } else {
                message = this.getVariMessage("OPERATION_CANNOT_BE_REVERSED_AS_COMPLETIONS_RECORDED");
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus === "C") {
            message = this.getVariMessage("REVERSING_THIS_OPERATION_WILL_ONLY_ENABLE_EDITING_OF_PREVIOUSLY_COMPLETED_DATA_SEGMENT");
            this.reverseOperationStatus(message);
        }
    }

    fetchMultipleOperationClockOnWarningData() {
        let warningDataFetchParam = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "transactType": "I"
        };
        return this.dataService.getSfeMultipleOperationClockOnWarningData(warningDataFetchParam).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.data.sfeClockData && data.data.sfeClockData.length > 0) {
                this.domain.multipleOperationClockOnWarningGridData = data.data.sfeClockData;
            }
        });
    }

    getCachedCurrentStepOrderOnlySelectedValue() {
        let dataKey = 'viewTimeIsCurrentStepOrderOnly_' + this.userData.loginId;
        if (localStorage.getItem(dataKey) === null) {
            localStorage[dataKey] = "true";
        }

        return JSON.parse(localStorage[dataKey]) === true ? true : false;
    }

    setCachedCurrentStepOrderOnlySelectedValue(value) {
        let dataKey = 'viewTimeIsCurrentStepOrderOnly_' + this.userData.loginId;
        localStorage[dataKey] = JSON.stringify(value);
    }

    toggleShowCurrentStepOrderOnly() {
        this.domain.showCurrentStepOrderOnlySelected = !this.domain.showCurrentStepOrderOnlySelected;
        this.setCachedCurrentStepOrderOnlySelectedValue(this.domain.showCurrentStepOrderOnlySelected);
        this.filterTimeGridData();
    }

    filterTimeGridData() {
        if (this.domain.showCurrentStepOrderOnlySelected && this.originalViewTimeGridData.length > 0) {
            this.viewTimeGridData = this.originalViewTimeGridData.filter(record =>
                (record.workOrder == this.domain.currentOperationInfo.woOperationStepRecord.workOrder) &&
                (record.operationCode == this.domain.currentOperationInfo.woOperationStepRecord.operationCode) &&
                (record.stepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrder) &&
                (record.stepOrderSub == this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub));
        } else {
            this.viewTimeGridData = angular.copy(this.originalViewTimeGridData);
        }

        let dataGrid = getGridInstance(this.viewTimeGridContainer);
        dataGrid.refresh();
    }

    multiOpClockModalClickYes(clockedOffRecords) {
        this.sfeClockMultiOpCheckOverMethod(true, clockedOffRecords);
    }

    multiOpClockModalClickNo() {
        if (this.isNullOrEmpty(this.domain.clockMode) || this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
            this.sfeClockMultiOpCheckOverMethod(true);
        }
    }

    takeActionOnClockSelection(fromStateChange) {
        this.domain.multipleOperationClockOnWarningGridData = [];
        return this.fetchMultipleOperationClockOnWarningData().then(() => {
            if ((this.domain.multipleOperationClockOnWarningGridData.length > 0 && fromStateChange)
                || this.domain.multipleOperationClockOnWarningGridData.length > 1
                || (this.domain.multipleOperationClockOnWarningGridData.length == 1
                    && (this.clockOnFromGroupManagement || !this.checkIfClockedOntoSelectedOpStep(this.domain.multipleOperationClockOnWarningGridData[0])))) {
                openMultiOpClockWarningModal(this, this.domain.multipleOperationClockOnWarningGridData, this.domain);
            } else {
                this.sfeClockMultiOpCheckOverMethod(fromStateChange);
            }
        });
    }

    sfeClockMultiOpCheckOverMethod(fromMutliOpClocModal, clockedOffRecords) {
        if (this.isNullOrEmpty(this.domain.clockMode) && fromMutliOpClocModal) {
            this.$state.go(this.domain.stateChangeGoingState, this.domain.stateChangeParam);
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

    performMultiClockAfterMultiOpClockModal(clockedOffRecords) {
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

    getUILayoutForLowerLevel() {
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   "tcDetail",
            "typeCode":     "SN",
            "typeRev":      this.snSetupObj.snsetupSn,
            "businessUnit": this.userData.businessUnit
        };
        return super.loadUILayout(params).then(result => {
            if (result & result.mesasge) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (result && angular.isString(result.layoutObject)) {
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if (uiLayoutObj) {
                    this.lowerLevelView = uiLayoutObj.lowerLevelView;
                    return this.getCustomElementsForLowerLevel();
                }
            }
        });
    }

    getCustomElementsForLowerLevel() {
        this.lowerLevelCustomElementIds = this.lowerLevelView.map(item => item.id);
        let params = {
            "moduleFk":     1,
            "moduleRev":    this.snSetupObj.snsetupSn,
            "moduleSn":     this.snSetupObj.snsetupSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "SN",
            "screenName":   "tcDetail"
        };
        return this.tcDetailService.getAllCustomElements(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.lowerLevelIdToElementMap = {};
                data.elements.forEach(item => {
                    if (this.lowerLevelCustomElementIds.includes(item.elementId)) {
                        item.isRequired = (item && item.isRequired === "T") ? true : false;
                        if (item.attributes) {
                            let lData = JSON.parse(item.attributes);
                            for (let key in lData) {
                                item[key] = lData[key];
                            }
                        }
                        this.lowerLevelIdToElementMap[item.elementId] = item;
                    }
                });
                console.log(this.lowerLevelIdToElementMap);
            }
        });
    }

    addCustomElementDataToLowerLevelRecords() {
        for (let i = 0; i < this.tcLowerLevelList.length; i++) {
            this.lowerLevelCustomElementIds.forEach(key => {
                switch (this.lowerLevelIdToElementMap[key].elementType) {
                    case 'input':
                    case 'checkbox':
                    case 'dropdown':
                        this.tcLowerLevelList[i][key] = this.tcLowerLevelList[i].customElementDataMap[key].textValue;
                        break;
                    case 'number':
                        this.tcLowerLevelList[i][key] = this.tcLowerLevelList[i].customElementDataMap[key].numberValue;
                        break;
                    case 'date':
                        this.tcLowerLevelList[i][key] = this.tcLowerLevelList[i].customElementDataMap[key].dateValue;
                        break;
                    default:
                        break;
                }
            });
        }
    }

    addCustomElementColumnsToLowerLevelGrid() {
        let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
        let columns = this.shopFloorExecutionService.getLowerLevelGridColumns(this, !this.recordIsViewOnly, this.isSerialized, this.sendWoMaterialTransactToOracle);

        if (this.lowerLevelCustomElementIds) {
            this.lowerLevelCustomElementIds.forEach(key => {
                let columnObj = null;
                switch (this.lowerLevelIdToElementMap[key].elementType) {
                    case 'input':
                        columnObj = {
                            "alignment":    'center',
                            "dataField":    this.lowerLevelIdToElementMap[key].elementId.toString(),
                            "caption":      this.lowerLevelIdToElementMap[key].label,
                            "allowEditing": !this.recordIsViewOnly,
                            "visible":      true
                        };
                        break;
                    case 'number':
                        columnObj = {
                            "alignment":    'center',
                            "dataType":     'number',
                            "dataField":    this.lowerLevelIdToElementMap[key].elementId.toString(),
                            "caption":      this.lowerLevelIdToElementMap[key].label,
                            "allowEditing": !this.recordIsViewOnly,
                            "visible":      true
                        };
                        break;
                    case 'date':
                        columnObj = {
                            "alignment":    'center',
                            "dataType":     'date',
                            "dataField":    this.lowerLevelIdToElementMap[key].elementId.toString(),
                            "caption":      this.lowerLevelIdToElementMap[key].label,
                            "allowEditing": !this.recordIsViewOnly,
                            "visible":      true
                        };
                        break;
                    case 'dropdown':
                        columnObj = {
                            "alignment":    'center',
                            "dataField":    this.lowerLevelIdToElementMap[key].elementId.toString(),
                            "caption":      this.lowerLevelIdToElementMap[key].label,
                            "allowEditing": !this.recordIsViewOnly,
                            "visible":      true,
                            "lookup":       {
                                "dataSource": this.lowerLevelIdToElementMap[key].dropdownselection
                            }
                        };
                        break;
                    case 'checkbox':
                        columnObj = {
                            "alignment":          'center',
                            "dataType":           'boolean',
                            "dataField":          this.lowerLevelIdToElementMap[key].elementId.toString(),
                            "caption":            this.lowerLevelIdToElementMap[key].label,
                            "allowEditing":       !this.recordIsViewOnly,
                            "visible":            true,
                            "calculateCellValue": function (data) {
                                let cellvalue = (data[key] == 'T' || data[key] == true) ? true : false;
                                return cellvalue;
                            },
                            "setCellValue": function (rowData, value) {
                                var newValue = (value == true ? 'T' : 'F');
                                this.defaultSetCellValue(rowData, newValue);
                            }
                        };
                        break;
                    default:
                        break;
                }
                let editorOptions = {};
                if (!this.isNullOrUndefined(this.lowerLevelIdToElementMap[key].maxlength)) {
                    editorOptions.maxLength = this.lowerLevelIdToElementMap[key].maxlength;
                }
                if (!this.isNullOrUndefined(this.lowerLevelIdToElementMap[key].numMinValue)) {
                    editorOptions.min = Number(this.lowerLevelIdToElementMap[key].numMinValue);
                }
                if (!this.isNullOrUndefined(this.lowerLevelIdToElementMap[key].numMaxValue)) {
                    editorOptions.max = Number(this.lowerLevelIdToElementMap[key].numMaxValue);
                }
                if (columnObj) {
                    if (!this.objectIsEmpty(editorOptions)) {
                        columnObj = {
                            ...columnObj,
                            "editorOptions": editorOptions
                        };
                    }
                    columns.push(columnObj);
                }
            });
        }

        let state = dataGrid.state();
        dataGrid.option("columns", columns);
        dataGrid.state(state);
    }

    validateCustomElementRequiredFields() {
        this.requiredCustomElementWarningMessage = "";
        for (let id in this.tcLowerLevelList) {
            for (let key in this.tcLowerLevelList[id]) {
                this.setRequiredCustomElementFieldLabelForWarning(this.tcLowerLevelList[id][key], key);
            }
        }
        if (this.isNullOrEmptyString(this.requiredCustomElementWarningMessage)) {
            return false;
        } else {
            this.messageDialogBoxService.show(this.requiredCustomElementWarningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
    }

    setRequiredCustomElementFieldLabelForWarning(value, key) {
        if (this.lowerLevelIdToElementMap[key] && this.lowerLevelIdToElementMap[key].isRequired && this.isNullOrEmptyZeroAsNotNull(value)) {
            let str = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD").replace("%1%", this.lowerLevelIdToElementMap[key].label);
            if (!this.requiredCustomElementWarningMessage.includes(str)) {
                this.requiredCustomElementWarningMessage += str + '\n';
            }
        }
    }

    getUpdatedCustomElementData(lowerLevel) {
        if (!lowerLevel.customElementDataMap) {
            lowerLevel.customElementDataMap = {};
        }
        this.lowerLevelCustomElementIds.forEach(key => {
            if (!lowerLevel.customElementDataMap[key]) {
                lowerLevel.customElementDataMap[key] = {};
            }
            switch (this.lowerLevelIdToElementMap[key].elementType) {
                case 'input':
                case 'checkbox':
                case 'dropdown':
                    lowerLevel.customElementDataMap[key].textValue = lowerLevel[key];
                    break;
                case 'number':
                    lowerLevel.customElementDataMap[key].numberValue = lowerLevel[key];
                    break;
                case 'date':
                    lowerLevel.customElementDataMap[key].dateValue = this.frmtDateDetailedToDate(lowerLevel[key], true);
                    break;
                default:
                    break;
            }
            lowerLevel.customElementDataMap[key].screenName = this.name;
            lowerLevel.customElementDataMap[key].elementId = this.lowerLevelIdToElementMap[key].elementId;
            lowerLevel.customElementDataMap[key].guiElementsFk = this.lowerLevelIdToElementMap[key].guiElementsPk;
        });
        return lowerLevel.customElementDataMap;
    }

    getEditorConfigSfHeaderText() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = "0.75in";
        editorConfig.toolbar = {};
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            if (quillInstane) {
                $(quillInstane.scrollingContainer).css("overflow", "hidden");
            }
            if (e.element) {
                $(e.element).css('border-style', 'solid');
            }
        };
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.sfHeaderText',
            "readOnly": 'true',
            "disabled": 'false',
        };
        return editorConfig;
    }

    disableShopDataFromGroupManagement() {
        let startLoginId = lodash.get(this, "domain.selectedGroupManagementWoTabListingRow.startLoginId", null);
        let customElementsInOp = lodash.get(this, "domain.customElementsAssociatedToTheGroupOp.elements", []);

        //shop data will be disabled until the group is started or if there is no custom elements associated to the group operation
        return customElementsInOp.length == 0 || !this.domain.allowGroupManagementOperation
            || this.isNullOrEmpty(startLoginId);
    }

    clickGroupManagementWorkOrderTab() {
        this.timeout(()=>{
            this.domain.preserveGroupManageWoTabRowSelection = true;
            angular.element('#bmWoTab').trigger('click');
            angular.element('#groupManagementWorkOrderTab').addClass('active');
        });
    }

    //////////////////////////// ACTION ITEM CODE

    activateActionItemsTab() {
        this.actionItemsGridContainer = this.enums.ACTION_ITEMS_GRID_CONTAINER;
        this.actionItemsListGridGenericName = this.enums.ACTION_ITEMS_GRID_GENERIC_NAME;
        this.actionItemsGridConfig = this.getActionItemsGridConfig();
        let val = window.localStorage.getItem('showCurrentOperationActionItemsToggle');
        this.showCurrentOperationActionItemsToggle = this.isNullOrUndefined(val) ? true : (val === "true");
        this.actionItemRecordsList = [];
        this.stepAndSubStep = null;
        this.recordEditedActionItem = false;
        this.setActionItemRecord(null);
        this.getCategoryCodeList();
        this.initActionItemAttachmentBars();
        this.updateActionItemLockStatus(0, false);
    }

    clickActionItemListViewTab() {
        if (this.recordEditedActionItem) {
            document.getElementById('actionItemFormViewTab').click();
            this.messageDialogBoxService.show(this.getVariMessage("WARN_ON_NAVIGATION"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.fromReassignFindFormExit) {
            this.fromReassignFindFormExit = false;
            document.getElementById(this.actionItemCurrentTab).click();
        } else {
            this.actionItemCurrentTab = "actionItemListViewTab";
            document.getElementById(this.actionItemCurrentTab).click();
            this.filterActionItemRecords();
        }
    }

    clickActionItemFormViewTab() {
        this.actionItemCurrentTab = "actionItemFormViewTab";
    }

    getActionItemsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getActionItemsGridColumns(this.vari[0]);
        gridConfig.paging = {
            "pageSize": 8
        };
        gridConfig.height = 550;
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            let self = this;
            let dataGrid = getGridInstance(this.actionItemsGridContainer);
            if (this.actionItemRecordsList.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = this.selectedActionItem;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if (rowData) {
                        this.setActionItemRecord(rowData);
                    }
                } else if (lastSelectedRow) {
                    this.changeActionItemSelectedRow();
                }
                this.actionItemMapSource.filter(filter ? filter : null);
                this.actionItemMapSource.sort(sortOptions ? sortOptions : null);
                this.actionItemResultList = this.actionItemMapSource.store()._array;
                if (filter || sortOptions) {
                    this.actionItemMapSource.load().done(function(items) {
                        self.actionItemResultList = items;
                        let newCurrentRecordIndex = items.indexOf(self.selectedActionItem);
                        if (newCurrentRecordIndex === -1) {
                            self.currentActionItemIndex = 0;
                            self.setActionItemRecord(self.actionItemResultList[self.currentActionItemIndex]);
                            self.changeActionItemSelectedRow();
                        }
                    });
                }
            } else {
                this.setActionItemRecord(null);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                this.setActionItemRecord(e.selectedRowsData[0]);
                this.currentActionItemIndex = this.actionItemResultList.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    document.getElementById('actionItemFormViewTab').click();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.actionItemsGridContainer, this.actionItemsListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.actionItemsGridContainer, this.actionItemsListGridGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    getActionItemsGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'actionItemNumber',
                "caption":   lang.ACTION_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'status',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CATEGORY_CODE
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
                "caption":   lang.STEP_ORDER_SUB
            },
            {
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateCreated',
                "format":    'MM/dd/yyyy',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateResolved',
                "format":    'MM/dd/yyyy',
                "caption":   lang.DATE_RESOLVED
            },
            {
                "alignment": 'center',
                "dataField": 'resolvedBy',
                "caption":   lang.RESOLVED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'assignedTo',
                "caption":   lang.ASSIGNED_TO
            }
        ];
        return columns;
    }

    createActionItemMapSource() {
        this.actionItemMapSource = new DevExpress.data.DataSource({
            "store":    this.actionItemRecordsList.slice(),
            "paginate": false
        });
        this.actionItemResultList = this.actionItemMapSource.store()._array.slice();
    }

    toggleShowCurrentOperationActionItems() {
        this.showCurrentOperationActionItemsToggle = !this.showCurrentOperationActionItemsToggle;
        window.localStorage.setItem('showCurrentOperationActionItemsToggle', this.showCurrentOperationActionItemsToggle);
        this.filterActionItemRecords();
    }

    filterActionItemRecords() {
        this.actionItemRecordsList = angular.copy(this.domain.workOrderActionItemList);
        if (this.showCurrentOperationActionItemsToggle) {
            this.actionItemRecordsList = lodash.filter(this.actionItemRecordsList, (record) => {
                return record.operationCode === this.domain.currentOperationInfo.woOperationStepRecord.operationCode &&
                       record.stepOrderSub === this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub &&
                       record.stepOrder === this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            });
        }
        this.createActionItemMapSource();
        let dataGrid = getGridInstance(this.actionItemsGridContainer);
        if (dataGrid) {
            dataGrid.refresh();
            dataGrid.repaint();
        }
    }

    changeActionItemSelectedRow() {
        let dataGrid = getGridInstance(this.actionItemsGridContainer);
        dataGrid.selectRows(this.selectedActionItem, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.currentActionItemIndex);
        });
    }

    allowPrevActionItem() {
        return lodash.size(this.actionItemResultList) > 1 && this.currentActionItemIndex > 0 && !this.recordEditedActionItem;
    }

    allowNextActionitem() {
        return lodash.size(this.actionItemResultList) > 1 && this.currentActionItemIndex < this.actionItemResultList.length - 1 && !this.recordEditedActionItem;
    }

    firstActionItem() {
        if (lodash.size(this.actionItemResultList) > 0) {
            this.currentActionItemIndex = 0;
            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex]);
            this.changeActionItemSelectedRow();
        }
    }

    lastActionItem() {
        if (lodash.size(this.actionItemResultList) > 0) {
            this.currentActionItemIndex = this.actionItemResultList.length - 1;
            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex]);
            this.changeActionItemSelectedRow();
        }
    }

    prevActionItem() {
        if (lodash.size(this.actionItemResultList) > 1 && this.currentActionItemIndex > 0) {
            this.currentActionItemIndex--;
            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex]);
            this.changeActionItemSelectedRow();
        }
    }

    nextActionItem() {
        let size = lodash.size(this.actionItemResultList);
        if (size > 1 && this.currentActionItemIndex < size - 1) {
            this.currentActionItemIndex++;
            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex]);
            this.changeActionItemSelectedRow();
        }
    }

    setActionItemRecord(record) {
        this.selectedActionItem = angular.copy(record);
        this.originalActionItem = angular.copy(record);
        if (this.selectedActionItem) {
            this.stepAndSubStep = this.selectedActionItem.stepOrder + " / " + this.selectedActionItem.stepOrderSub;
        } else {
            this.stepAndSubStep = null;
        }
        if (this.selectedActionItem) {
            this.checkActionItemLockStatus(this.selectedActionItem.actionItemNumber).then(() => {
                this.initActionItemAttachmentBars();
                this.loadTextFromMtsn();
            });
        }
    }

    initActionItemAttachmentBars() {
        this.actionItemAttachSettings = this.getActionItemAttachSettings("actionItemAttachmentGrp", "SN", this.selectedActionItem, false);
        this.resolutionAttachSettings = this.getActionItemAttachSettings("resolutionAttachmentGrp", "SN", this.selectedActionItem, false);
        this.setupAttachBars(this.actionItemAttachSettings);
        this.setupAttachBars(this.resolutionAttachSettings);
    }

    getActionItemAttachSettings(param, module, record, isAuditTrail) {
        return {
            "isViewOnly":          isAuditTrail || !this.canEditActionItem(),
            "moduleType":          module,
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        lodash.get(record, 'businessUnit'),
            "attachmentGrp":       lodash.get(record, param),
            "viewingDoc":          false
        };
    }

    actionItemAttachmentSaveEvent(attachmentGrp, grpName) {
        this.actionItemEdited();
        this.selectedActionItem[grpName] = attachmentGrp;
    }

    canCreateActionItem() {
        return !this.isNullOrUndefined(this.domain.selectedWorkOrderData) && !this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData)
            && !this.domain.sfeViewOnly && !this.recordEditedActionItem && !this.recordIsViewOnly && this.doesUserHaveSkill();
    }

    canEditActionItem() {
        return !this.isNullOrUndefined(this.selectedActionItem) && !this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData) && !this.domain.sfeViewOnly &&
                (this.selectedActionItem.actionItemNumber !== this.actionItemLockedNum || !this.actionItemlockedByOther) && !this.recordIsViewOnly && this.doesUserHaveSkill();
    }

    actionItemEdited(textUpdated) {
        this.recordEditedActionItem = true;
        if (textUpdated) {
            this[textUpdated] = true;
        }
        this.lockActionItem(this.selectedActionItem.actionItemNumber);
    }

    getCategoryCodeList() {
        if (lodash.size(this.categoryCodeList) == 0) {
            let params = {
                "appliesToSfe": "T",
                "businessUnit": this.userData.businessUnit
            };
            this.shopFloorExecutionService.getGCategoryList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.categoryCodeList = lodash.map(data.gCategoryList, (item) => ({
                        "id":   item.category,
                        "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
                    })).sort((x, y) => x.name < y.name);
                }
            });
        }
    }

    createActionItem() {
        this.selectedActionItem = {
            "revision":         0,
            "rstatus":          "A",
            "status":           "WR",
            "actionItemNumber": 0,
            "author":           this.userData.loginId,
            "assignedTo":       this.userData.loginId,
            "businessUnit":     this.userData.businessUnit,
            "project":          this.domain.selectedWorkOrderData.project,
            "contract":         this.domain.selectedWorkOrderData.contract,
            "workOrder":        this.domain.selectedWorkOrderData.workOrder,
            "stepOrder":        this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "operationCode":    this.domain.currentOperationInfo.woOperationStepRecord.operationCode
        };
        this.actionItemText = null;
        this.resolutionText = null;
        this.stepAndSubStep = this.selectedActionItem.stepOrder + " / " + this.selectedActionItem.stepOrderSub;
        this.actionItemEdited();
        this.initActionItemAttachmentBars();
        this.updateActionItemLockStatus(0, false);
        document.getElementById('actionItemFormViewTab').click();
    }

    cancelActionItemChanges() {
        this.setActionItemRecord(this.originalActionItem);
        this.recordEditedActionItem = false;
        this.unlockActionItem(this.selectedActionItem.actionItemNumber);
    }

    loadTextFromMtsn() {
        this.getMemoTextByMtsnAndModuleType(lodash.get(this.selectedActionItem, 'actionItemMtsn'), 'SN').then(data => {
            this.actionItemText = data.memoHtml || "";
        });
        this.getMemoTextByMtsnAndModuleType(lodash.get(this.selectedActionItem, 'resolutionMtsn'), 'SN').then(data => {
            this.resolutionText = data.memoHtml || "";
        });
    }

    saveActionItem() {
        if (this.isNullOrEmptyString(this.actionItemText)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_ACTION_ITEM"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.isNullOrEmptyString(this.selectedActionItem.category)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_CATEGORY_CODE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params = {
                "actionItem": {
                    ...this.selectedActionItem,
                    "actionItemText": this.actionItemText,
                    "resolutionText": this.resolutionText
                },
                "actionItemUpdated": this.actionItemUpdated,
                "resolutionUpdated": this.resolutionUpdated,
                "businessUnit":      this.userData.businessUnit
            };
            this.shopFloorExecutionService.saveOrUpdateActionItem(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (this.selectedActionItem.actionItemNumber == 0) {
                    this.setActionItemRecord(data.actionItem);
                    this.actionItemResultList.push(data.actionItem);
                    this.actionItemRecordsList.push(data.actionItem);
                    this.domain.workOrderActionItemList.push(data.actionItem);
                    this.currentActionItemIndex = this.actionItemResultList.length - 1;
                    this.addRedBorderToShopDataButton();
                } else {
                    this.updateActionItemLists(data.actionItem);
                }
                this.unlockActionItem(this.selectedActionItem.actionItemNumber);
                this.recordEditedActionItem = false;
            });
        }
    }

    markActionItemResolved() {
        if (this.isNullOrEmptyString(this.resolutionText)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_RESOLUTION"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params = {
                "actionItem": {
                    ...this.selectedActionItem,
                    "status": 'CLS'
                },
                "businessUnit": this.userData.businessUnit
            };
            this.shopFloorExecutionService.saveOrUpdateActionItem(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateActionItemLists(data.actionItem);
                }
            });
        }
    }

    updateActionItemLists(data) {
        let index = this.actionItemResultList.findIndex(item => item.actionItemNumber == data.actionItemNumber);
        if (index != -1) {
            this.actionItemResultList[index] = data;
        }
        index = this.actionItemRecordsList.findIndex(item => item.actionItemNumber == data.actionItemNumber);
        if (index != -1) {
            this.actionItemRecordsList[index] = data;
        }
        index = this.domain.workOrderActionItemList.findIndex(item => item.actionItemNumber == data.actionItemNumber);
        if (index != -1) {
            this.domain.workOrderActionItemList[index] = data;
        }
        this.setActionItemRecord(data);
        this.addRedBorderToShopDataButton();
    }

    deleteActionItem() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_REC_YES_NO"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "actionItem": {
                        ...this.selectedActionItem,
                        "rstatus": 'I'
                    },
                    "businessUnit": this.userData.businessUnit
                };
                this.shopFloorExecutionService.saveOrUpdateActionItem(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.workOrderActionItemList = lodash.remove(this.domain.workOrderActionItemList, record => {
                            return record.actionItemNumber !== this.selectedActionItem.actionItemNumber;
                        });
                        this.actionItemRecordsList = lodash.remove(this.actionItemRecordsList, record => {
                            return record.actionItemNumber !== this.selectedActionItem.actionItemNumber;
                        });
                        this.actionItemResultList = lodash.remove(this.actionItemResultList, record => {
                            return record.actionItemNumber !== this.selectedActionItem.actionItemNumber;
                        });
                        if (this.actionItemResultList.length > 0) {
                            if (this.currentActionItemIndex > 0) {
                                this.currentActionItemIndex--;
                            }
                            this.setActionItemRecord(this.actionItemResultList[this.currentActionItemIndex]);
                            this.changeActionItemSelectedRow();
                        } else {
                            this.setActionItemRecord(null);
                        }
                        this.addRedBorderToShopDataButton();
                    }
                });
            }
        });
    }

    showActionItemAuditTrail() {
        if (lodash.get(this.selectedActionItem, 'actionItemNumber')) {
            let params = {
                "actionItemNumber": this.selectedActionItem.actionItemNumber,
                "businessUnit":     this.selectedActionItem.businessUnit
            };
            this.shopFloorExecutionService.getActionItemHistory(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.actionItemHistoryList = data.actionItemHistory || [];
                    this.actionItemHistoryListGridContainer = this.enums.ACTION_ITEMS_HISTORY_GRID_CONTAINER;
                    this.actionItemHistoryListGridGenericName = this.enums.ACTION_ITEMS_HISTORY_GRID_GENERIC_NAME;
                    this.actionItemHistoryListGridConfig = this.getActionItemHistoryGridConfig();
                    angular.element("#actionItemAuditTrailModal").modal("show");
                }
            });
        }
    }

    getActionItemHistoryGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getActionItemsGridColumns(this.vari[0]);
        gridConfig.height = 300;
        gridConfig.pageSize = 10;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.actionItemHistoryListGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (lodash.size(this.actionItemHistoryList) > 0 && (keys.length == 0 || keys[0].actionItemNumber !== this.selectedActionItem.actionItemNumber)) {
                e.component.selectRowsByIndexes(0);
                let rowData = e.component.getSelectedRowsData(0)[0];
                if (rowData) {
                    this.loadHistoryTextAndAttachments(rowData);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadHistoryTextAndAttachments(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.actionItemHistoryListGridContainer, this.actionItemHistoryListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.actionItemHistoryListGridContainer, this.actionItemHistoryListGridGenericName, this.gridConfigList, this.vari[0], false);
        };
        return gridConfig;
    }

    loadHistoryTextAndAttachments(record) {
        this.getMemoTextByMtsnAndModuleType(lodash.get(record, 'actionItemMtsn'), 'SN').then(data => {
            this.actionItemHistText = data.memoHtml || "";
        });
        this.getMemoTextByMtsnAndModuleType(lodash.get(record, 'resolutionMtsn'), 'SN').then(data => {
            this.resolutionHistText = data.memoHtml || "";
        });
        this.actionItemHistAttachSettings = this.getActionItemAttachSettings("actionItemAttachmentGrp", "SN", record, true);
        this.resolutionHistAttachSettings = this.getActionItemAttachSettings("resolutionAttachmentGrp", "SN", record, true);
        this.setupAttachBars(this.actionItemHistAttachSettings);
        this.setupAttachBars(this.resolutionHistAttachSettings);
    }

    openPersonApprovalGroupModal() {
        openPersonApprovalGroupModal(this, "SINGLE_LOGIN_OR_APPROVAL_GROUP", false, false);
    }

    approvalGroupFindFormGridClickOK(approvalOrLoginId) {
        this.fromReassignFindFormExit = true;
        document.getElementById('actionItemsTab').click();
        this.reassignActionItem(approvalOrLoginId);
    }

    approvalGroupFindFormGridClickCancel() {
        this.fromReassignFindFormExit = true;
        document.getElementById('actionItemsTab').click();
    }

    reassignActionItem(approvalOrLoginId) {
        if (!this.isNullOrEmptyString(approvalOrLoginId)) {
            let params = {
                "actionItem": {
                    ...this.selectedActionItem,
                    "assignedTo": approvalOrLoginId
                },
                "actionItemReassigned": true,
                "businessUnit":         this.userData.businessUnit
            };
            this.shopFloorExecutionService.saveOrUpdateActionItem(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateActionItemLists(data.actionItem);
                }
            });
        }
    }

    checkActionItemLockStatus(actionItemNumber) {
        this.actionItemLockedNum = 0;
        this.actionItemlockedByOther = false;
        this.actionItemLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       actionItemNumber,
            "moduleCode":   "SNA"
        };
        return this.shopFloorExecutionService.recordLockStatus(params).then(data => {
            if (data.isLocked) {
                data.recordLockMessage = "ACTION_ITEM_LOCK_INFO_MESSAGE";
                if (data.lockedBy != this.userData.loginId) {
                    this.actionItemLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    this.updateActionItemLockStatus(actionItemNumber, true);
                } else {
                    this.actionItemLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("SNA", actionItemNumber, {
                                    "messageDialogBoxService": this.messageDialogBoxService,
                                    "updateMethod":            (result) => {
                                        this.updateActionItemLockStatus(result.recordLock.lockSn, false);
                                    }
                                });
                            } else {
                                this.updateActionItemLockStatus(actionItemNumber, true);
                            }
                        });
                    } else {
                        this.updateActionItemLockStatus(actionItemNumber, false);
                    }
                }
            } else {
                this.updateActionItemLockStatus(0, false);
            }
        });
    }

    updateActionItemLockStatus(lockSn, lockByOther) {
        this.actionItemLockedNum = lockSn;
        this.actionItemlockedByOther = lockByOther;
    }

    lockActionItem(actionItemNumber) {
        if (actionItemNumber && actionItemNumber !== this.actionItemLockedNum) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       actionItemNumber,
                "moduleCode":   "SNA"
            };
            this.shopFloorExecutionService.lockRecord(params).then(data => {
                if (data.lockStatus) {
                    data.lockStatus.recordLockMessage = "ACTION_ITEM_LOCK_INFO_MESSAGE";
                    this.actionItemLockStatusMessage = this.generateRecordLockInfoMessage(data.lockStatus);
                    if (data.lockStatus.lockedBy == this.userData.loginId) {
                        if (data.lockStatus.lockedInOtherSession === 'T') {
                            this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.updateRecordLockWithNewSession("SNA", actionItemNumber, {
                                        "messageDialogBoxService": this.messageDialogBoxService,
                                        "updateMethod":            (result) => {
                                            this.updateActionItemLockStatus(result.recordLock.lockSn, false);
                                        }
                                    });
                                } else {
                                    this.updateActionItemLockStatus(actionItemNumber, true);
                                }
                            });
                        } else {
                            this.updateActionItemLockStatus(actionItemNumber, false);
                        }
                    } else {
                        this.updateActionItemLockStatus(0, true);
                    }
                }
            });
        }
    }

    unlockActionItem(actionItemNumber) {
        if (!this.isNullOrEmpty(actionItemNumber)) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       actionItemNumber,
                "moduleCode":   "SNA"
            };
            this.shopFloorExecutionService.unLockRecord(params).then(data => {
                if (data.message != "Lock has been removed") {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateActionItemLockStatus(0, false);
                }
            });
        } else {
            this.updateActionItemLockStatus(0, false);
        }
    }

    groupBatchCreateDisable() {
        let groupManagementInfo = this.domain.selectedGroupManagementWoTabListingRow;
        let sfeViewOnly = this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo);
        return sfeViewOnly || this.domain.isBatchRecordEdited || lodash.get(groupManagementInfo, "workOrderQty", null) === this.domain.totalBatchQty
        || (this.domain.selectedGroupManagementWoTabListingRow && this.domain.selectedGroupManagementWoTabListingRow.batchNumber)
        || (!this.objectIsEmpty(groupManagementInfo) && this.isNullOrEmpty(groupManagementInfo.startLoginId));
    }

    async doesWorkOrderHaveBatch(workOrderListRow) {
        if (workOrderListRow) {
            if (!this.domain.workOrderHasBatch) {
                this.domain.workOrderHasBatch = {};
            }
            if (!lodash.has(this.domain.workOrderHasBatch, workOrderListRow.workOrder)) {
                let params = {
                    "workOrders":   [ workOrderListRow ],
                    "showGroupOp":  this.domain.showGroupOperationList ? 'T' : 'F',
                    "businessUnit": this.userData.businessUnit
                };
                let result = await this.dataService.getBatchInformationForWorkOrders(params);
                let data = result.data;
                if (data.message) {
                    this.showWarningMessageOk(data.message);
                    return false;
                }
                if (data.workOrderBatchs) {
                    this.concatWoToBatchData(data.workOrderBatchs);
                }
            }
            return this.domain.workOrderHasBatch[workOrderListRow.workOrder];
        }
        return false;
    }

    concatWoToBatchData(woBatches) {
        if (!this.domain.completeGroupListingData) {
            this.domain.completeGroupListingData = [];
        }
        if (!this.domain.workOrderHasBatch) {
            this.domain.workOrderHasBatch = {};
        }
        woBatches.forEach(workOrderBatch => {
            let showBatchPrompt = false;
            if (!this.isNullOrEmpty(workOrderBatch.batchesUnderWo) && workOrderBatch.batchesUnderWo.length > 0) {
                workOrderBatch.batchesUnderWo.forEach(record => {
                    if (record.groupStatus === 'O' && record.operationStatus != 'C') {
                        showBatchPrompt = true;
                    }
                });
                this.domain.completeGroupListingData = this.domain.completeGroupListingData.concat(workOrderBatch.batchesUnderWo);
            }
            this.domain.workOrderHasBatch[workOrderBatch.workOrder] = showBatchPrompt; // use doesWorkOrderHaveBatch to check, do not use this map directly
        });
    }

    dontViewGroupRecords(workOrderListRow) {
        if (!this.domain.completeGroupListingData || this.domain.completeGroupListingData.length == 0) {
            this.doesWorkOrderHaveBatch(workOrderListRow).then(res => {
                this.populateStepsToColorForGroups();
            });
        } else {
            this.populateStepsToColorForGroups();
        }
    }

    disableAddSerializedGroupCreateRow() {
        return this.isNullOrEmptyString(this.domain.opCodeForGroup);
    }

    disableOpCodeSerializedGroupCreateRow() {
        return this.domain.sfeSerialListingForGroupCreationGridData && this.domain.sfeSerialListingForGroupCreationGridData.length > 0;
    }

    getQEValueForQuery(fromDashboard, dashboardParams) {
        let QEValue = this.QEValue.toUpperCase().trim();
        if (fromDashboard && dashboardParams.QEValue) {
            QEValue = dashboardParams.QEValue.toUpperCase().trim();
        }
        return QEValue;
    }

    validateLessSerialNumberInWorkOrderForGroupManagement(workOrderInput, groupManagementCandidateDetailInfo) {
        let specificWorkOrderCandidates = groupManagementCandidateDetailInfo.filter(candidateDetail => candidateDetail.workOrder.workOrder == workOrderInput);
        if (lodash.size(specificWorkOrderCandidates) > 0 ) {
            let workOrderSpecificInfo = specificWorkOrderCandidates[0];
            let workOrderQty = workOrderSpecificInfo.workOrder.orderQty;
            let assignedSerialNumbes = lodash.size(workOrderSpecificInfo.gSerialAssignList);
            if (assignedSerialNumbes < workOrderQty) {
                return this.domain.getPreventionMessageForLessSerialOnAWorkOrder(assignedSerialNumbes, workOrderQty);
            }
        }
        return null;
    }

    validateLessSerialNumerOnWorkOrder(numberOfAssignedSerials = lodash.size(this.domain.workOrderSerialNumbers),
        workOrderQty = lodash.get(this, "domain.selectedWorkOrderData.orderQty", 0)) {
        if (this.domain.selectedWoHasLessSerialThanOrderQty) {
            this.messageDialogBoxService.show(this.domain.getPreventionMessageForLessSerialOnAWorkOrder(numberOfAssignedSerials, workOrderQty),
                this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    updateAlreadySetWorkOrderData(selectedWoHasLessSerialThanOrderQty, groupManagementInfo) {
        if (!groupManagementInfo) {
            let alreadySetWorkOrderData = this.dataService.getSelectedWorkOrderData();
            alreadySetWorkOrderData.selectedWoHasLessSerialThanOrderQty = selectedWoHasLessSerialThanOrderQty;
            alreadySetWorkOrderData.getPreventionMessageForLessSerialOnAWorkOrder = () => {
                return this.domain.getPreventionMessageForLessSerialOnAWorkOrder();
            };
            this.dataService.setSelectedWorkOrderData(alreadySetWorkOrderData);
        }
    }

    shopDataBatchCreateDisabled() {
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        return this.orderQty == 1 || this.priorStepIncomplete() || this.isCustomElementEdited || this.domain.isBatchRecordEdited
        || this.domain.sfeViewOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep || this.domain.totalBatchQty === this.orderQty
        || this.domain.shopDataOpenedFromGroupManagement || isStepAlreadyReversedFromComplete || !this.doesUserHaveSkill();
    }

    validateOpCodeAndFetchStepsListForGroupCreation(operationCode, skipSwowingInvalidMessage: boolean = false) {
        this.validateOpCodeForGroupManagementCreation(operationCode);
        this.verifyOpCodeAndFetchValidStepsListForGroupCreation(operationCode, skipSwowingInvalidMessage);
    }

    validateOpCodeForGroupManagementCreation(operationCode) {
        if (!this.isNullOrEmpty(operationCode)) {
            let params = {
                "operation":    operationCode,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.validateOperationCodeForGroupCreation(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.success) {
                    this.addNewSerializedGroupCreationRow();
                }
            });
        }
    }

    getStepsInfoForGroupOpCodeAndWoSpecific(fieldName, args) {
        let workOrder = args.value;
        if (this.isAllowedToGetStepInfoWoSpecificForGroupCreation(fieldName, workOrder)) {
            let params = {
                "operationCode": this.domain.opCodeForGroup,
                "workOrder":     workOrder,
                "businessUnit":  this.userData.businessUnit
            };
            return this.dataService.getOpAndWoSpecificStepsListForGroupCreation(params).then(data => {
                if (data.data.message && data.data.message != 'PLEASE_ENTER_A_VALID_OPERATION_CODE_THAT_ALLOWS_GROUP_OPERATION_COMPLETION') {
                    this.showWarningMessageOk(data.message);
                } else if (this.domain.isStepInfoListForGroupCreationWoSpecific) {
                    this.domain.isStepInfoListForGroupCreationWoSpecific = true;
                    this.setValuesForGroupManagementCreation(data.data);
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    isAllowedToGetStepInfoWoSpecificForGroupCreation(fieldName, workOrder) {
        return fieldName == 'workOrder' && !this.isNullOrEmpty(this.domain.opCodeForGroup) && !this.isNullOrEmpty(workOrder)
            && (this.objectIsEmpty(this.domain.groupCreationStepsCandidateDetailInfo)
                || (!this.objectIsEmpty(this.domain.groupCreationStepsCandidateDetailInfo) && this.domain.isStepInfoListForGroupCreationWoSpecific));
    }

    setValuesForGroupManagementCreation(data) {
        if (!this.isNullOrUndefined(data)) {
            this.domain.selectedOperationRecordForGroupCreation = data.operationRecord;
            this.domain.groupCreationStepsCandidateDetailInfo = lodash.size(data.stepsInfoList) > 0 ? data.stepsInfoList : [];
            this.domain.validStepsCandidateForGroupCreate = this.domain.groupCreationStepsCandidateDetailInfo.map(record => record.workOrderOperationStep);
            //this.domain.serialNumToSerialPkForGroupCreation = {};
        }
    }

    preventNonHostStepLaborCharging() {
        return (this.userData.businessUnitObj.gBusinessUnitExt.prvntNonHostStepLaborChrg == 'T'
        && (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.fromHost != 'T'));
    }

    getTcmSetup() {
        if (this.objectIsEmpty(this.domain.tcmSetup)) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getTcmImSetup(params).then(data => {
                this.tcmSetup = data.data.imSetup || {};
                this.domain.tcmSetup = data.data.imSetup || {};
            });
        } else {
            this.tcmSetup = this.domain.tcmSetup;
        }
    }

    nonSerializedWorkingQuantityModalClickOK() {
        this.domain.currentSelectedBatch.quantity = this.domain.nonSerializedWorkingQty;
        this.domain.workingQtyModalDeffer.resolve(true);
    }

    nonSerializedWorkingQuantityModalClickCancel() {
        this.domain.workingQtyModalDeffer.resolve(false);
    }

    serialNumberCompletionModalClickCancel() {
        if (this.domain.isAllocateSerialModalOpenFromAddButton) {
            this.domain.isAllocateSerialModalOpenFromAddButton = false;
            if (this.domain.isFromSfeInstruction) {
                this.domain.isFromSfeInstruction = false;
                this.scope.$broadcast('BATCH_RECORD_CANCELED');
            } else {
                this.cancelCustomElementsData(this.domain.selectedGroupManagementWoTabListingRow, this.domain.customElementsAssociatedToTheGroupOp);
            }
        } else {
            this.domain.serialNumbers = this.tempSerialNumbers;
            this.domain.assignedSerialNumbers = this.tempAssignedSerialNumbers;
        }
    }

    findWorkOrderSpecificGroupStepCandidate(workOrder) {
        if (lodash.size(this.domain.groupCreationStepsCandidateDetailInfo) > 0) {
            return this.domain.groupCreationStepsCandidateDetailInfo.filter(detailInfo =>
                detailInfo.workOrder.workOrder == workOrder);
        } else {
            return [];
        }
    }
    triggerAutomaticBatchCreationForSingleQtyWO(customDataCapture, isFromSfeInstruction) {
        let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement ? this.domain.selectedGroupManagementWoTabListingRow : null;
        let orderQty = !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.workOrderQty : this.domain.orderQty;
        if (lodash.size(customDataCapture) > 0 && lodash.size(this.domain.batchList) === 0 && orderQty === 1) {
            if (!this.priorStepIncomplete()) {
                this.createBatchClicked(groupManagementInfo, isFromSfeInstruction);
            }
        }
    }

    showSaveCancelChangesWarningMessage() {
        let warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    isOperationNotesReadOnly() {
        let groupManagementInfo = this.domain.shopDataOpenedFromGroupManagement ? this.domain.selectedGroupManagementWoTabListingRow : null;
        let isOperationNotesReadOnly = this.domain.currentOperationInfo.isOperationNotesReadOnly || this.isSfeViewOnlyConsideringGroupManagement(groupManagementInfo)
            || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep || !this.doesUserHaveSkill() || this.readOnlyShopDataOperationNotes;
        this.operationAttachSettings.isViewOnly = isOperationNotesReadOnly;
        return isOperationNotesReadOnly;
    }
    openWoBomModal() {
        this.domain.woBOMGridContainer = this.enums.SFE_TRACEABILITY_BOM_GRID_CONTAINER;
        this.domain.woBOMGridGenericName = this.enums.SFE_TRACEABILITY_BOM_GRID_GENERIC_NAME;
        this.domain.woBOMGridConfig = this.listBomGridConfig();
        this.domain.woBOMGridData = [];
        this.getWoBOM();
        angular.element('#sfeWoBOMGrid').modal('show');
    }

    getWoBOM() {
        let self = this;
        if (lodash.get(self.domain.selectedWorkOrderData, "workOrder", null)) {
            let request = {
                "workOrder":    self.domain.selectedWorkOrderData.workOrder,
                "businessUnit": self.userData.businessUnit,
                "partNumber":   lodash.get(self.domain.selectedWorkOrderData, "partNumber", null)
            };

            self.shopFloorExecutionService.getWoBOM(request)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.showWarningMessageOk(data.message);
                        angular.element('#sfeWoBOMGrid').modal('hide');
                    } else {
                        self.domain.woBOMGridData = data.snBomLower;
                    }
                });
        }
    }

    listBomGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.shopFloorExecutionService.getBomGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;

        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
        };

        return gridConfig;
    }

    takeConfirmationToCloseWO(woOperationStepRecord) {
        let message = this.getVariMessage("ALL_OPERATIONS_ARE_NOW_COMPLETE_DO_YOU_WANT_TO_UPDATE_THE_WORK_ORDER_STATUS_TO_COMPLETE");
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.orderCloseValidation(woOperationStepRecord, true);
            }
        });
    }

    getRequestParmasToCloseWorkOrder(woOperationStepRecord, forceClose) {
        let serialNumbers = [];
        if (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length) {
            serialNumbers = this.domain.workOrderSerialNumbers.map(x => x.serialnum);
        }
        let params = {
            "workOrderOperationStep": woOperationStepRecord,
            "currentWoOperationStep": woOperationStepRecord,
            "nextWoOperationStep":    this.getNextWoOperationRecord(),
            "serializedWorkOrder":    (this.domain.workOrderSerialNumbers && this.domain.workOrderSerialNumbers.length > 0) ? true : false,
            "serialNumbers":          serialNumbers,
            "customElementsData":     this.customElementsDataFromDb,
            "routeRev":               this.domain.selectedWorkOrderData.routeRev,
            "planNumber":             this.domain.selectedWorkOrderData.planNumber,
            "planRevision":           this.domain.selectedWorkOrderData.planRevision,
            "batchNumber":            null,
            "allocationToCure":       this.failedMatAllocs,
            "forceClose":             forceClose
        };
        return params;
    }

    completeAllClicked() {
        if (this.domain.isMultipleOperationStepSelected) {
            this.domain.completingMultipleSteps = true;
            this.completeMultipleSteps();
        } else {
            this.completions(true);
        }
    }

    async completeMultipleSteps() {
        this.prepareSelectedStepsForCompletion();
        let completedSteps = 0;
        this.completedSteps = [];
        for (let step of this.multiSelectedStepsForOperations) {
            let hasSkill = await this.setCurrentOperation(step, this);
            if (!hasSkill) {
                this.stepFailed(step, completedSteps > 0);
                break;
            }

            let stepCompleted = await this.completeSingleStep();
            if (!stepCompleted) {
                this.stepFailed(step, completedSteps > 0);
                break;
            } else {
                completedSteps++;
                this.completedSteps.push(step);
            }
        }
        this.domain.completingMultipleSteps = false;
        this.loadWoOperationsList(this.domain.selectedWorkOrderData, this, false, false, true).then(() => this.advanceOperation());
        this.completedSteps = [];
    }

    prepareSelectedStepsForCompletion() {
        let dataGrid = getGridInstance(this.domain.opGridController);
        if (dataGrid) {
            this.multiSelectedStepsForOperations = dataGrid.getSelectedRowsData();
            this.multiSelectedStepsForOperations.sort((step1, step2) => {
                return this.compareStepOrders(step1, step2);
            });
        } else {
            this.multiSelectedStepsForOperations = [];
        }
    }

    stepFailed(step, priorCompleted) {
        let warningMessage = this.getVariMessage("STEP_COMPLETION_FAILED");
        warningMessage = warningMessage.replace("%1%", step.stepOrder);
        warningMessage = warningMessage.replace("%2%", step.stepOrderSub);
        if (priorCompleted) {
            warningMessage = warningMessage + " " + this.getVariMessage("PRIOR_STEPS_COMPLETED");
        }
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    async completeSingleStep() {
        this.completions(true);
        return new Promise(resolve => this.singleStepCompletionPromise = resolve);
    }

    getWarningMessageForInvalidStepSelection(selectedRows) {
        selectedRows.sort((step1, step2) => {
            return this.compareStepOrders(step1, step2);
        });
        let completedOrStartedAlternateGrpMap = [];
        for (let step of this.domain.originalOperationGridData) {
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
        let filteredOriginalList = this.domain.originalOperationGridData.filter(row => {
            if (parseInt(row.stepOrder) > parseInt(selectedRows[0].stepOrder)) {
                return true;
            } else if (parseInt(row.stepOrder) == parseInt(selectedRows[0].stepOrder)) {
                return parseInt(row.stepOrderSub) >= parseInt(selectedRows[0].stepOrderSub);
            }
        });
        for (let step of filteredOriginalList) {
            let isSelected = selectedRows.map(row => row.stepSn).includes(step.stepSn);
            let readonlyOpStep = this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED' &&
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

    compareStepOrders(step1, step2) {
        if (parseInt(step1.stepOrder) > parseInt(step2.stepOrder)) {
            return true;
        } else if (parseInt(step1.stepOrder) == parseInt(step2.stepOrder)) {
            return parseInt(step1.stepOrderSub) > parseInt(step2.stepOrderSub);
        } else {
            return false;
        }
    }

    showWarningForInvalidStepSelection(selectedOrDeselectedStep, warningMessage) {
        warningMessage = this.getVariMessage(warningMessage);
        warningMessage = warningMessage.replace("%1%", selectedOrDeselectedStep.stepOrder);
        warningMessage = warningMessage.replace("%2%", selectedOrDeselectedStep.stepOrderSub);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    limitKeyPress(event) {
        if (event.charCode < 48 || event.charCode > 57) {
            event.preventDefault();
        }
    }

    isPartialCompleteDisallowed() {
        return this.isNullOrEmpty(this.updatePctCmplt) && this.isNullOrEmpty(this.completionQty);
    }

    //TODO: Migration: this method needs to be called when shop data function is clicked
    setEditorConfigForActionItemText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 83;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.actionItemEdited('actionItemUpdated');
                }
            });
        };
        editorConfig.readOnly = !this.canEditActionItem();
        
        setHtmlConfigToComponent(this.actionItemTextEditorComponent, editorConfig);
    }

    //TODO: Migration: this method needs to be called when shop data function is clicked
    setEditorConfigForResolutionText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 83;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.actionItemEdited('resolutionUpdated');
                }
            });
        };
        editorConfig.readOnly = !this.canEditActionItem();
        
        setHtmlConfigToComponent(this.resolutionTextEditorComponent, editorConfig);
    }

    //TODO: Migration: this method needs to be called when shop data function is clicked
    setEditorConfigForActionItemHistText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 83;
        editorConfig.onContentReady = (e) => {
        };
        editorConfig.readOnly = true;
        
        setHtmlConfigToComponent(this.actionItemHistTextEditorComponent, editorConfig);
    }

    //TODO: Migration: this method needs to be called when shop data function is clicked
    setEditorConfigForResolutionHistText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 83;
        editorConfig.onContentReady = (e) => {
        };
        editorConfig.readOnly = true;
        
        setHtmlConfigToComponent(this.resolutionHistTextHtmlEditor, editorConfig);
    }

    customElementInit(elementId: number) {
        this.customDataLoadStatus['shopData_' + elementId] = false;
    }

}
