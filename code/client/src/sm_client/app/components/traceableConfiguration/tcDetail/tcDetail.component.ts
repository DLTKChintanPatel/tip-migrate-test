'use strict';
import lodash from 'lodash';
import { TcDetailService } from './tcDetail.service';
import { TraceableConfigurationService } from '../traceableConfiguration.service';
import { TraceableConfigurationDomain } from '../traceableConfiguration.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TraceableConfigurationCommonController } from '../traceableConfigurationCommon';
import { AfterViewInit, ChangeDetectionStrategy, Component, effect, ElementRef, OnDestroy, OnInit, QueryList, viewChild, viewChildren, signal } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { copyProperties, isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { SerialAssignFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/serialAssignFindForm/serialAssignFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { ReceiverFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { InventoryItemNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.component';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { TipUidFormComponent } from 'src/sm_client/app/components/common/uidForm/tipUidForm.component';
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { SnParamsDomain } from '../../serializedTestInspection/snModuleSetup/snParams/snParams.domain';
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { LowerLevelResponseDTO } from 'src/sm_client/app/common/dataservice/dto/lowerLevelResponseDTO.model';
import { SnUpperLevelDTO } from 'src/sm_client/app/common/dataservice/dto/snUpperLevelDTO.model';
import { SnPwadmin } from 'src/sm_client/app/common/dataservice/domain/snPwadmin.model';
import { SnSetupDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { TipUiSortableOptions, TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { ElementSpecificDataDTO } from 'src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model';
import { TipRiTraceSelectComponent } from 'src/sm_client/app/components/common/tipRiTraceSelect/tipRiTraceSelect.component';
import { CellClickEvent, ColumnEditCellTemplateData, EditorPreparingEvent, RowUpdatedEvent, RowUpdatingEvent } from 'devextreme/ui/data_grid';
import { SfeWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model';
import { WorkOrderQueryResult } from 'src/sm_client/app/common/dataservice/dto/workOrderQueryResult.model';
import { WorkOrderQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model';
import { stringifyWithCircularReference } from 'src/sm_client/app/utils/stringUtils';
import { isValueInList } from 'src/sm_client/app/utils/listUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { priorStepOrdersIncomplete } from 'src/sm_client/app/utils/priorStepOrdersIncompleteUtils';
import { TcLowerLevel } from '../../shopFloorExecution/shopFloorExecution.types';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { SfeFindWorkOrderListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeFindWorkOrderRequestDTO.model';
import { TcGetResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tcGetResponseDTO.model';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { TipSfeIncompleteOperationComponent } from 'src/sm_client/app/components/common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.component';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'tc-detail',
    templateUrl: './tcDetail.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipZoomMemoFormComponent,
        AssetNumberFindFormComponent,
        InventoryItemNumberFindFormComponent,
        DataSegmentFindFormComponent,
        PartNumberFindFormComponent,
        OperationFindFormComponent,
        SerialAssignFindFormComponent,
        WorkOrderFindFormComponent,
        ReceiverFindFormComponent,
        TipSfeIncompleteOperationComponent,
        TipQaUiSignalComponent,
        TipUiSortableComponent,
        TipUidFormComponent,
        TipRiTraceSelectComponent,
        TipAdminUiDrawerComponent,
        TipTrueFalseValueDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush})
export class TcDetail extends TraceableConfigurationCommonController implements OnInit, OnDestroy, AfterViewInit{
    stateParams: any;
    isTcDetailFromChange = signal<boolean>(false);
    enableTcLowerApply: boolean;
    tcLowerAuditGridGenericName: string;
    tcLowerAuditGridContainer: string;
    tcLowerLevelConfigGenericName: string;
    tcLowerLevelGridContainer: string;
    tcUpperLevelAuditGridGenericName: string;
    tcUpperLevelAuditGridContainer: string;
    tcUpperLevelAuditList: SnUpperLevelDTO[];
    deletedLowerLevelList: any[];
    snLowerLevelEntry: any;
    isOperationalizedBom: boolean;
    snUpperLevelFilter: any = {};
    oldSnUpperLevelFilter: any;
    snUpperLevel = signal<any>({});
    tcLowerLevelList: TcLowerLevel[];
    tcModifiedLowerLevelList: any[];
    isUpperLevelCommentsChange: boolean;
    otherFilter: any;
    sortableObptions3: any;
    snSetupObj: SnSetupDTO;
    snPwadmin: SnPwadmin;
    opStepSub: boolean;
    tiOnly: boolean;
    tiMissing: boolean;
    partNumFilter: string;
    workOrderMRUValues: any;
    receiverNumberMRUValues: any;
    warningMessageYesNo: string;
    allowShowConfirmRow = signal<boolean>(false);
    savedEnableConfirmRow = signal<boolean>(false);
    enableConfirmRow = signal<any>(false);
    showConfirmRow = signal<any>(false);
    showUnconfirmRow = signal<boolean>(false);
    uidLowerEnabled = signal<boolean>(false);
    uidUpperEnabled = signal<boolean>(false);
    targetRow: TcLowerLevel;
    isFromUIConfig: boolean;
    stateName: string;
    snParamsDomain: any;
    gridCanEdit = signal<boolean>(false);
    userCanEditLower = signal<boolean>(false);
    selectBOMPartRevContainer: string;
    tcLowerAuditList: LowerLevelResponseDTO[];
    nextId: number;
    upperLevelAuditComments: string;
    lowerLevelAuditComments:string;
    tcLowerLevelGridConfig = signal<TipGridConfig<any> | null>(null);
    bomPartRevGridConfig = signal<TipGridConfig<any> | null>(null);
    confirmRowButtonClicked: boolean;
    self: any;
    upperLevelAuditTextArea: any;
    lowerLevelAuditTextArea: any;
    upperLevelAuditAttachSettings: any;
    lowerLevelAuditAttachSettings: any;
    upperLevelFilterElements: any;
    lowerLevelEntryElements: any;
    configurationComplete = signal<boolean>(false);
    isScreenViewOnly = signal<boolean>(false);
    private lastSyncedViewOnlyState: boolean | null = null;
    upperLevelTextArea: any;
    lowerLevelTextArea:any;
    upperLevelAttachSettings: any;
    lowerLevelAttachSettings: any;
    currentLowerRecord: any;
    lowerRowData: any;
    currentLowerRecordOrig: TcLowerLevel;
    lowerGridResults: any;
    customEditField: any;
    oldDataForCancel: any;
    oldLlSerialNumber: any;
    evaluatedLowerRecord: TcLowerLevel;
    isTcLowerUpdated: boolean;
    latestSnUpperLevel: any;
    errorMessageKeyValue: string;
    tcUpperLevelAuditGridConfig = signal<TipGridConfig<any> | null>(null);
    tcLowerAuditGridConfig = signal<TipGridConfig<any> | null>(null);
    deviceApprovalListGridConfig = signal<TipGridConfig<any> | null>(null);
    deviceApprovalListGridData: any;
    isSerialized: boolean;
    selectedRow: any;
    password: string;
    filterLockedUpperLevels: any[];
    failedOpCodeList: any[];
    warningMessage: string;
    modifyTcRecord = signal<any>({});
    itemMasterRec = signal<any>({});
    partSelectWarnMessage: string;
    newTcRecord = signal<any>({});
    currentState: string;
    ulPartRevFromServer: any;
    isTraceBomConfirmed:any;
    specifyUseTraceBom: boolean;
    skipValidation: boolean;
    private isReturningFocusToOpCode: boolean = false;
    warningMessageYesNo2: string;
    softWarningClickYes2: any;
    softWarningClickNo2: any;
    forModifyKeyData: boolean;
    llPartNumberFindFormOpened: boolean;
    lowerLevelToSet: any;
    serialAssignListGridData: any;
    receiverFindFromLowerLevelGrid: boolean;
    woFindFromLowerLevelGrid: boolean;
    warningMessage2: string;
    warningMessageYesNo3: string;
    snBOMUpperList: any[];
    upperLevelUidForm: any;
    adminDrawerView: TipQaUiElement[];
    upperLevelView: TipQaUiElement[] = [];
    lowerLevelView: TipQaUiElement[];
    lookUpUIElementById: Map<any,any>;
    customElementData: any;
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsUpperLevelView: any;
    sortableOptionsLowerLevelView: any;
    receiving: boolean;
    updating: boolean;
    movedFromView: string;
    operationFindFormParams: {};
    requiredCustomElementWarningMessage: any;
    onlyToleranceVal: any;
    toleranceValidationWarningMessages: any;
    onlyRequiredVal: any;
    tcLowerLevelListGridHelper = signal<GridHelper | null>(null);
    deviceApprovalListGridGenericName: string;
    deviceApprovalListGridContainer: string;
    recordSaved: any;
    oldTcLowerLevel: TcLowerLevel;
    thisContext = this;
    recordLockIsProcessing: boolean = false;

    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);
    tcLowerLevelGrid = viewChild<GridComponent>('tcLowerLevelGrid');
    tcLowerAuditGrid = viewChild<GridComponent>('tcLowerAuditGrid');
    incompOpGrid = viewChild<GridComponent>('incompOpGrid');
    tcUpperLevelAuditGrid = viewChild<GridComponent>('tcUpperLevelAuditGrid');
    deviceApprovalListGrid = viewChild<GridComponent>('deviceApprovalListGrid');
    selectBOMPartRev = viewChild<GridComponent>('selectBOMPartRev');

    zoomMemoForm = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    zoomElement: TipQaUiElement;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormComponent = viewChild<OperationFindFormComponent>(OperationFindFormComponent);

    serialAssignFindForm = new LazyLoadedChildHelper<SerialAssignFindFormComponent>();
    serialAssignFindFormComponent = viewChild<SerialAssignFindFormComponent>(SerialAssignFindFormComponent);

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormComponent = viewChild<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);

    receiverFindForm = new LazyLoadedChildHelper<ReceiverFindFormComponent>();
    receiverFindFormComponent = viewChild<ReceiverFindFormComponent>(ReceiverFindFormComponent);

    inventoryItemNumberFindForm = new LazyLoadedChildHelper<InventoryItemNumberFindFormComponent>();
    inventoryItemNumberFindFormComponent = viewChild<InventoryItemNumberFindFormComponent>(InventoryItemNumberFindFormComponent);

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormComponent = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);

    tipUidFormComponent = viewChild<TipUidFormComponent>(TipUidFormComponent);

    uidForm = new LazyLoadedChildHelper<TipUidFormComponent>();
    uidFormSignal = viewChild<TipUidFormComponent>(TipUidFormComponent);

    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    dataSegmentFindFormComponent = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);

	 upperLevelAuditModal = viewChild<ElementRef>('upperLevelAuditModal');

     devicesNotApproved = viewChild<ElementRef>('devicesNotApproved');
     forcePasswordModal = viewChild<ElementRef>('forcePasswordModal');
     lowerAuditModal = viewChild<ElementRef>('lowerAuditModal');
     tcModifyKeyDataModal = viewChild<ElementRef>('tcModifyKeyDataModal');
     tcCreateModal = viewChild<ElementRef>('tcCreateModal');
     bomPartRevModal = viewChild<ElementRef>('bomPartRevModal');
     processReportModal = viewChild<ElementRef>('processReport');
     shelfLifeUpdateModal = viewChild<ElementRef>('shelfLifeUpdateModal');
     stockRoomLocationField = viewChild<ElementRef>('stockRoomLocation');
     incompleteOpModalTcDetail = viewChild<ElementRef>('incompleteOpModalTcDetail');
     incompleteOpCodeGridId: string;
     priorOpNotCompletedMsg: string;

     adminUiDrawerComponent = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
     testInspectWarningMessWithGrid = viewChild<ElementRef>('testInspectWarningMessWithGrid');

     warningMessageModal = viewChild<ElementRef>('warningMessageYesNoModal3');

     upperLevelAuditAttachment = viewChild<TipAttachmentBarComponent>('upperLevelAuditAttachment');
     upperLevelCommentsContainer1 = viewChild<DxHtmlEditorComponent>('upperLevelCommentsContainer1');

     lowerLevelAuditAttachment = viewChild<TipAttachmentBarComponent>('lowerLevelAuditAttachment');
     lowerLevelCommentsContainer1 = viewChild<DxHtmlEditorComponent>('lowerLevelCommentsContainer1');

     modifytcUpperLevelcomments = viewChild<DxHtmlEditorComponent>('modifytcUpperLevelcomments');
     newUpperLevelCommentsContainer = viewChild<DxHtmlEditorComponent>('newUpperLevelCommentsContainer');

     tipRiTraceSelectComponent = new LazyLoadedChildHelper<TipRiTraceSelectComponent>();
     tipRiTraceSelectComponentSignal = viewChild<TipRiTraceSelectComponent>(TipRiTraceSelectComponent);

    constructor ( public tcDetailService:TcDetailService, public snparamsdomain: SnParamsDomain,
        public sfeDomain: ShopFloorExecutionDomain, public traceableConfigurationService: TraceableConfigurationService,
        public domain:TraceableConfigurationDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, protected router: Router) {
        super( "tcDetail", domain, traceableConfigurationService, tipSharedService, router );
        this.tcDetailService = tcDetailService;
        this.notificationService = notificationService;
        this.snParamsDomain = snparamsdomain;

        // LazyLoadedChildHelper effect initialization
        effect(() => {
            const component = this.partNumberFindFormComponent();
            if (component) {
                this.partNumberFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.operationFindFormComponent();
            if (component) {
                this.operationFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.serialAssignFindFormComponent();
            if (component) {
                this.serialAssignFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.workOrderFindFormComponent();
            if (component) {
                this.workOrderFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.receiverFindFormComponent();
            if (component) {
                this.receiverFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.inventoryItemNumberFindFormComponent();
            if (component) {
                this.inventoryItemNumberFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.assetNumberFindFormComponent();
            if (component) {
                this.assetNumberFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.uidFormSignal();
            if (component) {
                this.uidForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.dataSegmentFindFormComponent();
            if (component) {
                this.dataSegmentFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.adminUiDrawerComponent();
            if (component) {
                component.handleAdminUIPaneOpenClose('SNParamsTcDetailParentId', false);
            }
        });

        effect(() => {
            const component = this.tipRiTraceSelectComponentSignal();
            if (component) {
                this.tipRiTraceSelectComponent.componentSetter(component);
            }
        });

        effect(() => {
            this.refreshDataSource();
            const sfe = this.domain.externalDomain as ShopFloorExecutionDomain | null;
            sfe?.sfeViewOnly?.();
            sfe?.userHasSkill?.();
            if (this.userData?.menuAccessMap?.SNfrmSnConfiguration5) {
                this.applyMenuItemAccess();
            }
        });
    }
    ngOnInit(): void {
        super.onInit();
        this.nextId = 0;
       this.currentState= this.tipSharedService.stateInfoService.getCurrentState();
       this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
       this.domain.accessType.set(
           this.stateParams?.accessType
           ?? this.userData?.menuAccessMap?.SNfrmSnConfiguration5?.accessType
           ?? 'V'
       );

       this.self =this;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
       this.isTcDetailFromChange.set(false);

       this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
       this.enableTcLowerApply = false;
       this.domain.deviceApprovalForCompletion = false;
       this.isTcLowerUpdated = false;
       this.domain.isNewRow = false;
       this.findFormLoaded = {};

       this.domain.showEventIntervalSegments.set(false);

       if (this.domain.fullView == null || this.domain.fullView == undefined) {
           this.domain.fullView = true;
       }

       this.tcLowerAuditGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_LOWER_AUDIT_GRID_CONTAINER;
       this.tcLowerAuditGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_LOWER_AUDIT_GRID_GENERIC_NAME;

       this.tcLowerLevelGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_LOWER_LEVEL_GRID_CONTAINER;
       this.tcLowerLevelConfigGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_LOWER_LEVEL_GRID_GENERIC_NAME;

       this.tcUpperLevelAuditGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_UPPER_LEVEL_GRID_CONTAINER;
       this.tcUpperLevelAuditGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TC_UPPER_LEVEL_GRID_GENERIC_NAME;

       this.deviceApprovalListGridContainer = 'deviceApprovalListGridContainer';
       this.deviceApprovalListGridGenericName = 'deviceApprovalListGridGenericName';
       this.tcUpperLevelAuditList = [];

       this.deletedLowerLevelList = [];

       this.snUpperLevelFilter = {
           "ulLotCode":        null,
           "ulSerialNumber":   null,
           "ulHeatCode":       null,
           "ulDateCode":       null,
           "workOrder":        null,
           "ulReceiverNumber": null,
           "ulTraceCode":      null,
           "ulPartNumber":     null
       };
       this.oldSnUpperLevelFilter = {
           "ulLotCode":        null,
           "ulSerialNumber":   null,
           "ulHeatCode":       null,
           "ulDateCode":       null,
           "workOrder":        null,
           "ulReceiverNumber": null,
           "ulTraceCode":      null,
           "ulPartNumber":     null
       };
       this.snLowerLevelEntry = {};
       this.isOperationalizedBom = false;
       this.otherFilter = {
           "opStepSub": false
       };

       this.sortableObptions3 = {
           "disabled": true
       };

       this.snUpperLevel.set({});
       this.domain.tcLowerLevelList.set([]);
       this.tcModifiedLowerLevelList = [];

       this.isUpperLevelCommentsChange = false;

       this.domain.upperLevelComments = "";
       this.domain.lowerLevelComments = "";
       this.snSetupObj = {};
       this.snPwadmin = {};
       this.getPwadmin();
       this.opStepSub = false;
       this.massDataEntry.set(false);
       this.tiOnly = false;
       this.tiMissing = false;
       this.partNumFilter = '';
       this.partNumberMRUValues = this.angularDataService.getMRUList( "partNumberMRU" );
       this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
       this.receiverNumberMRUValues = this.angularDataService.getMRUList( "receiverNumberMRU" );
       this.warningMessage = "";
       this.warningMessageYesNo = "";

       if ( !this.domain.snSetup ) {
           //If user is comming from IP result screen
           this.domain.snSetup = this.stateParams.snSetup ? this.stateParams.snSetup : null;
       }
       if ( !this.domain.snPwadmin ) {
           //If user is comming from IP result screen
           this.domain.snPwadmin = this.stateParams.snPwadmin ? this.stateParams.snPwadmin : null;
       }
       this.allowShowConfirmRow.set( this.domain.snSetup && this.domain.snSetup.enableLowerQaConfirm === 'T' );
       this.savedEnableConfirmRow.set( this.domain.snPwadmin && this.allowShowConfirmRow() && this.domain.snPwadmin.allowLowerQaConfirm === 'T' );
       this.enableConfirmRow.set(this.savedEnableConfirmRow());
       this.showConfirmRow.set(this.allowShowConfirmRow());
       this.showUnconfirmRow.set(false);
       // CRITICAL FIX: Read stateToReturn from stateParams (Test/Inspection passes it as URL param)
       if (this.stateParams.stateToReturn) {
           this.domain.stateToReturn = this.stateParams.stateToReturn;
       } else {
           this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.tipSharedService.stateInfoService.stateInfo.previousState;
       }
       this.uidLowerEnabled.set(false);
       this.uidUpperEnabled.set(false);
       this.targetRow = null;

       // TWJ-2345
       this.isFromUIConfig = false;
       this.stateName = this.tipSharedService.stateInfoService.stateInfo.currentState;
       if (this.stateName.includes('snparamsuiconfig')) {
           this.snUpperLevel.set({});
           this.isFromUIConfig = true;

           this.domain.clear();
           this.setLanguageFromUiConfiguration();
       }

       this.subscribeToEventQueueService(this.domain, "UI_CONFIG_LANGUAGE_CHANGED", (event) => {
           this.setLanguageFromUiConfiguration();
       });

       this.refreshDataSource.update(v => v + 1);
       this.gridCanEdit.set(this.userCanEditLower());
       if (this.domain.externalDomain == null && this.domain.accessType() != 'E') {
           this.userCanEditLower.set(false);
           this.gridCanEdit.set(this.userCanEditLower());
       }

       this.selectBOMPartRevContainer = "selectBOMPartRevContainerForTc";

       this.tcLowerAuditList = [];
       this.defaultUiFields();
       this.domain.tcLowerLevelList.set([]);

       this.massDataEntry.set(this.tipSharedService.stateInfoService.stateInfo.currentState.includes("traceconfigmassdataentry"));

       let promise1 = this.getSnSetUp();
       let promise2 = this.getSnPwadmin();
       let promise3 = this.getTcLowerLevelList();
       Promise.all([ promise1, promise2, promise3 ]).then(() => {
           this.refreshDataSource.update(v => v + 1);
           this.initAttachmentBars();

           this.bomPartRevGridConfig.set(this.getBomPartRevisionGrid( this.lang() ));

           this.loadUpperLevelCommentAttachments(this.domain.tcSelectedRow);
           this.loadLowerLevelCommentAttachments(null);
           this.activate();

           this.upperLevelAuditComments = "";
           this.lowerLevelAuditComments = "";
           this.initAuditAttachmentBars();

           if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("traceconfigmassdataentry")) {
               setTimeout(() => {
                  // this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig(this.lang());
                   setTimeout(() => {
                       this.selectMassDataEntry();

                   this.filterChange();
                   }, 0);

               }, 2000);
           } else {

               this.filterChange();
           }

           if (this.domain.finishedDeviceApproval) {
               this.selectMassDataEntry();
               this.domain.finishedDeviceApproval = false;
               this.showDeviceApproval();
           }
           this.initializeUILayout();
       });

       this.subscribeToEventQueueService(this.domain, "GET_TC_LOWER_LEVEL_LIST", (event) => {
               if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration.sfetcdetail")) {
               this.getTcLowerLevelList();
           }
       });

       this.subscribeToEventQueueService(this.domain, "TRIGGER_DEVICE_APPROVAL", (event) => {
           this.triggerDeviceApprovalAfterTcComplete();
       });



       this.subscribeToEventQueueService(this.sfeDomain, "OPERATION_CHANGED", (event) => {
               if (this.domain.isShopFloorTc()) {
               this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetclist']);
           }
       });

       this.subscribeToEventQueueService(this.snParamsDomain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", (recordSaved) => {

            if (recordSaved.payload) {
            this.saveConfiguration();
           } else {
               this.initializeUILayout();
           }
       });

       this.confirmRowButtonClicked = false;
       this.incompleteOpCodeGridId = "incompleteOpModalTcDetail";
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }
    ngAfterViewInit(): void {
        const tcLowerGrid = this.tcLowerLevelGrid();
        const processReport = this.processReportModal();
        const stockRoom = this.stockRoomLocationField();
        const shelfLifeModal = this.shelfLifeUpdateModal();

        if (tcLowerGrid) this.domain.tcLowerLevelGrid = tcLowerGrid;
        if (processReport) this.domain.processReport = processReport;
        if (stockRoom) this.domain.stockRoomLocation = stockRoom;
        if (shelfLifeModal) this.domain.shelfLifeUpdateModal = shelfLifeModal;
        this.initAuditAttachmentBars();
        this.setEditorConfigForUpperComm1();
        this.setEditorConfigForLowerComm1();
        this.setEditorConfigForModifyUpperCom();
        this.setEditorConfigForNewUpperCom();

        if ( this.domain.isShopFloorTc() ) {
            this.domain.externalDomain = this.sfeDomain;
            if ( this.domain.externalDomain ) {
                this.domain.externalDomain.tab = 'TC';
            }
            this.refreshDataSource.update(v => v + 1);

            if ( this.domain.externalDomain.currentOperationInfo.operation && this.domain.externalDomain.currentOperationInfo.operation.limitConfigAccess == 'F' || ( (this.domain.externalDomain.currentOperationInfo.operation) && ( this.domain.externalDomain.currentOperationInfo.operation.limitConfigAccess == 'T' ) && ( this.domain.snPwadmin.allowLimitOpcodeConfigs == 'T' ) ) ) {
            } else {
                this.warningMessage = "You can't view selected Traceable Configuration";
                this.navigate(['/app/error'], { "data": this.warningMessage });
            }
        } else {
            this.domain.externalDomain = null;
            this.refreshDataSource.update(v => v + 1);
        }
    }

    populateDataSource(){
        if (!this.tcLowerLevelGrid()) return;
        this.tcLowerLevelListGridHelper.set(new GridHelper(this.angularDataService, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName, this.tcLowerLevelGrid().getGridInstance()));
        this.domain.tcLowerLevelListGridDataSource = new TipGridDataSource(
            this.domain.getLowerLevelOriginalGridData.bind(this.domain),
            this.domain.getLowerLevelCurrentGridResults.bind(this.domain),
            this.domain.getLowerLevelCurrentSelectedRecord.bind(this.domain),
            this.domain.getLowerLevelCurrentRecordIndex.bind(this.domain),
            this.domain.setLowerLevelCurrentGridResults.bind(this.domain),
            this.domain.setLowerLevelCurrentSelectedRecord.bind(this.domain),
            this.domain.setLowerLevelCurrentRecordIndex.bind(this.domain),
        );

        this.tcLowerLevelGridConfig.set(this.getLowerLevelGridConfig(this.lang()));
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "snParamsDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    // Helper methods for updating signals in templates
    updateProcessReport(updates: Partial<any>) {
        this.processReport.update(current => ({...current, ...updates}));
    }

    updateShelfLifeUpdateModalData(updates: Partial<any>) {
        this.shelfLifeUpdateModalData.update(current => ({...current, ...updates}));
    }

    updateModifyTcRecord(updates: Partial<any>) {
        this.modifyTcRecord.update(current => ({...current, ...updates}));
    }

    updateNewTcRecord(updates: Partial<any>) {
        this.newTcRecord.update(current => ({...current, ...updates}));
    }

    updateItemMasterRec(updates: Partial<any>) {
        this.itemMasterRec.update(current => ({...current, ...updates}));
    }

    allowComplete () {
        return !(this.isScreenViewOnly() || this.hasEditData() || this.enableTcLowerApply || this.configurationComplete() ||
            this.domain.snPwadmin.allowConfigComplete != 'T' || (this.domain.externalDomain == null && this.domain.accessType() != 'E'));
    }

    initAuditAttachmentBars () {
        this.upperLevelAuditTextArea = {
            "id":            "upperLevelAuditTextArea",
            "isReadOnly":    true,
            "dataSource":    this,
            "bindValue":     "upperLevelAuditComments",
            "ngChangeEvent": "updateUpperLevelAuditCommentsText"
        };

        this.lowerLevelAuditTextArea = {
            "id":            "lowerLevelAuditTextArea",
            "isReadOnly":    true,
            "dataSource":    this,
            "bindValue":     "lowerLevelAuditComments",
            "ngChangeEvent": "updateLowerLevelAuditCommentsText"
        };

        this.upperLevelAuditAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.lowerLevelAuditAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.upperLevelAuditAttachSettings );
        this.setupAttachBars( this.lowerLevelAuditAttachSettings );
    }

    loadUpperLevelAuditCommentAttachments ( upperLevelData ) {
        if ( upperLevelData ) {
            this.upperLevelAuditAttachSettings.attachmentGrp = upperLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         upperLevelData.ulConfigMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                this.tcDetailService.getMemoText( upperLevelTextReqDto )
                    .subscribe( data => {
                        this.upperLevelAuditComments = data.text;
                    } );
            } else {
                this.upperLevelAuditComments = '';
            }
        }
    }

    loadLowerLevelAuditCommentAttachments ( lowerLevelData ) {
        if ( lowerLevelData ) {
            this.lowerLevelAuditAttachSettings.attachmentGrp = lowerLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         lowerLevelData.llCustMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                this.tcDetailService.getMemoText( upperLevelTextReqDto )
                    .subscribe( data => {
                        this.lowerLevelAuditComments = data.text;
                    } );
            } else {
                this.lowerLevelAuditComments = '';
            }
        }
    }

    lockUlConfigCmnt ( configurationComplete ) {
        /*
         when  "Lock Upper Level Comments" is selected
         this.domain.snSetup.lockUlConfigCmnt == 'T';
         then
        isLockUlConfigCmnt = true;

         when  "Lock Upper Level Comments" is not selected
         this.domain.snSetup.lockUlConfigCmnt == 'F';
         then
        isLockUlConfigCmnt = false;
       */

        let isLockUlConfigCmnt = true;
        if ( this.domain.snSetup && this.domain.snSetup.lockUlConfgCmnt == 'T' ) {
            isLockUlConfigCmnt = true;
        }

        if ( this.domain.snSetup && this.domain.snSetup.lockUlConfgCmnt == 'F' ) {
            isLockUlConfigCmnt = false;
        }
        return ( ( ( ( typeof ( configurationComplete ) == "undefined" ) || ( configurationComplete == false ) ) && isLockUlConfigCmnt == false ) ? false : true );
    }

    lockPartRev ( configurationComplete ) {
        /*
             when  "Lock Part Revision" is selected
             this.domain.snSetup.lockPartRev == 'T';
             then
           isLockPartRev = true;

             when  "Lock Part Revision" is not selected
             this.domain.snSetup.lockPartRev == 'F';
             then
           isLockPartRev = false;
           */
        let isLockPartRev = true;
        if ( this.domain.snSetup && this.domain.snSetup.lockPartRev == 'T' ) {
            isLockPartRev = true;
        }

        if ( this.domain.snSetup && this.domain.snSetup.lockPartRev == 'F' ) {
            isLockPartRev = false;
        }
        return ( ( ( ( typeof ( configurationComplete ) == "undefined" ) || ( configurationComplete == false ) ) && isLockPartRev == false ) ? false : true );
    }

    defaultUiFields () {
        let showTraceCodes = this.domain.showTraceCodes();

        this.upperLevelFilterElements = [
            {
                "id":             1,
                "elementType":    "sectionHeader",
                "displayLabelID": "UPPER_LEVEL_FILTERS",
                "isVisible":      true,
            }, {
                "id":              2,
                "elementType":     "input",
                "displayLabelID":  "LOT_CODE",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "ngBlurEvent": this.upperLevelFilterChanged.bind(this),
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":       "ulLotCode",
            }, {
                "id":              3,
                "elementType":     "checkbox",
                "displayLabelID":  "CURRENT_OPERATION_STEP_ORDER_SUB_STEP_ORDER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "dataSource":  this.otherFilter,
                "bindValue":       "opStepSub",
                "ngBlurEvent": this.upperLevelFilterChanged.bind(this)
            },
            {

                "id":              4,
                "elementType":     "input",
                "displayLabelID":  "SERIAL_NUMBER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "ngBlurEvent": this.upperLevelFilterChanged.bind(this),
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":       "ulSerialNumber",
            },
            {
                "id":              5,
                "elementType":     "input",
                "displayLabelID":  "HEAT_CODE",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "ngBlurEvent": this.upperLevelFilterChanged.bind(this),
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":       "ulHeatCode",
            }, {
                "id":              6,
                "elementType":     "input",
                "displayLabelID":  "DATE_CODE",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "ngBlurEvent": this.upperLevelFilterChanged.bind(this),
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":       "ulDateCode",
            }, {
                "id":              7,
                "elementType":     "input",
                "displayLabelID":  "WORK_ORDER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "ngBlurEvent": this.upperLevelFilterChanged.bind(this),
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":       "workOrder",
            }, {
                "id":              8,
                "elementType":     "input",
                "displayLabelID":  "RECEIVER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "ngBlurEvent": this.upperLevelFilterChanged.bind(this),
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":       "ulReceiverNumber",
            }, {
                "id":              9,
                "elementType":     "input",
                "displayLabelID":  "TRACE_CODE",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "ngBlurEvent": this.upperLevelFilterChanged.bind(this),
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":       "ulTraceCode",
            // }, {
            //     "id":             19,
            //     "elementType":    "input",
            //     "displayLabelID": "PART_NUMBER",
            //     "isVisible":      showTraceCodes,
            //     "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
            //     "dataSourceName": "snUpperLevelFilter",
            //     "bindValue":      "ulPartNumber",
            }
        ];

        this.lowerLevelEntryElements = [
            {
                "id":             10,
                "elementType":    "sectionHeader",
                "displayLabelID": "LOWER_LEVEL_DATA_ENTRY",
                "isVisible":      true,
            }, {
                "id":               11,
                "elementType":      "button",
                "displayLabelID":   "DEFAULT_ALL_SELECTED",
                "isVisible":        true,
                "isDisabled":       (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "ngClickEvent": this.defaultAllSelected.bind(this)
            }, {
                "id":          12,
                "elementType": "filler",
                "isVisible":   true
            }, {
                "id":             13,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "dataSource": this.snLowerLevelEntry,
                "bindValue":      "lotCode",
            }, {
                "id":             14,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "dataSource": this.snLowerLevelEntry,
                "bindValue":      "heatCode",
            }, {
                "id":             15,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "dataSource": this.snLowerLevelEntry,
                "bindValue":      "dateCode",
            }, {
                "id":             16,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "dataSource": this.snLowerLevelEntry,
                "bindValue":      "workOrder",
            }, {
                "id":             17,
                "elementType":    "input",
                "displayLabelID": "RECEIVER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "dataSource": this.snLowerLevelEntry,
                "bindValue":      "receiverNumber",
            }, {
                "id":             18,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType() != 'E'),
                "dataSource": this.snLowerLevelEntry,
                "bindValue":      "traceCode",
            }
        ];

        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.upperLevelFilterElements );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.lowerLevelEntryElements );
    }

    async defaultAllSelected() {
        let rows: TcLowerLevel[] = this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData();
        const rowsCopy = lodash.cloneDeep(rows);
        let changed = false;
        for (let row of rows) {
            if (row.isConfigComplete !== 'T') {
                if (this.snLowerLevelEntry.lotCode && this.snLowerLevelEntry.lotCode !== row.lotCode) {
                    this.handleLotCodeChange(row, this.snLowerLevelEntry.lotCode);
                    row.lotCode = this.snLowerLevelEntry.lotCode;
                    row.validateLotCode = true;
                    changed = true;
                    row.isModified = true;
                }
                if (this.snLowerLevelEntry.heatCode && this.snLowerLevelEntry.heatCode !== row.heatCode) {
                    row.heatCode = this.snLowerLevelEntry.heatCode;
                    row.validateHeatCode = true;
                    changed = true;
                    row.isModified = true;
                }
                if (this.snLowerLevelEntry.dateCode && this.snLowerLevelEntry.dateCode !== row.dateCode) {
                    row.dateCode = this.snLowerLevelEntry.dateCode;
                    row.validateDateCode = true;
                    changed = true;
                    row.isModified = true;
                }
                if (this.snLowerLevelEntry.workOrder && this.snLowerLevelEntry.workOrder !== row.workOrder) {
                    row.workOrder = this.snLowerLevelEntry.workOrder;
                    row.validateWorkOrder = true;
                    changed = true;
                    row.isModified = true;
                }
                if (this.snLowerLevelEntry.receiverNumber && this.snLowerLevelEntry.receiverNumber !== row.receiverNumber) {
                    row.receiverNumber = this.snLowerLevelEntry.receiverNumber;
                    row.validateReceiverNumber = true;
                    changed = true;
                    row.isModified = true;
                }
                if (this.snLowerLevelEntry.traceCode && this.snLowerLevelEntry.traceCode !== row.traceCode) {
                    row.traceCode = this.snLowerLevelEntry.traceCode;
                    row.validateTraceCode = true;
                    changed = true;
                    row.isModified = true;
                }
            }
        }

        if (!changed) {
            return;
        }

        const shouldContinue = await this.tcDetailService.validateChanges(this);
        if (!shouldContinue) {
            rows.forEach((row, i) => copyProperties(rowsCopy[i], row));
        } else {
            this.isTcLowerUpdated = true;
            for (let row of rows) {
                this.clearQaConfirmedFields(row);
                this.updateModifiedRow(this.tcDetailService.convertRow(row, false, true, false));
            }
        }

        rows.forEach(row => {
            row.validateHeatCode = false;
            row.validateDateCode = false;
            row.validateTraceCode = false;
            row.validateLotCode = false;
            row.validateWorkOrder = false;
            row.validateReceiverNumber = false;
        });
    }

    // separate method because filterChange method expects a scope/context as first param and current tipui will always send an event in that place
    upperLevelFilterChanged(): void {
        this.filterChange();
    }

    filterChange ( self?:any ) {
        if ( !self ) {
            self = this;
        }

        let opFilter = null;
        let tiOnlyFilter = null;
        let tiMissingFilter = null;
        let partFilter = null;
        let lotCodeFilter = null;
        let serialNumberFilter = null;
        let heatCodeFilter = null;
        let dateCodeFilter = null;
        let receiverFilter = null;
        let traceCodeFilter = null;
        let workOrderFilter = null;

        let comboFilter = null;

        if ( self.opStepSub ) {
            if ( self.domain.externalDomain && self.domain.externalDomain.currentOperationInfo && self.domain.externalDomain.currentOperationInfo.woOperationStepRecord ) {
                let currentOp = self.domain.externalDomain.currentOperationInfo.woOperationStepRecord;
                opFilter = [

                    [ "stepOrder", "=", currentOp.stepOrder ]

                ];
            }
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
                [ "traceByInventoryItemNumber", true ],
                "or",
                [ "traceByTraceCode", true ],
                "or",
                [ "traceByUid", true ],
                "or",
                [ "traceByWorkOrder", true ]
            ];
        }
        if ( self.tiMissing ) {
            tiMissingFilter = [
                [ [ "traceByDateCode", true ], [ "dateCode", "" ] ],
                "or",
                [ [ "traceByDateCode", true ], [ "dateCode", null ] ],
                "or",
                [ [ "traceByHeatCode", true ], [ "heatCode", "" ] ],
                "or",
                [ [ "traceByHeatCode", true ], [ "heatCode", null ] ],
                "or",
                [ [ "traceByLotCode", true ], [ "lotCode", "" ] ],
                "or",
                [ [ "traceByLotCode", true ], [ "lotCode", null ] ],
                "or",
                [ [ "traceByReceiverNumber", true ], [ "receiverNumber", "" ] ],
                "or",
                [ [ "traceByReceiverNumber", true ], [ "receiverNumber", null ] ],
                "or",
                [ [ "traceBySerialNumber", true ], [ "llSerialNumber", "" ] ],
                "or",
                [ [ "traceBySerialNumber", true ], [ "llSerialNumber", null ] ],
                "or",
                [ [ "traceByTraceCode", true ], [ "traceCode", "" ] ],
                "or",
                [ [ "traceByTraceCode", true ], [ "traceCode", null ] ],
                "or",
                [ [ "traceByUid", true ], [ "storedUid", "" ] ],
                "or",
                [ [ "traceByUid", true ], [ "storedUid", null ] ],
                "or",
                [ [ "traceByWorkOrder", true ], [ "workOrder", "" ] ],
                "or",
                [ [ "traceByWorkOrder", true ], [ "workOrder", null ] ]
            ];
        }
        if ( self.partNumFilter ) {
            partFilter = [ "llPartNumber", "startswith", self.partNumFilter ];
        }

        if ( self.snUpperLevelFilter.ulLotCode ) {
            lotCodeFilter = [ "ulLotCode", "startswith", self.snUpperLevelFilter.ulLotCode ];
        }

        if ( self.snUpperLevelFilter.ulSerialNumber ) {
            serialNumberFilter = [ "ulSerialNumber", "startswith", self.snUpperLevelFilter.ulSerialNumber ];
        }

        if ( self.snUpperLevelFilter.ulHeatCode ) {
            heatCodeFilter = [ "ulHeatCode", "startswith", self.snUpperLevelFilter.ulHeatCode ];
        }

        if ( self.snUpperLevelFilter.ulDateCode ) {
            dateCodeFilter = [ "ulDateCode", "startswith", self.snUpperLevelFilter.ulDateCode ];
        }

        if ( self.snUpperLevelFilter.ulReceiverNumber ) {
            receiverFilter = [ "ulReceiverNumber", "startswith", self.snUpperLevelFilter.ulReceiverNumber ];
        }

        if ( self.snUpperLevelFilter.ulTraceCode ) {
            traceCodeFilter = [ "ulTraceCode", "startswith", self.snUpperLevelFilter.ulTraceCode ];
        }

        if ( self.snUpperLevelFilter.workOrder ) {
            workOrderFilter = [ "workOrder", "startswith", self.snUpperLevelFilter.workOrder ];
        }

        if ( opFilter || tiOnlyFilter || tiMissingFilter || partFilter || lotCodeFilter || serialNumberFilter || heatCodeFilter || dateCodeFilter || receiverFilter || traceCodeFilter || workOrderFilter ) {
            self.domain.prevComboFilterAppliedOnLowerLevelGrid = true;
            comboFilter = [];
            if ( opFilter ) {
                comboFilter.push( opFilter );
            }
            if ( tiOnlyFilter ) {
                comboFilter.push( tiOnlyFilter );
            }
            if ( tiMissingFilter ) {
                comboFilter.push( tiMissingFilter );
            }
            if ( partFilter ) {
                comboFilter.push( partFilter );
            }
            if ( lotCodeFilter ) {
                comboFilter.push( lotCodeFilter );
            }
            if ( serialNumberFilter ) {
                comboFilter.push( serialNumberFilter );
            }
            if ( heatCodeFilter ) {
                comboFilter.push( heatCodeFilter );
            }
            if ( dateCodeFilter ) {
                comboFilter.push( dateCodeFilter );
            }
            if ( receiverFilter ) {
                comboFilter.push( receiverFilter );
            }
            if ( traceCodeFilter ) {
                comboFilter.push( traceCodeFilter );
            }
            if ( workOrderFilter ) {
                comboFilter.push( workOrderFilter );
            }
        }

        if ( !self.massDataEntry() ) {
            let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
            if ( dataGrid && comboFilter ) {
                dataGrid.filter( comboFilter );
            } else if ( dataGrid && dataGrid.getDataSource() && !comboFilter && self.domain.prevComboFilterAppliedOnLowerLevelGrid ) {
                self.domain.prevComboFilterAppliedOnLowerLevelGrid = false;
                dataGrid.clearFilter();
            }
        } else {
            if ( self.checkSnUpperLevelFilterChange() ) {
                self.updateOldSnUpperLevelFilter();
                let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
                if ( dataGrid ) {
                    dataGrid.filter( comboFilter );
                }
            } else {
                let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
                if ( dataGrid ) {
                    dataGrid.filter( comboFilter );
                }
            }
        }
    }

    initAttachmentBars () {
        this.upperLevelTextArea = {
            "id":            "upperLevelTextArea",
            "isReadOnly":    this.isUpperCommentReadOnly(),
            "dataSource":    this.domain,
            "bindValue":     "upperLevelComments",
            "ngChangeEvent": "updateUpperLevelCommentsText"
        };

        this.lowerLevelTextArea = {
            "id":            "lowerLevelTextArea",
            "isReadOnly":    this.isLowerCommentReadOnly(),
            "dataSource":    this,
            "bindValue":     "lowerLevelComments",
            "ngChangeEvent": "updateLowerLevelCommentsText"
        };

        this.upperLevelAttachSettings = {
            "isViewOnly":          this.isUpperCommentReadOnly(),
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.lowerLevelAttachSettings = {
            "isViewOnly":          this.isLowerCommentReadOnly(),
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.upperLevelAttachSettings );
        this.setupAttachBars( this.lowerLevelAttachSettings );
        this.domain.allAttachmentBarSettings = [
            this.upperLevelAttachSettings,
            this.lowerLevelAttachSettings
        ];
    }

    applyMenuItemAccess () {
        if ( !this.userData.menuAccessMap.SNfrmSnConfiguration5 ) {
            this.warningMessage = this.lang().NOT_AUTHORIZED_TC_CONFIGURATION;
            this.navigate(['/app/error'], { "data": this.warningMessage });
        } else if (this.domain.accessType() == "E" && !this.isDisabledFromSFE()) {
            this.isScreenViewOnly.set(false);
            this.userCanEditLower.set(!this.isScreenViewOnly() && !this.configurationComplete() && this.snUpperLevel() && this.snUpperLevel().rstatus != 'D');
        } else if (this.domain.accessType() == "V" || this.isDisabledFromSFE()) {
            this.isScreenViewOnly.set(true);
            this.userCanEditLower.set(false);
        }
        this.gridCanEdit.set(this.userCanEditLower());
        const lock = this.isScreenViewOnly() || this.configurationComplete() || this.snUpperLevel()?.deviceApproved === 'T';
        const sections = this.getCombinedArrayOfAllSection?.();
        if (lock !== this.lastSyncedViewOnlyState && sections?.some(s => s?.length)) {
            lock ? uiLayoutUtils.setScreenViewOnly(sections) : uiLayoutUtils.restoreScreenViewable(sections);
            sections.flat().forEach(el => el?.attachmentSettings && (el.attachmentSettings = {...el.attachmentSettings, isViewOnly: lock}));
            this.lastSyncedViewOnlyState = lock;
            this.refreshDataSource.update(v => v + 1);
        }
    }

    getLowerAuditGridConfig ( lang, activateMassDataEntry?:any ) {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.tcDetailService.getLowerLevelGridColumns( lang, false, this.domain, activateMassDataEntry );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
        };
        return gridConfig;
    }

    getLowerLevelGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcLowerLevelGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.tcDetailService.getLowerLevelGridColumns( lang, true /* this.gridCanEdit() */, this.domain );

        // Add custom element columns to prevent loss during grid config regeneration
        this.addCustomColumnsToGridConfig(gridConfig.columns);
        gridConfig.columnAutoWidth = true;
        gridConfig.keyExpr = "id";
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.editing = {
            "mode": 'cell',
           'allowUpdating': this.gridCanEdit()
        };

        var self = this;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();

            superOnContentReady( e );

            this.domain.tcLowerLevelListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)})
            this.domain.tcLowerLevelListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)});

            e.component.endUpdate();
            this.domain.tcLowerLevelListGridDataSource.storeState(e.component, this.domain.setDetailGridSetting.bind(this.domain));
        };

        gridConfig.onSelectionChanged = ( e ) => {

            let promise = new Promise((resolve)=>{
                resolve([]);
             })
            if (e.currentDeselectedRowKeys.length > 0) {
                this.targetRow = this.domain.tcLowerLevelList().find(item => item.id == e.currentDeselectedRowKeys[0]);
                if (this.targetRow) {
                    this.targetRow = null;
                }
            }
            promise.then(() => {
                setTimeout(() => {
                    if (e.selectedRowsData.length > 0) {
                        let row = this.getSelectedRow();
                        if (row) {
                            this.loadLowerLevelCommentAttachments(row);
                            this.enableConfirmRow.set(this.savedEnableConfirmRow());
                            this.showConfirmRow.set(this.allowShowConfirmRow() && row.qaConfirmed !== 'T');
                            this.showUnconfirmRow.set(this.allowShowConfirmRow() && row.qaConfirmed === 'T');
                            this.uidLowerEnabled.set(row.llSerialNumber ? true : false);
                        } else {
                            this.uidLowerEnabled.set(false);
                        }
                        this.domain.currentLowerRecord = row;
                        this.currentLowerRecordOrig = lodash.cloneDeep(this.domain.currentLowerRecord);
                        this.domain.currentLowerIndex = this.domain.lowerGridResults.findIndex(record => record.id == row.id);
                        GridHelper.scrollToSelectedListRowAndPage(e.component, this.domain.currentLowerIndex, this.domain.currentLowerRecord.id);
                    } else {
                        this.loadLowerLevelCommentAttachments(null);
                    }
                }, 0);
            });

            if (this.lookUpUIElementById?.get("lowerLevelComments")) {
                this.lookUpUIElementById.get("lowerLevelComments").isReadOnly = this.isLowerCommentReadOnly();
            }
        };

        gridConfig.onEditorPreparing = (e: EditorPreparingEvent<TcLowerLevel, number>) => {
            //$log.info('onEditorPreparing', e);
            const superOnValueChanged = e.editorOptions.onValueChanged;
            e.editorOptions.onValueChanged = function (args) {
                let barCodeString: any = args.value;
                if (barCodeString && (( barCodeString instanceof String && typeof barCodeString === 'string' ) && barCodeString.startsWith('PN:'))) {
                    let keyValuePair = self.parseValueFromBarcodeString(barCodeString);
                    if (keyValuePair['INV']) {
                        e.row.data.inventoryItemNumber = keyValuePair['INV'];
                    }

                    if (keyValuePair['SN']) {
                        this.handleLlSerialNumberChange(e.row.data, keyValuePair['SN']);
                        e.row.data.llSerialNumber = keyValuePair['SN'];
                    }

                    if (keyValuePair['RR']) {
                        this.handleLotCodeChange(e.row.data, keyValuePair['RR']);
                        e.row.data.lotCode = keyValuePair['RR'];
                    }

                    if (keyValuePair['EXPIR']) {
                        e.row.data.shelfLifeExpiration = keyValuePair['EXPIR'];
                    }
                }
                if ( e.dataField == "llQuantity" ) {
                    e.row.data.totalQuantity =  args.value * self.domain.tcSelectedRow.ulQuantity;
                    self.gridValueChanged('totalQuantity', e.row.data.totalQuantity);
                }
                superOnValueChanged(args);
            };
            this.tcDetailService.onEditorPreparing(e);
        };

        gridConfig.onEditingStart = (e) => {
            if (this.hasEditData() && e.data.id != self.domain.currentLowerRecord?.id) {
                e.cancel = true;
            }
            if (e.column && e.column['dataField'] == 'llSerialNumber' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column['dataField'] == 'lotCode' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column['dataField'] == 'heatCode' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column['dataField'] == 'dateCode' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column['dataField'] == 'traceCode' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column['dataField'] == 'inventoryItemNumber' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column['dataField'] == 'container' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column['dataField'] == 'shelfLifeExpiration' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
            if (e.column && e.column['dataField'] == 'shelfLifeWipExpiration' && self.isTraceabilityReadOnly(e.data)) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = (e: CellClickEvent<TcLowerLevel, number>) => {
            if (!self.hasEditData()) {
                if (e.rowType != "header") {
                    if (e.column && e.column.type != "selection" && e.rowType && e.rowType == "data" && e.rowIndex >= 0) {
                        e.component.selectRowsByIndexes([e.rowIndex]);
                        self.domain.currentLowerRecord = e.data;
                        self.domain.currentLowerIndex = this.domain.lowerGridResults.findIndex(record => record.id == e.key);
                    }
                    self.customEditField = e.data;
                    self.oldDataForCancel = lodash.cloneDeep(e.data);
                }
            }
        };

        gridConfig.onRowUpdating = (e: RowUpdatingEvent<TcLowerLevel, number>) => {
            this.oldTcLowerLevel = lodash.cloneDeep(e.oldData);
            for (let column of gridConfig.columns) {
                if (column['allowEditing']) {
                    if (column['dataField'] === 'stepOrder') {
                        let stepOrder = e.newData.stepOrder;
                        if (stepOrder === undefined) {
                            stepOrder = e.oldData.stepOrder;
                        }
                        let stepOrderSub = e.newData.stepOrderSub;
                        if (stepOrderSub === undefined) {
                            stepOrderSub = e.oldData.stepOrderSub;
                        }
                        if ((stepOrder || stepOrder === 0) && !stepOrderSub && stepOrderSub !== 0) {
                            e.newData.stepOrderSub = 1;
                        } else if (!stepOrder && stepOrder !== 0) {
                            e.newData.stepOrderSub = null;
                        }
                    } else if ((!column['dataType'] || column['dataType'] === 'string') && column['dataField'] !== 'buildComment' &&
                        column['dataField'] !== 'whoConfirmed' && column['dataField'] !== 'whoQaConfirmed' &&
                        column['dataField'] !== 'llPartPlanner' && column['dataField'] !== 'rawUid' && column['dataField'] !== 'concatenatedUid') {
                        if (e.newData[column['dataField']]) {
                            e.newData[column['dataField']] = lodash.toUpper(e.newData[column['dataField']]);
                        }
                    }
                }
            }
            this.performSnUpperLevelRevValidation();
            this.tcDetailService.rowUpdating(e, this);
        };

        gridConfig.onRowUpdated = ( e: RowUpdatedEvent<TcLowerLevel, number> ) => {
            let rowdata: any = {};
            this.tcLowerLevelGrid().getGridInstance().byKey( e.key ).then( result => {
                rowdata = result;
                this.checkAndClearQaConfirmedFields(result);
                if (rowdata.llSerialNumber != this.oldTcLowerLevel.llSerialNumber) {
                    this.handleLlSerialNumberChange(this.oldTcLowerLevel, rowdata.llSerialNumber);
                    this.getWorkOrderForPNSN(rowdata.llPartNumber, rowdata.llSerialNumber, rowdata);
                }
                if (rowdata.llPartNumber && rowdata.llPartNumber != this.oldTcLowerLevel.llPartNumber) {
                    this.tcDetailService.updateTraceByFields(rowdata).then(() => {
                        e.component.refresh();
                        e.component.repaint();
                    });
                }
                if (rowdata.lotCode != this.oldTcLowerLevel.lotCode) {
                    this.handleLotCodeChange(this.oldTcLowerLevel, rowdata.lotCode);
                }
                if (rowdata.receiverNumber != this.oldTcLowerLevel.receiverNumber) {
                    this.tcDetailService.evaluateReceiver(rowdata, this);
                } else {
                    this.tcDetailService.resolveRowUpdatingFunc(this, rowdata);
                }
            } );
        };
        gridConfig.onRowRemoved = ( e ) => {
            this.enableTcLowerApply = true;
            this.tcLowerLevelGrid().getGridInstance().refresh();
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "llSerialNumber") {
                if (this.shouldPaintCellBackgroundInBlue(e.data.traceBySerialNumber, e.data.llComponentType)) {
                    e.cellElement.classList.add('tip-required-traceability-blue-background');
                } else if (this.isTraceabilityReadOnly(e.data)) {
                    e.cellElement.classList.add('readonly');
                }
            }

            if (e.rowType == "data" && e.column.dataField == "lotCode") {
                if (this.shouldPaintCellBackgroundInBlue(e.data.traceByLotCode, e.data.llComponentType)) {
                    e.cellElement.classList.add('tip-required-traceability-blue-background');
                } else if (this.isTraceabilityReadOnly(e.data)) {
                    e.cellElement.classList.add('readonly');
                }
            }

            if (e.rowType == "data" && e.column.dataField == "heatCode") {
                if (this.shouldPaintCellBackgroundInBlue(e.data.traceByHeatCode, e.data.llComponentType)) {
                    e.cellElement.classList.add('tip-required-traceability-blue-background');
                } else if (this.isTraceabilityReadOnly(e.data)) {
                    e.cellElement.classList.add('readonly');
                }
            }

            if (e.rowType == "data" && e.column.dataField == "dateCode") {
                if (this.shouldPaintCellBackgroundInBlue(e.data.traceByDateCode, e.data.llComponentType)) {
                    e.cellElement.classList.add('tip-required-traceability-blue-background');
                } else if (this.isTraceabilityReadOnly(e.data)) {
                    e.cellElement.classList.add('readonly');
                }
            }

            if (e.rowType == "data" && e.column.dataField == "traceCode") {
                if (this.shouldPaintCellBackgroundInBlue(e.data.traceByTraceCode, e.data.llComponentType)) {
                    e.cellElement.classList.add('tip-required-traceability-blue-background');
                } else if (this.isTraceabilityReadOnly(e.data)) {
                    e.cellElement.classList.add('readonly');
                }
            }

            if (e.rowType == "data" && e.column.dataField == "inventoryItemNumber") {
                if (this.shouldPaintCellBackgroundInBlue(e.data.traceByInventoryItemNumber, e.data.llComponentType)) {
                    e.cellElement.classList.add('tip-required-traceability-blue-background');
                } else if (this.isTraceabilityReadOnly(e.data)) {
                    e.cellElement.classList.add('readonly');
                }
            }

            if (e.rowType == "data" && e.column.dataField == "container") {
                 if (this.isTraceabilityReadOnly(e.data)) {
                    e.cellElement.classList.add('readonly');
                }
            }

            if (e.rowType == "data" && e.column.dataField == "shelfLifeExpiration") {
                if (this.isTraceabilityReadOnly(e.data)) {
                   e.cellElement.classList.add('readonly');
               }
           }

           if (e.rowType == "data" && e.column.dataField == "shelfLifeWipExpiration") {
            if (this.isTraceabilityReadOnly(e.data)) {
               e.cellElement.classList.add('readonly');
            }
           }

           if (e.rowType == "data" && e.column.dataField == "workOrder") {
            if (this.shouldPaintCellBackgroundInBlue(e.data.traceByWorkOrder, e.data.llComponentType)) {
                e.cellElement.classList.add('tip-light-blue-background');
            }
          }

          if (e.rowType == "data" && e.column.dataField == "receiverNumber") {
            if (this.shouldPaintCellBackgroundInBlue(e.data.traceByReceiverNumber, e.data.llComponentType)) {
                e.cellElement.classList.add('tip-required-traceability-blue-background');
            }
         }

         if (e.rowType == "data" && e.column.dataField == "storedUid") {
            if (this.shouldPaintCellBackgroundInBlue(e.data.traceByUid, e.data.llComponentType)) {
                e.cellElement.classList.add('tip-required-traceability-blue-background');
            }
         }
       };

        gridConfig.stateStoring = this.tcLowerLevelListGridHelper()?.initGridStateStoring(this.domain.getDetailGridSetting());
        gridConfig.toolbar = this.tcLowerLevelListGridHelper()?.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    addCustomColumnsToGridConfig(columns) {
        // Only add custom columns if lookUpUIElementById is available and has data
        if (this.lookUpUIElementById && this.lookUpUIElementById.size > 0) {
            this.addCustomColumnsToArray(columns);
        }
    }

    addCustomColumnsToArray(columns) {
        // Check if domain and custom element IDs exist
        if (!this.domain || !this.domain.lowerLevelCustomElementIds) {
            return;
        }

        const customElementIds = this.domain.lowerLevelCustomElementIds;

        if (customElementIds?.length) {
            customElementIds.forEach(key => {
                const columnObj = this.createCustomColumnObject(key);
                if (columnObj) {
                    columns.push(columnObj);
                }
            });
        }
    }

    createCustomColumnObject(key) {
        let columnObj = null;
        const element = this.lookUpUIElementById.get(key);

        // Return null if element doesn't exist
        if (!element) {
            return null;
        }

        switch (element.elementType) {
            case 'input':
                columnObj = {
                    "alignment":    'center',
                    "dataType":     'string',
                    "dataField":    element.elementId.toString(),
                    "caption":      element.label,
                    "allowEditing": true,
                    "visible":      true
                };
                break;
            case 'number':
                columnObj = {
                    "alignment":    'center',
                    "dataType":     'number',
                    "dataField":    element.elementId.toString(),
                    "caption":      element.label,
                    "allowEditing": true,
                    "visible":      true
                };
                break;
            case 'date':
                columnObj = {
                    "alignment":    'center',
                    "dataType":     'date',
                    "dataField":    element.elementId.toString(),
                    "caption":      element.label,
                    "allowEditing": true,
                    "visible":      true
                };
                break;
            case 'datetime':
                columnObj = {
                    "alignment":    'center',
                    "dataType":     'datetime',
                    "dataField":    element.elementId.toString(),
                    "caption":      element.label,
                    "allowEditing": true,
                    "visible":      true
                };
                break;
            case 'dropdown':
                columnObj = {
                    "alignment":    'center',
                    "dataType":     'string',
                    "dataField":    element.elementId.toString(),
                    "caption":      element.label,
                    "allowEditing": true,
                    "visible":      true,
                    "lookup":       {
                        "dataSource": element.dropdownselection
                    }
                };
                break;
            case 'checkbox':
                columnObj = {
                    "alignment":          'center',
                    "dataType":           'boolean',
                    "dataField":          element.elementId.toString(),
                    "caption":            element.label,
                    "allowEditing":       true,
                    "visible":            true,
                    "calculateCellValue": function (data) {
                        let cellvalue = (data[key] == 'T' || data[key] == true) ? true : false;
                        return cellvalue;
                    },
                    "setCellValue": function (rowData, value) {
                        var newValue = (value == true ? 'T' : 'F');
                        this.defaultSetCellValue(rowData, newValue, this.tcSelectedRow);
                    }
                };
                break;
            default:
                break;
        }

        if (columnObj) {
            let editorOptions: any = {};
            if (!isNullOrUndefined(element.maxlength)) {
                editorOptions.maxLength = element.maxlength;
            }
            if (!this.objectIsEmpty(editorOptions)) {
                columnObj = {
                    ...columnObj,
                    "editorOptions": editorOptions
                };
            }
        }

        return columnObj;
    }

    handleLlSerialNumberChange (row, newValue) {
        if (row.traceBySerialNumber == 'T') {
            if (row.llSerialNumber != newValue && this.userData.businessUnitObj.materialTransaction != 'T') {
                setTimeout(() => {
                    this.clearTraceability(row);
                }, 0);
            } else if (!newValue) {
                setTimeout(() => {
                    this.clearTraceability(row);
                }, 0);
            }
        }
    }

    handleLotCodeChange (row, newValue) {
        if (row.traceByLotCode == 'T' && row.lotCode != newValue && (this.userData.businessUnitObj.usePickListCreateConfig == 'T' || this.userData.businessUnitObj.materialTransaction == 'T')) {
            setTimeout(() => {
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
        this.isTcLowerUpdated = true;
        row.isModified = true;
        this.lockIfUnlocked();
    }

    isTraceabilityReadOnly (data) {
       return false;
    }

    gridValueChanged(field, value) {
        if (this.domain.currentLowerRecord) {
            this.domain.currentLowerRecord[field] = value;
        }
    }

    getTcDetailData ( params ) {
        var self = this;
        return firstValueFrom(this.tcDetailService.getTraceableConfig( params )).then( data => self.tcShowData( data ) );
    }

    getTraceableDrillDownData(params) {
        var self = this;
        return firstValueFrom(this.tcDetailService.getTraceableDrillDownData( params )).then( data => self.tcShowData( data ) );
    }

    getTcLowerLevelList () {
        if (this.isFromUIConfig) {
            return Promise.resolve();
        }

        if ( ! this.massDataEntry() ) {
            if ( this.stateParams && this.stateParams.serialNum && this.stateParams.partNumber ) {
                this.domain.partList.set([]);
                let params: any = {
                    "serialNumber": this.stateParams.serialNum,
                    "partNumber":   this.stateParams.partNumber,
                    "businessUnit": this.userData.businessUnit
                };

                // Include workOrder if available (needed for backend service routing)
                if (this.stateParams.workOrder) {
                    params.workOrder = this.stateParams.workOrder;
                }

                let self = this;
                return this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.lang()[message] ? self.lang()[message] : message;

                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                    }
                    return  Promise.resolve();

                } );
            } else if ( this.stateParams.ulsn ) {
                this.domain.partList.set([]);
                let params = {
                    "ulsn":         this.stateParams.ulsn,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                return this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.lang()[message] ? self.lang()[message] : message;

                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                    }
                    return Promise.resolve();

                } );
            } else if ( this.stateParams && (this.stateParams.receiverNumber || this.stateParams.ipsn)) {
                this.domain.partList.set([]);
                let params = {
                    "serialNumber":   this.stateParams.serialNum,
                    "lotCode":        this.stateParams.lotCode,
                    "dateCode":       this.stateParams.dateCode,
                    "traceCode":      this.stateParams.traceCode,
                    "heatCode":       this.stateParams.heatCode,
                    "partNumber":     this.stateParams.partNumber,
                    "receiverNumber": this.stateParams.receiverNumber,
                    "workOrder":      this.stateParams.workOrder,
                    "ipsn":           this.stateParams.ipsn,
                    "businessUnit":   this.userData.businessUnit
                };
                let self = this;
                return this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.lang()[message] ? self.lang()[message] : message;

                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    return  Promise.resolve();

                } );
            } else if ( this.stateParams && this.stateParams.workOrder && this.stateParams.partNumber ) {
                this.domain.partList.set([]);
                let params: any = {
                    "workOrder":    this.stateParams.workOrder,
                    "partNumber":   this.stateParams.partNumber,
                    "businessUnit": this.userData.businessUnit
                };

                // Include serialNumber if available (backend will route to getTraceableConfigurationByTraceability)
                if (this.stateParams.serialNum) {
                    params.serialNumber = this.stateParams.serialNum;
                }

                let self = this;
                return this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.lang()[message] ? self.lang()[message] : message;

                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                    }
                    return  Promise.resolve();

                } );
            } else if ( !objectIsEmpty(this.domain.tcSelectedRow) ) {
                let params = {
                    "ulsn":         this.domain.tcSelectedRow.ulsn,
                    "rStatus":      this.domain.tcSelectedRow.rstatus,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                return this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.lang()[message] ? self.lang()[message] : message;

                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                    }
                    return Promise.resolve();
                } );
            }

            return Promise.resolve();
        } else {
            return this.getTcLowerLevelListForMassDataEntry();
        }
    }

    getTcLowerLevelListForMassDataEntry () {

        let params = {
            "businessUnit":            this.userData.businessUnit,

            "workOrder":               this.snUpperLevel().workOrder ? this.snUpperLevel().workOrder : null,
            "lowerLevelElementIdList": this.domain.lowerLevelCustomElementIds};
        this.tcDetailService.filterTraceableConfiguration( params ).subscribe( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.lang()[message] ? this.lang()[message] : message;

                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tcModifiedLowerLevelList = [];
                this.tcDetailService.updateTcDetailData ( data.itemList, this );
                this.tcLowerLevelGridConfig.set(this.getLowerLevelGridConfig( this.lang() ));
                this.addCustomElementDataToLowerLevelRecords();
                this.addCustomElementColumnsToLowerLevelGrid();

                setTimeout( () => this.filterChange(), 1000 );

                return Promise.resolve();
            }
        } );

       return  Promise.resolve();
    }

    getDrillDownData () {
        let dataGrid =this.tcLowerLevelGrid()?.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();

        if ( rows && rows.length > 0 ) {
            let row = rows[0];

            let params = {
                "serialNumber":        row.llSerialNumber,
                "partNumber":          row.llPartNumber,
                "traceBySerialNumber": row.traceBySerialNumber,
                "inventoryItemNumber": row.inventoryItemNumber,
                "workOrder":           row.workOrder,
                "lotCode":             row.lotCode,
                "heatCode":            row.heatCode,
                "traceCode":           row.traceCode,
                "dateCode":            row.dateCode,
                "receiverNumber":      row.receiverNumber,
                "businessUnit":        this.userData.businessUnit
            };
            let self = this;
            this.getTraceableDrillDownData( params ).then( message => {
                if ( message ) {
                    self.warningMessage = self.lang().LL_CONFIGURATION_NOT_FOUND;

                   this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.partNumberList.push( row.llPartNumber );
                    self.domain.partList.update(arr => [...arr, {
                        "partNo":   self.snUpperLevel().ulPartNumber,
                        "ulsn":     self.snUpperLevel().ulsn,
                        "ulRev":    self.snUpperLevel().ulRev,
                        "partDesc": self.snUpperLevel().partDescription
                    }]);
                }
            } );
        }
    }

    getDrillUpData () {
        let drillUpLevel = 2; // to move up one level
        if (this.domain.partList && this.domain.partList().length >= drillUpLevel) {
            let upperLevelData = this.domain.partList()[this.domain.partList().length - drillUpLevel];

            let params = {
                "ulsn":         upperLevelData.ulsn,
                "ulRev":        upperLevelData.ulRev,
                "businessUnit": this.userData.businessUnit
            };
            let self = this;
            firstValueFrom(this.tcDetailService.getDrillUpTraceableConfig( params ))
                .then( data => self.tcShowData( data ) )
                .then( message => {
                    if ( message ) {
                        self.warningMessage = self.lang().UL_CONFIGURATION_NOT_FOUND;

                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        self.domain.partList.update(arr => { const newArr = [...arr]; newArr.splice(newArr.length - 1, 1); return newArr; });
                    }
                } );
        }
    }

    onGetPart ( item ) {
        if ( item ) {
            let index = this.domain.partList().findIndex( d=> d == item );
            if ( this.domain.partList().length - 1 != index ) {
                let params = {
                    "ulsn":         item.ulsn,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.lang()[message] ? self.lang()[message] : message;

                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        self.domain.partList.update(arr => { const newArr = [...arr]; newArr.splice(index + 1, newArr.length - index - 1); return newArr; });
                    }
                } );
            }
        }
    }

    tcShowData ( data: TcGetResponseDTO ): string {
        let self = this;
        if ( data.message ) {
            return data.message;
        } else {
            self.domain.tcLowerLevelList.set(data.lowerConfigurationList);
            this.updateLowerLevelAfterFetchingData();
            self.tcModifiedLowerLevelList = [];
            for ( let row of self.domain.tcLowerLevelList() ) {
                self.tcModifiedLowerLevelList.push( self.tcDetailService.convertRow( row, false, false, false ) );
            }
            if ( self.domain.tcLowerLevelList().length > 0 ) {
                self.enableConfirmRow.set(self.savedEnableConfirmRow());
            } else {
                self.enableConfirmRow.set(false);
                self.showConfirmRow.set(self.allowShowConfirmRow());
                self.showUnconfirmRow.set(false);
            }

            self.snUpperLevel.set(data.snUpperLevel);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(self.upperLevelView);

            if (!lodash.size(self.domain.partList())) {
                self.domain.partList.update(arr => [...arr, {
                    "partNo":   self.snUpperLevel().ulPartNumber,
                    "ulsn":     self.snUpperLevel().ulsn,
                    "ulRev":    self.snUpperLevel().ulRev,
                    "partDesc": self.snUpperLevel().partDescription
                }]);
            }
            self.configurationComplete.set(self.snUpperLevel().isConfigComplete == 'T');
            self.userCanEditLower.set(!self.isScreenViewOnly() && !self.configurationComplete() && this.snUpperLevel().rstatus != 'D');
            self.uidUpperEnabled.set(self.snUpperLevel().ulSerialNumber ? true : false);
            self.gridCanEdit.set(self.userCanEditLower());

            self.domain.snUpperLevel = lodash.cloneDeep(self.snUpperLevel());

            let index = this.domain.partList().findIndex(row => row.partNo == self.snUpperLevel().ulPartNumber
                                                            && row.ulsn == self.snUpperLevel().ulsn);
            if (index != -1) {
                this.domain.partList.update(arr => { const newArr = [...arr]; newArr[index].ulRev = self.snUpperLevel().ulRev; return newArr; });
            }

            if (!self.tcLowerLevelGridConfig()) {
                self.tcLowerLevelGridConfig.set(self.getLowerLevelGridConfig( self.lang() ));
            }

            self.domain.tcSelectedRow = self.domain.snUpperLevel;
            // wait to apply filter so all is prepped before we do
           setTimeout(() => {
                this.filterChange();
            }, 1000, true, self );
            self.initializeUILayout();
            if (self.snUpperLevel() && self.snUpperLevel().ulsn > 0) {
                if (!self.isScreenViewOnly() || self.userCanEditLower()) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    self.checkRecordLockStatus(self.snUpperLevel().ulsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                self.warningMessage = self.getVariMessage(data.message);

                                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                //Only two fields are editable in screen
                                self.setScreenViewOnly();
                                if (data.lockedBy != self.userData.loginId) {
                                    self.warningMessage = self.generateRecordLockInfoMessage(data);

                                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                self.subscribeRecordLockUpdate(self.snUpperLevel());
                            }
                        }
                    });
                }
            }
            return "";
        }
    }

    allowChangeNontraceFields () {
        return ( ( this.domain.snPwadmin && this.domain.snPwadmin.allowChangeNontraceFields == 'T' ) && this.userCanEditLower() );
    }

    getSelectedRow (): TcLowerLevel {
        let rows = this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData();
        return rows[0];
    }

    toggleView ( toggleFullView ) {
        if ( !toggleFullView ) {
            this.domain.fullView = false;
            $( "#shopView" ).addClass( "btn-info" );
            $( "#fullView" ).removeClass( "btn-info" );
        } else {
            this.domain.fullView = true;
            $( "#fullView" ).addClass( "btn-info" );
            $( "#shopView" ).removeClass( "btn-info" );
        }
        if ( this.massDataEntry() ) {

            this.massDataEntry.set(false);
            this.deletedLowerLevelList = [];
            $( "#massDataEntry" ).removeClass( "btn-info" );
            this.getTcLowerLevelList();
        }
    }

    loadUpperLevelCommentAttachments ( upperLevelData ) {
        this.upperLevelAttachSettings.isViewOnly = this.isUpperCommentReadOnly();

        if ( upperLevelData ) {
            this.upperLevelAttachSettings.attachmentGrp = upperLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         upperLevelData.ulConfigMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                this.tcDetailService.getMemoText( upperLevelTextReqDto )
                    .subscribe( data => {
                        this.domain.upperLevelComments = data.text;
                        this.refreshDataSource.update(v => v + 1);
                    } );
            } else {
                this.domain.upperLevelComments = '';
                this.refreshDataSource.update(v => v + 1);
            }
        }
    }

    loadLowerLevelCommentAttachments ( lowerLevelData ) {
        this.lowerLevelAttachSettings.isViewOnly = this.isLowerCommentReadOnly();
        if (this.lookUpUIElementById?.get("lowerLevelComments")) {
            this.lookUpUIElementById.get("lowerLevelComments").isReadOnly = this.isLowerCommentReadOnly();
        }
        if ( lowerLevelData ) {
            this.lowerLevelAttachSettings.attachmentGrp = lowerLevelData.attachmentGrp;
            if (!lowerLevelData.isLowerLevelTextRevised) {
                let upperLevelTextReqDto = {
                    "moduleType":   "SN",
                    "rStatus":      "A",
                    "mtsn":         lowerLevelData.llCustMtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                    this.tcDetailService.getMemoText( upperLevelTextReqDto )
                        .subscribe( data => {
                            this.domain.lowerLevelComments = data.text;
                        } );
                } else {
                    this.domain.lowerLevelComments = '';
                }
            } else {
                this.domain.lowerLevelComments = lowerLevelData.llcustText;
            }
        } else {
            this.lowerLevelAttachSettings.attachmentGrp = 0;
            this.domain.lowerLevelComments = '';
        }
    }

    clickSave ( snUpperLevel, sfeTcDetailFrom?:any ) {
        return this.validateCustomElementRequiredFields(false, true, true).then(result => {
            if (result) {
                return this.validateSnUpperLevelRevision().then(passed => {
                    if (!passed) {
                        this.messageDialogBoxService.show(this.getVariMessage("CONFIG_HAS_BEEN_UPDATED_WARN"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.latestSnUpperLevel = null;
                        return this.saveGridChanges().then(() => {
                            snUpperLevel.isUpperLevelCommentsChange = this.isUpperLevelCommentsChange;
                            snUpperLevel.businessUnit = this.userData.businessUnit;
                            if (this.domain.upperLevelComments) {
                                snUpperLevel.upperLevelComments = this.domain.upperLevelComments;
                            }

                            return new Promise((resolve, reject) => {
                                this.tcDetailService.updateSnUpperLevel( snUpperLevel ).subscribe( data =>{
                                    let message = data.message;
                                    if (message) {
                                        if (message.includes("YES_NO")) {
                                            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                                .then(response => {
                                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                                        this.errorMessageKeyValue = message;
                                                        this.softWarningClickYes3(true);
                                                    }
                                                });
                                        } else {
                                            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                                        }
                                    } else {
                                        this.updateDmWhereUsedListForUpperLevel();
                                        this.isUpperLevelCommentsChange = true;
                                        // sfeTcDetailFrom.$pristine = true;
                                        this.snUpperLevel.set(data.snUpperLevel);
                                        this.updateGridIndex(this.snUpperLevel());
                                        this.domain.upperLevelComments = data.upperLevelComments;
                                        this.configurationComplete.set(data.snUpperLevel.isConfigComplete === 'T');
                                        this.domain.tcSelectedRow.deviceApproved = data.snUpperLevel.deviceApproved;
                                        this.uidUpperEnabled.set(data.snUpperLevel.ulSerialNumber ? true : false);
                                        //$("#saveSFETcDetailFrom").attr('disabled', 'disabled');
                                        this.isTcDetailFromChange.set(false);
                                        this.saveCustomElementsData().then(() => {
                                            this.updateRows().then(() => {
                                                this.enableTcLowerApply = false;
                                                resolve([]);
                                            });
                                        });


                                    }
                                });
                            });
                            // });
                        });
                    }
                });
            }
        });
    }

    updateGridIndex(upperLevelRc) {
        let index = -1;
        index = this.domain.tcList().findIndex(item => item.ulsn == upperLevelRc.ulsn  && item.businessUnit == upperLevelRc.businessUnit);
        if (index != -1) {
            this.domain.tcList.update(arr => { const newArr = [...arr]; newArr[index] = upperLevelRc; return newArr; });
        }
    }

    clickCancel ( sfeTcDetailFrom ) {
        window.history.back();
        //sfeTcDetailFrom.$pristine = true;
    }

    isInputFieldDataChange() {
        this.dataModified();
        // $("#saveSFETcDetailFrom").removeAttr("disabled");
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo ?: StateTransitionInfo ): boolean {
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (this.hasEditData() || this.isTcDetailFromChange() || this.enableTcLowerApply ||
                    (this.isFromUIConfig && this.snParamsDomain.dataChanged)) {
                    doLogout = false;
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return doLogout;
                }
                if (this.snUpperLevel() && this.snUpperLevel().ulsn) {
                    this.unlockRecord(this.snUpperLevel().ulsn);
                    this.domain.lockedByOther.set(false);
                    this.notificationService.unsubscribe("SN" + this.snUpperLevel().ulsn + this.userData.businessUnit, this);
                }
                super.cleanup();
                return doLogout;
            case "tip:download":
                if ( this.lowerLevelAttachSettings.viewingDoc || this.upperLevelAttachSettings.viewingDoc ) {
                    this.lowerLevelAttachSettings.viewingDoc = false;
                    this.upperLevelAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                this.notificationService.unsubscribe("SN" + this.snUpperLevel().ulsn + this.userData.businessUnit, this);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    upperLevelAudit () {
        this.tcUpperLevelAuditGridConfig.set(this.getUpperAuditGridConfig( this.lang() ));
        let params: any = {};
        params.businessUnit = this.userData.businessUnit;
        params.ulSerialNumber = this.snUpperLevel().ulSerialNumber;
        params.ulPartNumber = this.snUpperLevel().ulPartNumber;
        params.ulsn = this.snUpperLevel().ulsn;
        var self = this;
        this.tcDetailService.getTcUpperLevelAudit( params ).subscribe ( data => {
            let message = data.message;
            if ( message ) {
                self.warningMessage = self.lang()[message] ? self.lang()[message] : message;

                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.tcUpperLevelAuditList = data.tcList ? data.tcList : [];

                const modal = this.upperLevelAuditModal();
                if (modal) {
                    ($(modal.nativeElement) as any).modal('show');
                }
            }
            this.tcLowerAuditGridConfig.set(this.getLowerLevelAuditGridConfig( this.lang() ));
            this.onCurrentSelectedUpperLevelAuditRow( self.tcUpperLevelAuditList[0] );
        } );
    }

    getUpperAuditGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcUpperLevelAuditGridContainer);
        gridConfig.columns = this.tcDetailService.getUpperLevelGridColumns( lang, this.domain.snSetup.substPartRev, true );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            if ( e.selectedRowsData.length > 0 ) {
                let row = e.selectedRowsData;
                this.onCurrentSelectedUpperLevelAuditRow( row[0] );
            }
        };
        return gridConfig;
    }

    onCurrentSelectedUpperLevelAuditRow ( row ) {
        if (row) {
            this.loadUpperLevelAuditCommentAttachments( row );
            // get data from server
            let params: any = {};
            params.businessUnit = this.snUpperLevel().businessUnit;
            params.ulsn = this.snUpperLevel().ulsn;
            params.ulRev = row.ulRev;
            params.partNumber = row.ulPartNumber;
            var self = this;

            this.tcDetailService.getTcLowerLevelAudit( params ).subscribe ( data => {
                let message = data.message;
                if ( message ) {
                } else {
                    self.tcLowerAuditList = data.lowerLevelHistList ? data.lowerLevelHistList : [];
                    this.loadLowerLevelAuditCommentAttachments( self.tcLowerAuditList[0] );
                }
            } );
        }
    }
    getLowerLevelAuditGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcLowerAuditGridContainer);
        gridConfig.columns = this.tcDetailService.getLowerLevelAuditGridColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            if ( e.selectedRowsData.length > 0 ) {
                let row = e.selectedRowsData;
                this.loadLowerLevelAuditCommentAttachments( row[0] );
            }
        };

        return gridConfig;
    }

    getIndenturedList () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "ulsn":         this.domain.tcSelectedRow.ulsn};

        this.tcDetailService.getTcManageIndentureList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;

                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.manageIndenturedList = data;
                    if ( this.domain.isShopFloorTc() ) {
                        this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureconfig']);
                    } else {
                        this.navigate(['/app/traceableconfiguration/tcmanageindenture/tcmanageindentureconfig']);
                    }
                }
            } );
    }

    selectMassDataEntry () {
        // this.domain.tcLowerLevelList.set([]);
        this.toggleMassUpdateGridConfig( true );
        $( "#shopView" ).removeClass( "btn-info" );
        $( "#fullView" ).removeClass( "btn-info" );
        $( "#massDataEntry" ).addClass( "btn-info" );
    }

    toggleMassUpdateGridConfig ( activateMassUpdate ) {
        let gridInstance = this.tcLowerLevelGrid()?.getGridInstance();
        let selectionMode = activateMassUpdate ? "multiple" : "single";
        let checkBoxesMode = activateMassUpdate ? 'always' : 'never';
        gridInstance.beginUpdate();
        gridInstance.option( 'selection.mode', selectionMode );
        gridInstance.option( 'selection.showCheckBoxesMode', checkBoxesMode );
        gridInstance.columnOption( "ulSerialNumber", "visible", activateMassUpdate );
        gridInstance.columnOption( "stepOrder", "visible", !activateMassUpdate );
        gridInstance.columnOption( "stepOrderSub", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llSerialNumber", "visible", activateMassUpdate );
        gridInstance.columnOption( "partDesc", "visible", !activateMassUpdate );
        gridInstance.columnOption( "partCriticality", "visible", !activateMassUpdate );
        gridInstance.columnOption( "drawingRev", "visible", !activateMassUpdate );
        gridInstance.columnOption( "drawingNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llOrder", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llQtyType", "visible", !activateMassUpdate );
        gridInstance.columnOption( "totalQuantity", "visible", !activateMassUpdate );
        gridInstance.columnOption( "traceByShelfLife", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llUlsn", "visible", activateMassUpdate );
        gridInstance.columnOption( "llsn", "visible", activateMassUpdate );
        gridInstance.columnOption( "llComponentFindNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentLnNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentType", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentRelease", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentReleaseDate", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentBomConfigId", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llMakeBuy", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llEffectStartDate", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llEffectEndDate", "visible", !activateMassUpdate );
        gridInstance.columnOption( "storedUid", "visible", !activateMassUpdate );
        gridInstance.columnOption( "concatenatedUid", "visible", !activateMassUpdate );
        gridInstance.columnOption( "lifeCycleDuration", "visible", !activateMassUpdate );
        gridInstance.columnOption( "timeControlledItem", "visible", !activateMassUpdate );
        gridInstance.columnOption( "lineReplaceableUnit", "visible", !activateMassUpdate );
        gridInstance.columnOption( "customerReportable", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llCustCode", "visible", !activateMassUpdate );
        gridInstance.columnOption( "rawUid", "visible", !activateMassUpdate );
        gridInstance.columnOption( "uidConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "dateConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "whoConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "buildComment", "visible", !activateMassUpdate );
        gridInstance.columnOption( "componentRev", "visible", !activateMassUpdate );
        gridInstance.columnOption( "whoModified", "visible", !activateMassUpdate );
        gridInstance.columnOption( "dateModified", "visible", !activateMassUpdate );
        gridInstance.columnOption( "qaConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "dateQaConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "whoQaConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "supplier", "visible", !activateMassUpdate );
        gridInstance.columnOption( "externallyManaged", "visible", !activateMassUpdate );
        gridInstance.columnOption( "faiNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llPartPlanner", "visible", !activateMassUpdate );
        gridInstance.columnOption( "phantomNextAssembly", "visible", !activateMassUpdate );
        gridInstance.columnOption( "externallyManaged", "visible", !activateMassUpdate );
        gridInstance.columnOption( "shelfLifeExpiration", "visible", !activateMassUpdate );
        gridInstance.columnOption( "shelfLifeWipExpiration", "visible", !activateMassUpdate );
        gridInstance.columnOption( "inventoryItemNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "container", "visible", !activateMassUpdate );
        gridInstance.columnOption( "ecpNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "lotCode", "caption", !activateMassUpdate ? this.lang().LOT_CODE : this.lang().LOWER_LEVEL_LOT_CODE );
        gridInstance.columnOption( "dateCode", "caption", !activateMassUpdate ? this.lang().DATE_CODE : this.lang().LOWER_LEVEL_DATE_CODE );
        gridInstance.columnOption( "receiverNumber", "caption", !activateMassUpdate ? this.lang().RECEIVER_NUMBER : this.lang().LOWER_LEVEL_RECEIVER_NUMBER );
        gridInstance.columnOption( "heatCode", "caption", !activateMassUpdate ? this.lang().HEAT_CODE : this.lang().LOWER_LEVEL_HEAT_CODE );
        gridInstance.columnOption( "traceCode", "caption", !activateMassUpdate ? this.lang().TRACE_CODE : this.lang().LOWER_LEVEL_TRACE_CODE );
        gridInstance.endUpdate();
        this.massDataEntry.set(true);
        this.deletedLowerLevelList = [];
        if ( activateMassUpdate ) {
            this.domain.tcLowerLevelList.set([]);
        }
        this.getTcLowerLevelList();
    }

    getSnSetUp () {
        return firstValueFrom(this.tcDetailService.getSnSetup()).then( data => {
            if ( data.message ) {
                this.warningMessage = data.message;

                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.snSetupObj = data.snSetup;
                this.domain.snSetup = data.snSetup;
                this.domain.showTraceCodes.set(this.snSetupObj.activateTraceItemConfig == "T");
            }
        } );
    }

    showDeviceApproval () {
        for (let upperLevel of this.domain.attemptedUpperLevels) {
            upperLevel.serialNumber = upperLevel.snUpperLevel.ulSerialNumber;
            upperLevel.deviceApproved = false;
            for (let snUpperLevel of this.domain.upperLevelsToApprove) {
                if (upperLevel.snUpperLevel.ulsn == snUpperLevel.ulsn) {
                    upperLevel.deviceApproved = snUpperLevel.deviceApproved == 'T';
                }
            }
        }
        if (this.domain.attemptedUpperLevels.filter(item => !item.completeSuccess || !item.deviceApproved).length > 0) {
            if (!this.deviceApprovalListGridConfig()) {
                this.deviceApprovalListGridConfig.set(this.getDeviceApprovalListGridConfig());
            }
            this.deviceApprovalListGridData = this.domain.attemptedUpperLevels;

            const modal = this.devicesNotApproved();
            if (modal) {
                ($(modal.nativeElement) as any).modal('show');
            }
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('ALL_PASS_DEVICE_APPROVAL'), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        this.domain.listRefreshForDetail = true;
    }

    triggerDeviceApprovalAfterTcComplete() {
        if (this.snPwadmin && this.snPwadmin.allowDeviceApprConfig == "T") {
            this.messageDialogBoxService.show(this.getVariMessage("THE_CONFIGURATION_IS_COMPLETE_DO_YOU_WISH_TO_PERFORM_DEVICE_APPROVAL"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(clickedButton => {
                    if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        if (this.isAllowedToExecuteDeviceApproval()) {
                            let selectedUpperLevel;
                            if (!this.domain.upperLevelsToApprove) {
                                selectedUpperLevel = this.domain.tcSelectedRow;
                            } else {
                                selectedUpperLevel = this.domain.upperLevelsToApprove[0];
                            }
                            this.checkDeviceApprovalForUpperLevel(selectedUpperLevel)
                                .then(canApprove => {
                                    if (canApprove) {
                                        this.executeDeviceApprovalForUpperLevel(selectedUpperLevel)
                                            .then(response => {
                                                if (!response.message) {
                                                    selectedUpperLevel.deviceApproved = "T";
                                                    this.domain.tcSelectedRow.deviceApproved = "T";
                                                    this.showWarningMessage("THE_TRACEABLE_CONFIGURATION_IS_APPROVED");
                                                    this.snUpperLevel.set(lodash.merge(this.snUpperLevel(), response.snUpperLevel));
                                                    // this.clickSave(this.domain.tcSelectedRow);
                                                }
                                            });
                                    } else {
                                        this.showWarningMessage("DEVICE_APPROVAL_EXCEPTIONS_ARE_FOUND_AND_DEVICE_APPROVAL_CANNOT_BE_COMPLETED")
                                            .then(clickedKeyExceptionFound => {
                                                if (clickedKeyExceptionFound == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                                    this.deviceApproveClick();
                                                }
                                            });
                                    }
                                });
                        } else {
                            const warningMessage = this.lang().SKILL_LEVEL_REQUIRED_TO_PERFORM_DEVICE_APPROVAL.replace( "%1%", this.snSetupObj.deviceApprSkillLevel );
                            this.showWarningMessage(warningMessage);
                        }
                    }
                });
        }
    }

    executeDeviceApprovalForUpperLevel(selectedUpperLevel) {
        let param = {
            "loginId":             this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "masterBusinessUnit":  this.userData.masterBusinessUnit,
            "orderNum":            selectedUpperLevel.workOrder,
            "partNumber":          selectedUpperLevel.ulPartNumber,
            "serialNumber":        selectedUpperLevel.ulSerialNumber,
            "dateCode":            selectedUpperLevel.ulDateCode,
            "heatCode":            selectedUpperLevel.ulHeatCode,
            "lotCode":             selectedUpperLevel.ulLotCode,
            "traceCode":           selectedUpperLevel.ulTraceCode,
            "inventoryItemNumber": selectedUpperLevel.inventoryItemNumber,
            "approved":            selectedUpperLevel.deviceApproved  != "T",
            "ulsn":                selectedUpperLevel.ulsn ? selectedUpperLevel.ulsn : 0
        };
        return firstValueFrom(this.tcDetailService.getapproveDeviceApproval(param))
            .then(result => result)
            .then(response => {
                if (response.message) {
                    this.showWarningMessage(response.message);
                }
                return response;
            });
    }

    isAllowedToExecuteDeviceApproval() {
        return ( !this.snSetupObj.deviceApprSkillLevel || this.userData.empSkillLevel.includes( this.snSetupObj.deviceApprSkillLevel ) );
    }

    checkDeviceApprovalForUpperLevel(selectedUpperLevel) {
        let param = {
            "loginId":             this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "masterBusinessUnit":  this.userData.masterBusinessUnit,
            "orderNum":            selectedUpperLevel.workOrder,
            "partNumber":          selectedUpperLevel.ulPartNumber,
            "serialNumber":        selectedUpperLevel.ulSerialNumber,
            "dateCode":            selectedUpperLevel.ulDateCode,
            "heatCode":            selectedUpperLevel.ulHeatCode,
            "lotCode":             selectedUpperLevel.ulLotCode,
            "traceCode":           selectedUpperLevel.ulTraceCode,
            "inventoryItemNumber": selectedUpperLevel.inventoryItemNumber,
            "checkException":      true,
            "isSerialised":        this.isSerialized, // the spelling is incorrect in the endpoint request dto too
            "ulsn":                selectedUpperLevel.ulsn ? selectedUpperLevel.ulsn : 0
        };
        return firstValueFrom(this.tcDetailService.getCheckDeviceApproval(param))
            .then(result => result)
            .then(response => {
                if (response.message) {
                    this.showWarningMessage(response.message);
                    return false;
                }
                // let exceptionResponse = response.results;
                // let exceptionTxt = response.results.join("\n");
                return response.canApprove;
            });
    }

    getDeviceApprovalListGridColumns (lang: Map<string,string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang['SERIAL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'completeSuccess',
                "dataType":  'boolean',
                "caption":   lang['COMPLETED']
            },
            {
                "alignment": 'center',
                "dataField": 'deviceApproved',
                "dataType":  'boolean',
                "caption":   lang['DEVICE_APPROVED']
            }
        ];
        return columns;
    }

    getDeviceApprovalListGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.deviceApprovalListGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.getDeviceApprovalListGridColumns(this.lang());
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRow = e.component.getSelectedRowsData()[0];
            } else {
                e.component.selectRows(self.selectedRow, false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            self.selectedRow = e.component.getSelectedRowsData()[0];
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, false);
            }
        };
        return gridConfig;
    }

    deviceApproveClick (completedUpperLevels?: any) {
        if ( !this.snSetupObj.deviceApprSkillLevel || this.userData.empSkillLevel.includes( this.snSetupObj.deviceApprSkillLevel ) ) {
            if (! this.massDataEntry()) {
                this.domain.deviceApprovalForCompletion = false;
                this.promptForPasswordValidation();
            } else if (completedUpperLevels) {
                if (completedUpperLevels.length > 0) {
                    this.domain.deviceApprovalForCompletion = true;
                    this.promptForPasswordValidation(completedUpperLevels);
                } else {
                    this.domain.upperLevelsToApprove = [];
                    this.showDeviceApproval();
                }
            } else {
                this.getRealSelectedUpperLevels().then((upperLevels: any) => {
                    this.domain.deviceApprovalForCompletion = false;
                    upperLevels = upperLevels.map(upperLevel => upperLevel.snUpperLevel);
                    this.promptForPasswordValidation(upperLevels);
                });
            }
            this.domain.listRefreshForDetail = true;
        } else {
            this.warningMessage = this.lang().SKILL_LEVEL_REQUIRED_TO_PERFORM_DEVICE_APPROVAL.replace( "%1%", this.snSetupObj.deviceApprSkillLevel );

            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    //get SN PwAdmin Data
    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.tcDetailService.getSnPwAdmin( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;

                   this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.snPwadmin = data.snPwadmin;
                    this.domain.snPwadmin = this.snPwadmin;
                }
            } );
    }

    promptForPasswordValidation (upperLevels?:any) {
        if (!upperLevels || upperLevels.length > 0) {
            this.domain.upperLevelsToApprove = upperLevels;
            if ( this.snPwadmin.forcePwOnDeviceAppr == "T" ) {

                const modal = this.forcePasswordModal();
                if (modal) {
                    ($(modal.nativeElement) as any).modal('show');
                }
            } else {
                if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration")) {
                    this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfedeviceapproval']);
                } else {
                    this.navigate(['/app/traceableconfiguration/deviceapproval']);
                }
            }
        }
    }

    validateUserPassword () {
        if ( this.password && this.password.trim() != '' ) {
            let params = {
                "loginId":  this.userData.loginId,
                "password": this.password
            };
            this.tipSharedService.angularDataService.supervisorAuthenticate( params ).subscribe( data => {
                if ( data.message ) {
                    if ( data.message == "INVALID_LOGIN_PASS" ) {
                        this.warningMessage = this.lang().INVALID_LOGINID_PASSWORD_COMBINATION_FOR_DEVICE_APPR;
                    } else if ( data.message == "CONTACT_SYSTEM_ADMIN" ) {
                        this.warningMessage = this.lang().CONTACT_SYSTEM_ADMIN;
                    } else if ( data.message ) {
                        this.warningMessage = data.message;
                    }

                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    const modal = this.forcePasswordModal();
                    if (modal) {
                        ($(modal.nativeElement) as any).modal('hide');
                    }
                    if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration")) {
                        this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfedeviceapproval']);
                    } else {
                        this.navigate(['/app/traceableconfiguration/deviceapproval']);
                    }
                }
            } );
        } else {
            this.warningMessage = this.lang().INVALID_LOGIN_PASS;

            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    changeSelectedRow(): void {
        if (!this.tcLowerLevelGrid()?.getGridInstance() || this.domain.currentLowerRecord?.id == null) {
            return;
        }
        const dataGrid = this.tcLowerLevelGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentLowerRecord.id], false).then(() => {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentLowerIndex, this.domain.currentLowerRecord.id);
        });
    }

    lowerLevelAudit () {
        // get selected rows
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        // error if none selected
        if ( !rows || rows.length == 0 ) {
            this.warningMessage = this.lang().AT_LEAST_ONE_ROW;

            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        //
        this.tcLowerAuditGridConfig.set(this.getLowerAuditGridConfig( this.lang() ));
        // get data from server
        let row = rows[0];
        let params: any = {};
        params.businessUnit = row.businessUnit;
        params.ulsn = row.llUlsn;
        params.partNumber = row.llPartNumber;
        var self = this;
        this.tcDetailService.getTcLowerAudit( params ).subscribe ( data => {
            let message = data.message;
            if ( message ) {
                self.warningMessage = self.lang()[message] ? self.lang()[message] : message;

                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.tcLowerAuditList = data.lowerConfigurationList;

                const modal = this.lowerAuditModal();
                if (modal) {
                    ($(modal.nativeElement) as any).modal('show');
                }
            }
        } );
    }

    cancel () {
        const dataGrid =  this.tcLowerLevelGrid().getGridInstance();
        dataGrid.cancelEditData();
        this.domain.tcLowerLevelList.set(lodash.cloneDeep(this.domain.tcLowerLevelListCopy));
        this.enableTcLowerApply = false;
        this.confirmRowButtonClicked = false;
        this.isTcDetailFromChange.set(false);
        this.isTcLowerUpdated = false;
        if (this.snUpperLevel() && this.snUpperLevel().ulsn > 0 && this.domain.lockedSn == this.snUpperLevel().ulsn) {
            this.unlockRecord(this.snUpperLevel().ulsn);
        }
    }

    hasEditData () {
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        if (dataGrid) {
            return dataGrid.hasEditData() || this.isTcLowerUpdated || this.isCustomElementUpdated;
        } else {
            return this.isCustomElementUpdated;
        }
    }

    cancelGridChanges () {
        const dataGrid =  this.tcLowerLevelGrid().getGridInstance();
        dataGrid.cancelEditData();
        if (this.isTcLowerUpdated) {
            const index = this.domain.tcLowerLevelList().findIndex(record => record.id == this.domain.currentLowerRecord.id);
            if (this.domain.isNewRow) {
                if (index != -1) {
                    this.domain.tcLowerLevelList.update(arr => { const newArr = [...arr]; newArr.splice(index, 1); return newArr; });
                }
                if (this.domain.lowerGridResults.length > this.domain.currentLowerIndex) {
                    this.domain.lowerGridResults.splice(this.domain.currentLowerIndex, 1);
                    if (this.domain.currentLowerIndex > 0) {
                        this.domain.currentLowerIndex--;
                    }
                    this.domain.currentLowerRecord = this.domain.lowerGridResults[this.domain.currentLowerIndex];
                }
                this.changeSelectedRow();
            } else {
                if (index != -1) {
                    this.domain.tcLowerLevelList.update(arr => {
                        const newArr = [...arr];
                        newArr[index] = lodash.cloneDeep(this.currentLowerRecordOrig);
                        return newArr;
                    });
                }
                this.domain.lowerGridResults[this.domain.currentLowerIndex] = lodash.cloneDeep(this.currentLowerRecordOrig);
                this.domain.currentLowerRecord = lodash.cloneDeep(this.currentLowerRecordOrig);
            }
            this.isTcLowerUpdated = false;
            this.domain.isNewRow = false;
            this.latestSnUpperLevel = null;
            this.confirmRowButtonClicked = false;
        }
    }

    confirmRow () {
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        this.validateRows( rows ).then( () => {
            let today = new Date();
            let date = dateToFrmtDate(today);
            for ( let row of rows ) {
                row.qaConfirmed = 'T';
                row.whoQaConfirmed = this.userData.loginId;
                row.dateQaConfirmed = date;
                this.updateModifiedRow( this.tcDetailService.convertRow( row, false, true, false ) );
            }
            this.isTcLowerUpdated = true;
            this.showUnconfirmRow.set(this.allowShowConfirmRow());
            this.showConfirmRow.set(false);
            this.performSnUpperLevelRevValidation();
        }, () => {
        } );
        this.confirmRowButtonClicked = true;
    }

    unconfirmRow () {
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        for ( let row of rows ) {
            if ( row.qaConfirmed === 'T' ) {
                this.clearQaConfirmedFields(row);
                this.updateModifiedRow( this.tcDetailService.convertRow( row, false, true, false ) );
            }
        }
        this.isTcLowerUpdated = true;
        this.performSnUpperLevelRevValidation();
        this.showConfirmRow.set(this.allowShowConfirmRow());
        this.showUnconfirmRow.set(false);
    }

    updateModifiedRow ( row ) {
        if ( row.isConfigComplete !== 'T' ) {
            for ( let i = 0; i < this.tcModifiedLowerLevelList.length; i++ ) {
                let existingRow = this.tcModifiedLowerLevelList[i];
                if ( row.businessUnit == existingRow.businessUnit && row.llsn == existingRow.llsn ) {
                    this.tcModifiedLowerLevelList.splice( i, 1, row );
                    return;
                }
            }
            if ( row.isModified ) {
                row.isModified = false;
                row.isInserted = true;
            }
            this.tcModifiedLowerLevelList.push( row );
        }
    }

    updateRows () {
        return new Promise((resolve, reject) => {
            if (! this.massDataEntry()) {
                this.tcModifiedLowerLevelList = [];
                for (let row of this.domain.tcLowerLevelList()) {
                    let lowerLevelRow = this.tcDetailService.convertRow(row, row.isDeleted, row.isModified, row.isInserted);
                    lowerLevelRow.customElementDataMap = this.getUpdatedLowerLevelCustomElementData(row);
                    this.tcModifiedLowerLevelList.push(lowerLevelRow);
                }
                let lowerLevelList = lodash.cloneDeep(this.tcModifiedLowerLevelList);
                for (let row of lowerLevelList) {
                    row.llComponentReleaseDate = typeof row.llComponentReleaseDate != 'string' ? dateToFrmtDate(row.llComponentReleaseDate) : row.llComponentReleaseDate;
                    row.llEffectStartDate = typeof row.llEffectStartDate != 'string' ? dateToFrmtDate(row.llEffectStartDate) : row.llEffectStartDate;
                    row.llEffectEndDate = typeof row.llEffectEndDate != 'string' ? dateToFrmtDate(row.llEffectEndDate) : row.llEffectEndDate;
                    row.dateConfirmed = typeof row.dateConfirmed != 'string' ? dateToFrmtDate(row.dateConfirmed) : row.dateConfirmed;
                    row.dateModified = typeof row.dateModified != 'string' ? dateToFrmtDate(row.dateModified) : row.dateModified;
                    row.dateQaConfirmed = typeof row.dateQaConfirmed != 'string' ? dateToFrmtDate(row.dateQaConfirmed) : row.dateQaConfirmed;
                    row.shelfLifeExpiration = row.shelfLifeExpiration != undefined ? dateToFrmtDate(row.shelfLifeExpiration) : row.shelfLifeExpiration;
                    row.shelfLifeWipExpiration = row.shelfLifeWipExpiration != undefined ? dateToFrmtDateDetailedWithoutAmPm(row.shelfLifeWipExpiration) : row.shelfLifeWipExpiration;
                }
                let params = {
                    "loginId":                this.userData.loginId,
                    "businessUnit":           this.userData.businessUnit,
                    "ulsn":                   this.snUpperLevel().ulsn,
                    "ulRev":                  this.snUpperLevel().ulRev,
                    "lowerConfigurationList": lowerLevelList
                };
                this.tcDetailService.updateTcLowerLevel(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.success === 'T') {
                            this.updateDmWhereUsedListForLowerLevel();
                            this.snUpperLevel.set(data.snUpperLevel);
                            this.domain.tcSelectedRow = this.snUpperLevel();
                            this.enableTcLowerApply = false;
                            this.loadCustomElementsData().then(() => {
                                if (this.snUpperLevel() && this.snUpperLevel().ulsn > 0 && this.domain.lockedSn == this.snUpperLevel().ulsn) {
                                    this.unlockRecord(this.snUpperLevel().ulsn);
                                }
                                this.initializeUILayout();
                                resolve([]);
                            });
                        }
                    }
                });
            } else {
                this.tcModifiedLowerLevelList = [];
                for (let row of this.domain.tcLowerLevelList()) {
                    let lowerLevelRow = this.tcDetailService.convertRow(row, row.isDeleted, row.isModified, row.isInserted);
                    lowerLevelRow.customElementDataMap = this.getUpdatedLowerLevelCustomElementData(row);
                    this.tcModifiedLowerLevelList.push(lowerLevelRow);
                }
                let rows = [];
                for (let row of this.tcModifiedLowerLevelList) {
                    if (row.isConfigComplete !== 'T') {
                        rows.push(row);
                    }
                }
                for (let row of this.deletedLowerLevelList) {
                    if (row.isConfigComplete !== 'T') {
                        rows.push(row);
                    }
                }
                this.deletedLowerLevelList = [];
                let upperLevels = [];
                for (let row of rows) {

                    let upperLevel = this.tcDetailService.findUpperLevel(upperLevels, this.userData.businessUnit, row.llUlsn, row.ulRev);
                    upperLevel.lowerConfigurationList.push(row);
                }
                let filteredUpperLevels = [];

                for (let upperLevel of upperLevels) {
                    for (let lowerLevel of upperLevel.lowerConfigurationList) {
                        if (lowerLevel.isDeleted || lowerLevel.isModified || lowerLevel.isInserted) {
                            upperLevel.lowerConfiguationList = upperLevel.lowerConfigurationList.filter(item => !item.isDeleted);
                            filteredUpperLevels.push(upperLevel);
                            break;
                        }
                    }
                }

                this.filterLockedUpperLevels = [];
                this.actuallyUpdateRows(filteredUpperLevels, resolve);

            }
        });
    }

    actuallyUpdateRows ( upperLevels, resolve?:any ) {
        if ( upperLevels.length > 0 ) {
            this.checkRecordLockStatusMassUpdate(upperLevels[0].ulsn).then( data => {
                if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.filterLockedUpperLevels.push(upperLevels[0].ulsn);
                    upperLevels.splice( 0, 1 );
                    this.actuallyUpdateRows( upperLevels );
                } else {
                    this.tcDetailService.updateTcLowerLevel( upperLevels[0] ).subscribe( data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.snUpperLevel.set(data.snUpperLevel);
                            upperLevels.splice( 0, 1 );
                            this.actuallyUpdateRows( upperLevels );
                        }
                    } );
                }
            });
        } else {
            this.enableTcLowerApply = false;
            this.getTcLowerLevelList().then(() => {
            });
        }
        if ( this.filterLockedUpperLevels.length > 0 ) {
            this.warningMessage =  this.lang().ONE_OR_MORE_RECORDS_LOCKED + "\n LL_ULSN :" + this.filterLockedUpperLevels;

            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validateRows ( rows ) {
        let deferred = ($).Deferred();
        deferred.resolve( [] ); // Change this later;
        return deferred.promise();
    }

    checkRecordLockStatusMassUpdate(lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "SN"
        };
        return firstValueFrom(this.tcDetailService.recordLockStatus(params)).then( result => result );
    }

    completeTc () {
        if ( this.domain.isShopFloorTc()  ) {
            let failedOpCodeList = priorStepOrdersIncomplete( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData);
            if ( failedOpCodeList ) {
                this.failedOpCodeList =  failedOpCodeList;
                this.priorOpNotCompletedMsg = this.getVariMessage("WARN_COMPLETE_PRIOR_OPERATION_SIMPLE");
                const modal = this.incompleteOpModalTcDetail();
                if (modal) {
                    showModal(modal.nativeElement);
                }
                return;
            }
        }
        let self = this;
        if ( this.massDataEntry() || this.configurationComplete() != true ) {
            if (! this.massDataEntry()) {
                this.validateCustomElementRequiredFields(false, false, false, true).then(result => {
                    if (result) {
                        this.completeValidations(self.snUpperLevel(), false, true).then(success => {
                            if (!success) {
                                return;
                            }
                            let params = {
                                "snUpperLevel": self.snUpperLevel(),
                                "businessUnit": self.userData.businessUnit
                            };
                            self.tcDetailService.completeTraceableConfigureation( params ).subscribe( data => {
                                let message = data.message;
                                if ( message ) {
                                    self.warningMessage = self.lang()[message] ? self.lang()[message] : message;

                                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.domain.tcLowerLevelList.set(data.lowerConfigurationList);
                                    this.updateLowerLevelAfterFetchingData();
                                    self.snUpperLevel.set(lodash.merge(self.snUpperLevel(), data.snUpperLevel));
                                    self.domain.tcSelectedRow = lodash.merge(self.domain.tcSelectedRow, data.snUpperLevel);
                                    if ( self.snUpperLevel().isConfigComplete == 'T' ) {
                                        self.userCanEditLower.set(false);
                                        self.configurationComplete.set(true);
                                        self.uidUpperEnabled.set(self.snUpperLevel().ulSerialNumber ? true : false);
                                        self.gridCanEdit.set(self.userCanEditLower());
                                        self.domain.snUpperLevel = lodash.cloneDeep(self.snUpperLevel());
                                    }
                                    this.domain.listRefreshForDetail = true;
                                    self.tcLowerLevelGridConfig.set(self.getLowerLevelGridConfig( self.lang() ));
                                    this.userCanEditLower.set(!self.isScreenViewOnly() && !this.configurationComplete());
                                    // self.isScreenViewOnly = true;
                                    // wait to apply filter so all is prepped before we do
                                   setTimeout( () => self.filterChange(), 1000 );
                                    // this.deviceApproveClick();
                                    if (!isNullOrEmpty(this.snUpperLevel().inventoryItemNumber) &&
                                        !isNullOrEmpty(this.snUpperLevel().ulPartNumber)) {
                                        this.triggerShelfLifeUpdateFromTcDetail(this.snUpperLevel());
                                    } else {
                                        this.triggerDeviceApprovalAfterTcComplete();
                                    }
                                    this.loadCustomElementsData();
                                }
                            } );
                        }, reason => {
                            self.warningMessage = reason;
                        });
                    }
                });
            } else {
                this.getRealSelectedUpperLevels(true).then(results => {
                    let promises = results.map((upperLevel: any) => {
                        return this.completeValidations(upperLevel.snUpperLevel, false, false).then(success => {
                            upperLevel.validated = success;
                            return upperLevel;
                        });
                    });
                    Promise.all(promises).then(results1 => {
                        return results1.map(upperLevel => {
                            if (upperLevel.validated && !upperLevel.isConfigComplete) {
                                let params = {
                                    "snUpperLevel": upperLevel.snUpperLevel,
                                    "businessUnit": upperLevel.snUpperLevel.businessUnit
                                };
                                return self.tcDetailService.completeTraceableConfigureation(params).subscribe(data => {
                                    if (data.message) {
                                        upperLevel.completeSuccess = false;
                                    } else {
                                        upperLevel.completeSuccess = true;
                                        upperLevel.snUpperLevel = data.snUpperLevel;
                                    }
                                    return upperLevel;
                                });
                            } else {
                                upperLevel.completeSuccess = upperLevel.isConfigComplete && upperLevel.validated;
                                //return this.$q.resolve(upperLevel);
                                return new Promise((resolve)=>{
                                    resolve(upperLevel);
                                });
                            }
                        });
                    }).then(promises => {
                        Promise.all(promises).then(results1 => {
                            this.domain.attemptedUpperLevels = results1;
                            this.domain.listRefreshForDetail = true;
                            let completedUpperLevels = this.domain.attemptedUpperLevels.filter(upperLevel => upperLevel.completeSuccess == true).map(upperLevel => upperLevel.snUpperLevel);
                            this.getTcLowerLevelListForMassDataEntry().then(() => {
                               setTimeout( () => self.filterChange(), 1000 );
                                this.deviceApproveClick(completedUpperLevels);
                            });
                        });
                    });
                });
            }
        }
    }

    getRealSelectedUpperLevels (value?: any) {
        let upperLevels = this.getSelectedUpperLevels();
        let promises = upperLevels.map(upperLevel => {
            let params = {
                "businessUnit": upperLevel.businessUnit,
                "ulsn":         upperLevel.ulsn
            };
            return firstValueFrom(this.tcDetailService.getTraceableConfig(params)).then(result => result).then(data => {
                return {
                    "snUpperLevel":     data.snUpperLevel,
                    "isConfigComplete": data.snUpperLevel.isConfigComplete == 'T'
                };
            });
        });
        return Promise.all(promises);
    }

    getSelectedUpperLevels ( self?:any ) {
        if (!self) {
            self = this;
        }
        let rows = this.tcLowerLevelGrid().getGridInstance().getSelectedRowsData();
        let upperLevels = [];
        let upperLevelMap = new Map();
        for (let row of rows) {
            let key = `${row.businessUnit}:${row.llUlsn}:${row.ulRev}`;
            if (!upperLevelMap.has(key)) {
                let upperLevel = {
                    "businessUnit":   row.businessUnit,
                    "ulsn":           row.llUlsn,
                    "ulRev":          row.ulRev,
                    "ulSerialNumber": row.ulSerialNumber,
                    "ulPartNumber":   row.ulPartNumber
                };
                upperLevelMap.set(key, upperLevel);
                upperLevels.push(upperLevel);
            }
        }
        return upperLevels;
    }

    checkSnUpperLevelFilterChange () {
        return this.oldSnUpperLevelFilter.ulLotCode != this.snUpperLevelFilter.ulLotCode
            || this.oldSnUpperLevelFilter.ulSerialNumber != this.snUpperLevelFilter.ulSerialNumber
            || this.oldSnUpperLevelFilter.ulHeatCode != this.snUpperLevelFilter.ulHeatCode
            || this.oldSnUpperLevelFilter.ulDateCode != this.snUpperLevelFilter.ulDateCode
            || this.oldSnUpperLevelFilter.workOrder != this.snUpperLevelFilter.workOrder
            || this.oldSnUpperLevelFilter.ulReceiverNumber != this.snUpperLevelFilter.ulReceiverNumber
            || this.oldSnUpperLevelFilter.ulTraceCode != this.snUpperLevelFilter.ulTraceCode
            || this.oldSnUpperLevelFilter.ulPartNumber != this.snUpperLevelFilter.ulPartNumber;
    }

    updateOldSnUpperLevelFilter () {
        this.oldSnUpperLevelFilter.ulLotCode = this.snUpperLevelFilter.ulLotCode;
        this.oldSnUpperLevelFilter.ulSerialNumber = this.snUpperLevelFilter.ulSerialNumber;
        this.oldSnUpperLevelFilter.ulHeatCode = this.snUpperLevelFilter.ulHeatCode;
        this.oldSnUpperLevelFilter.ulDateCode = this.snUpperLevelFilter.ulDateCode;
        this.oldSnUpperLevelFilter.workOrder = this.snUpperLevelFilter.workOrder;
        this.oldSnUpperLevelFilter.ulReceiverNumber = this.snUpperLevelFilter.ulReceiverNumber;
        this.oldSnUpperLevelFilter.ulTraceCode = this.snUpperLevelFilter.ulTraceCode;
        this.oldSnUpperLevelFilter.ulPartNumber = this.snUpperLevelFilter.ulPartNumber;
    }

    updateLowerLevelCommentsText () {
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.isModified = true;
            row.isLowerLevelTextRevised = true;
            row.llcustText = this.domain.lowerLevelComments;
            this.isTcLowerUpdated = true;
            this.dataModified();
        }
    }

    saveLowerLevelAttachments ( attachmentGrp ) {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if ( row != null ) {
            row.isModified = true;
            row.attachmentGrp = attachmentGrp;
            this.isTcLowerUpdated = true;
            this.dataModified();
        }
    }

    updateUpperLevelCommentsText () {
        this.snUpperLevel.update(s => ({...s, upperLevelComments: this.domain.upperLevelComments}));
        this.isUpperLevelCommentsChange = true;
        //$("#saveSFETcDetailFrom").removeAttr("disabled");
        this.dataModified();
    }
    saveUpperLevelAttachments ( attachmentGrp ) {
        this.snUpperLevel.update(s => ({...s, attachmentGrp: attachmentGrp}));
        this.dataModified();
    }

    clickApplyChanges(): void {
        if (!this.tcDetailService.validateConfigAfterChange(this)) {
            return;
        }
        this.validateCustomElementRequiredFields(true, false, this.domain.snSetup.validateConfigAfterChange !== 'T').then(result => {
            if (result) {
                this.clickApplyChangesAction();
            }
        });
    }

    clickApplyChangesAction() {

        return this.validateSnUpperLevelRevision().then(passed => {
            if (passed) {
                this.latestSnUpperLevel = null;
                this.confirmRowButtonClicked = false;
                return this.validateRowChanges();
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("CONFIG_HAS_BEEN_UPDATED_WARN"), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    async saveGridChanges(): Promise<void> {
        let isSaveable = await this.isSaveable();
        if (!isSaveable) {
            return;
        }
        this.currentLowerRecordOrig = lodash.cloneDeep(this.domain.currentLowerRecord);
        this.isTcLowerUpdated = false;
        this.domain.isNewRow = false;
        this.enableTcLowerApply = true;
        if (! this.massDataEntry()) {
            this.lockIfUnlocked();
        }
    }

    async isSaveable(): Promise<boolean> {
        const grid = this.tcLowerLevelGrid();
        if (!grid || !await this.tcDetailService.isUpdatingValueValid(grid)) {
            return false;
        }
        if (this.domain.currentLowerRecord) {
            let allowEmptyField = await this.checkEmptyFields();
            if (!allowEmptyField) {
                return false;
            }
        }
        return true;
    }

    checkEmptyFields(): Promise<boolean> {
        let lang = this.lang();
        let emptyFieldList: string[] = [];
        let currentRow = this.domain.currentLowerRecord;
        let columns = this.tcDetailService.getLowerLevelGridColumns(this.lang(), true, this.domain);

        if (isNullOrEmptyString(currentRow.llQtyType) && this.hasEditAccess(columns, 'llQtyType')) {
            emptyFieldList.push(lang['QUANTITY_TYPE']);
        }
        if (isNullOrEmptyString(currentRow.llComponentFindNumber) && this.hasEditAccess(columns, 'llComponentFindNumber')) {
            emptyFieldList.push(lang['COMPONENT_FIND_NUMBER']);
        }
        if (isNullOrEmptyString(currentRow.llComponentType) && this.hasEditAccess(columns, 'llComponentType')) {
            emptyFieldList.push(lang['COMPONENT_TYPE']);
        }
        if (currentRow.llComponentLnNumber == null && this.hasEditAccess(columns, 'llComponentLnNumber')) {
            emptyFieldList.push(lang['COMPONENT_LINE_NUMBER']);
        }

        let warningMessage = lang['FOLLOWING_FIELDS_ARE_EMPTY'].replace( "%1%", emptyFieldList.join(', ') );
        if (emptyFieldList.length > 0) {
            return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return Promise.resolve(true);
                    } else if(this.enums.MESSAGE_DIALOG_BOX.NO){
                        return Promise.resolve(false);
                    }
                });
        }
        return Promise.resolve(true);
    }

    hasEditAccess(columns: any, dataField: string): boolean {
        return columns.find((col) => col.dataField == dataField).allowEditing;
    }

    validateRowChanges() {
        return this.tcDetailService.validateChanges( this ).then( result =>{ //mob 7/15/16 #32909
            if ( result ) {
                return this.updateRows();
            }
        } );
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        const zoomMemoForm = this.zoomMemoForm();
        if (zoomMemoForm) {
            zoomMemoForm.openZoomMemoForm(element);
        }
    }

    // Navigation
    prevRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.loadChangedTcRecord();
        }
    }

    nextRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.loadChangedTcRecord();
        }
    }

    firstRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.loadChangedTcRecord();
        }
    }

    lastRecord () {
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.loadChangedTcRecord();
        }
    }

    loadChangedTcRecord() {
        this.domain.tcSelectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.domain.partList.set([]);
        this.domain.partList.update(arr => [...arr, {
            "partNo":   this.domain.tcSelectedRow.ulPartNumber,
            "ulsn":     this.domain.tcSelectedRow.ulsn,
            "ulRev":    this.domain.tcSelectedRow.ulRev,
            "partDesc": this.domain.tcSelectedRow.partDescription
        }]);
        this.configurationComplete.set(this.domain.tcSelectedRow.isConfigComplete === 'T');
        this.uidUpperEnabled.set(this.domain.tcSelectedRow.ulSerialNumber ? true : false);
        this.userCanEditLower.set(!this.isScreenViewOnly() && !this.configurationComplete() && this.domain.tcSelectedRow.rstatus != 'D');
        this.gridCanEdit.set(this.userCanEditLower());
        this.loadUpperLevelCommentAttachments(this.domain.tcSelectedRow);
        this.getTcLowerLevelList().then(() => {
            setTimeout(() => {
                let lowerLevelData = this.domain.tcLowerLevelList().length != 0? this.domain.tcLowerLevelList()[0] : null;
                this.loadLowerLevelCommentAttachments(lowerLevelData);
            }, 100);
            this.initializeUILayout();
        });
    }

    getOpCodeFailiedDataGridConfig(gridId) {

        let gridContainer = "sfeClockFailedDataGridContainer";
        var gridConfig = GridComponent.getGridDefaultConfig(gridContainer);
        var customGridConfig = {
            "dataSource": {
                "store": {
                    "type": "array",
                    "key":  "operationCode",
                    "data": []
                }
            },
            "columnAutoWidth": false,
            "height":          250,
            "headerFilter":    { "visible": false },
            "wordWrapEnabled": false,
            "columns":         [ {
                "alignment": 'center',
                "dataField": "stepOrder",
                "caption":   this.lang().STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": "stepOrderSub",
                "caption":   this.lang().SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": "stepOrderDesc",
                "caption":   this.lang().STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": "operationCode",
                "caption":   this.lang().OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": "operationCodeDesc",
                "caption":   this.lang().OPERATION_CODE_DESC
            }
            ],
            "masterDetail": {
                "enabled":  true,
                "template": function (container, options) {
                    var ChildData = options.data;

                    container.addClass("internal-grid-container");

                    ($("<div>") as any)
                        .addClass("internal-grid")
                        .dxDataGrid({
                            "allowColumnReordering": true,
                            "headerFilter":          {
                                "visible": false
                            },
                            "rowAlternationEnabled": true,
                            "selection":             {
                                "mode": 'single'
                            },
                            "wordWrapEnabled": false,
                            "columnAutoWidth": true,
                            "onRowClick":      (info) => {
                                info.jQueryEvent.stopPropagation();
                            },
                            "columns": [ {
                                "alignment": 'center',
                                "dataField": "serialNumber",
                                "caption":   this.lang().SERIAL_NUMBER
                            }
                            ],
                            "dataSource": {
                                "store": {
                                    "type": "array",
                                    "key":  "serialNumber",
                                    "data": ChildData.serialList
                                }
                            }
                        }).appendTo(container);
                }
            }
        };
        let myConfig = lodash.merge({}, gridConfig, customGridConfig);
        ($("#" + gridId) as any).dxDataGrid(myConfig);
    }

    openModifyKeyDataModal () {
        if ( this.domain.isShopFloorTc()  ) {
            let failedOpCodeList = priorStepOrdersIncomplete( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData);
            if ( failedOpCodeList ) {
                this.failedOpCodeList =  failedOpCodeList;
                this.priorOpNotCompletedMsg = this.getVariMessage("WARN_COMPLETE_PRIOR_OPERATION_SIMPLE");
                const modal = this.incompleteOpModalTcDetail();
                if (modal) {
                    showModal(modal.nativeElement);
                }
                return;
            }
        }
        this.modifyTcRecord.set(lodash.cloneDeep(this.snUpperLevel()));
        this.modifyTcRecord.update(r => ({ ...r, upperLevelComments: this.domain.upperLevelComments || r.upperLevelComments }));
        this.initTcCreateUpdateFlags(this.modifyTcRecord());
        this.itemMasterRec.set({});
        this.getItemMasterRecordData(true);
        const modal = this.tcModifyKeyDataModal();
        if (modal) {
            ($(modal.nativeElement) as any).modal('show');
        }

    }

    modifyKeyDataOk () {
        if (this.validateModifyKeyData()) {
            if (this.modifyTcRecord().upperLevelComments != this.snUpperLevel().upperLevelComments) {
                this.isUpperLevelCommentsChange = true;
            }
            this.domain.upperLevelComments = this.modifyTcRecord().upperLevelComments;
            if (this.modifyTcRecord().isConfigComplete != this.snUpperLevel().isConfigComplete) {
                this.domain.listRefreshForDetail = true;
            }
            if (this.modifyTcRecord().deviceApproved != this.snUpperLevel().deviceApproved) {
                this.domain.listRefreshForDetail = true;
            }
            let updateOperation = this.modifyTcRecord().ulOperation != this.snUpperLevel().ulOperation;
            if (this.modifyTcRecord().workOrder) {
                this.angularDataService.addMRUEntry('workOrderMRU', this.modifyTcRecord().workOrder);
            }
            if (this.modifyTcRecord().ulPartNumber) {
                this.angularDataService.addMRUEntry('partNumberMRU', this.modifyTcRecord().ulPartNumber);
            }
            if (this.modifyTcRecord().ulReceiverNumber) {
                this.angularDataService.addMRUEntry('receiverNumberMRU', this.modifyTcRecord().ulReceiverNumber);
            }
            this.clickSave(this.modifyTcRecord()).then(() => {
                if (updateOperation) {
                    let params = {
                        "ulsn":         this.snUpperLevel().ulsn,
                        "ulRev":        this.snUpperLevel().ulRev,
                        "ulOperation":  this.snUpperLevel().ulOperation,
                        "businessUnit": this.snUpperLevel().businessUnit
                    };
                    this.tcDetailService.updateDrillDownOperations(params).subscribe(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.reloadTcDetail();
                        }
                    });
                } else {
                    this.reloadTcDetail();
                }
            });
        }
    }

    reloadTcDetail() {
        this.navigateWithReload(this.domain.isShopFloorTc()
            ? '/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail'
            : '/app/traceableconfiguration/tcdetail');
    }

    validateModifyKeyData() {
        if (!this.modifyTcRecord().ulPartNumber) {
            this.messageDialogBoxService.show(this.lang().PLEASE_ENTER_A_PART_NUMBER_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if ((this.domain.showTraceCodes && ((this.itemMasterRec().traceByDateCode == 'T' && !this.modifyTcRecord().ulDateCode) || (this.itemMasterRec().traceByHeatCode == 'T' && !this.modifyTcRecord().ulHeatCode)
                || (this.itemMasterRec().traceByLotCode == 'T' && !this.modifyTcRecord().ulLotCode) || (this.itemMasterRec().traceByTraceCode == 'T' && !this.modifyTcRecord().ulTraceCode)
                || (this.itemMasterRec().traceByWorkOrder == 'T' && !this.modifyTcRecord().workOrder) || (this.itemMasterRec().traceByReceiverNumber == 'T' && !this.modifyTcRecord().ulReceiverNumber)))) { // DDD 3/2/2019 : Added this.domain.showTraceCodes param-check in the validation otherwise it will fail validation even when fields are hidden
            this.messageDialogBoxService.show(this.lang().PLEASE_ENTER_TRACEABLE_ELEMENT_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (this.itemMasterRec().traceByInventoryItemNumber == 'T' && !this.modifyTcRecord().inventoryItemNumber) {
            this.warningMessage2 = this.lang().PLEASE_ENTER_INVENTORY_ITEM_NUMBER_BEFORE_CONTINUING;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    cancelModifyKeyData() {
        this.enableTcLowerApply = false;
        if (this.snUpperLevel() && this.snUpperLevel().ulsn > 0 && this.domain.lockedSn == this.snUpperLevel().ulsn) {
            this.unlockRecord(this.snUpperLevel().ulsn);
        }
    }

    openCreateIndependentTcModal() {

        this.partSelectWarnMessage = "";
        this.newTcRecord.set({
            businessUnit: this.userData.businessUnit,
            quantity: 1,
            traceBomPartRev: null,
            useTraceBom: "F",
            skipBomUpperLevelValidation: false,
            loginId: this.userData.loginId,
            popLowerLvlUsingWoPickList: this.userData.businessUnitObj.usePickListCreateConfig == "T" ? true : false
        });
        this.initTcCreateUpdateFlags(this.newTcRecord());
        if (this.userData.businessUnitObj.workOrderAsLotCode == "T") {
            this.newTcRecord.update(n => ({...n, ulLotCode: lodash.cloneDeep(n.workOrder)}));
        }
        this.ulPartRevFromServer = null;
        this.isTraceBomConfirmed = false;
        this.specifyUseTraceBom = true;
        this.itemMasterRec.set({});
        this.skipValidation = false;

        const modal = this.tcCreateModal();
        if (modal) {
            ($(modal.nativeElement) as any).modal('show');
        }
        this.checkForSessionVariable();
    }

    checkForSessionVariable() {
        if (localStorage.getItem('tcEnableSessionVar')  ==  'T' ) {
            if (localStorage.getItem('tcConfirmSessionVarUse') ==  'T') {
                this.warningMessageYesNo2 = this.lang().WOULD_YOU_LIKE_TO_TO_USE_OPERATION_CODE;
                this.warningMessageYesNo2 = this.warningMessageYesNo2.replace("%1%", localStorage.getItem('dfltOpCodeForTc'));

                this.tipSharedService.messageDialogBoxService.show(this.warningMessageYesNo2, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {

                        this.softWarningClickYes2(true);
                    }
                });
                this.softWarningClickYes2 = this.useDefaultOpCodeFromSessionVaribale;
                this.softWarningClickNo2 = null;
            } else {
                this.useDefaultOpCodeFromSessionVaribale();
            }
        } else {
            this.newTcRecord.update(n => ({...n, ulOperation: this.domain.snSetup.defaultOpcodeConfig}));
        }
    }

    useDefaultOpCodeFromSessionVaribale() {
        this.newTcRecord.update(n => ({...n, ulOperation: localStorage.getItem('dfltOpCodeForTc')}));
        this.softWarningClickYes2 = null;
    }

    // Create Tc Find Form Start
    openPartNumberFindFormModal(forModifyKeyData = false) {
        this.forModifyKeyData = forModifyKeyData;
        this.llPartNumberFindFormOpened = false;
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == 'T') {

            this.findFormLoaded.partNumber = true;
            setTimeout(() => {

                this.partNumberFindForm.loadComponent().then(element=>{
                    element.showFindForm(false);
                })
            }, 0);
        } else {
            this.warningMessage = this.lang().SECURITY_GROUP_PREVILEGES_ITAR_RESTRICTED;

            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }
    openPartNumberFindFormModalForGrid() {
        this.llPartNumberFindFormOpened = true;
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {

            this.partNumberFindForm.loadComponent().then(element=>{
                element.showFindForm(false);
            })
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0]) {
            if (this.llPartNumberFindFormOpened) {
                let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
                let data = dataGrid.getSelectedRowsData()[0];

                data.llPartNumber = selectedRows[0].partNumber;
                data.partDesc = selectedRows[0].partDesc;
                data.traceByTraceCode = selectedRows[0].traceByTraceCode;
                data.traceByLotCode = selectedRows[0].traceByLotCode;
                data.traceByHeatCode = selectedRows[0].traceByHeatCode;
                data.traceByDateCode = selectedRows[0].traceByDateCode;
                data.traceByReceiverNumber = selectedRows[0].traceByReceiverNumber;
                data.traceBySerialNumber = selectedRows[0].traceBySerialNumber;
                data.traceByWorkOrder = selectedRows[0].traceByWorkOrder;
                data.traceByShelfLife = selectedRows[0].traceByShelfLife;
                data.traceByUid = selectedRows[0].traceByUid;
                data.traceByInventoryItemNumber = selectedRows[0].traceByInventoryItemNumber;
                data.partCriticality = selectedRows[0].partCriticalityCode;
                data.externallyManaged = selectedRows[0].externallyManaged;
                data.tcmOverConsumptionValid = selectedRows[0].tcmOverConsumptionValid;
                data.temperatureControlledItem = selectedRows[0].temperatureControlledItem;
                data.suppressMatAllocToHost = selectedRows[0].suppressMatAllocToHost;
                data.treatInventoryAsSingleItem = selectedRows[0].treatInventoryAsSingleItem;
                data.lifeCycleDuration = selectedRows[0].lifeCycleDuration;
                this.isTcLowerUpdated = true;

                this.getWorkOrderForPNSN(data.llPartNumber, data.llSerialNumber, data);
                let selectedRow: TcLowerLevel = this.domain.tcLowerLevelList().find(row => row.snLowerLevelPk == selectedRows[0].snLowerLevelPk);
                if (selectedRow) {
                    this.getPartNumberDetailsForLowerLevelPartNumberRowUpdate(selectedRows[0].partNumber, selectedRow);
                }
            } else if (!this.forModifyKeyData) {
                this.newTcRecord.update(n => ({...n, ulPartNumber: selectedRows[0].partNumber, ulPartRevision: selectedRows[0].partRevision}));
                this.itemMasterRec.set(selectedRows[0]);
                if (this.lowerLevelToSet && this.lowerLevelToSet.llPartNumber != selectedRows[0].partNumber) {
                    let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
                    dataGrid.saveEditData().then(() => {
                        this.lowerLevelToSet.llPartNumber = selectedRows[0].partNumber;
                        this.lowerLevelToSet.partCriticalityCode = selectedRows[0].partCriticalityCode;
                        this.lowerLevelToSet.isModified = true;
                        this.tcDetailService.updateTraceByFields(this.lowerLevelToSet).then(() => {
                            dataGrid.refresh();
                            dataGrid.repaint();
                        });
                    });
                }
            } else {
                this.modifyTcRecord.update(m => ({...m, ulPartNumber: selectedRows[0].partNumber}));
                this.itemMasterRec.set(selectedRows[0]);
            }
        }

    }

    openOperationFindFormModal(forModifyKeyData?:any) {
        this.forModifyKeyData = forModifyKeyData;
        this.operationFindFormParams = {
            "appliesTo": [ "APPLIES_TO_TC" ]
        };
        this.findFormLoaded.operation = true;
        setTimeout(() => {
            this.operationFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
        }, 0);
    }

    selectOperationFind(selectedRows) {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].appliesToTc == 'T') {
                if (!this.forModifyKeyData) {
                    this.newTcRecord.update(n => ({...n, ulOperation: selectedRows[0].operationCode}));
                } else {
                    this.modifyTcRecord.update(m => ({...m, ulOperation: selectedRows[0].operationCode}));
                }
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_TC'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    tcCreateModalCancelClick() {
        this.skipValidation = true;
    }

    operationCodeBlurred (newTcRecord) {
        if (this.isReturningFocusToOpCode) { return; }
        let params = {
            "operation":    newTcRecord ? this.newTcRecord().ulOperation : this.modifyTcRecord().ulOperation,
            "businessUnit": this.userData.businessUnit
        };
        if (params.operation && !this.skipValidation) {
            firstValueFrom(this.tcDetailService.getOperation(params)).then(result => result).then(data => {
                if (data && data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        this.isReturningFocusToOpCode = true;
                        if (newTcRecord) {
                            $('#newTcRecord_ulOperation').focus();
                        } else {
                            $('#modifyTcRecord_ulOperation').focus();
                        }
                        setTimeout(() => { this.isReturningFocusToOpCode = false; }, 0);
                    });
                } else if (data && data.appliesToTc != 'T') {
                    this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_TC'), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        this.isReturningFocusToOpCode = true;
                        if (newTcRecord) {
                            $('#newTcRecord_ulOperation').focus();
                        } else {
                            $('#modifyTcRecord_ulOperation').focus();
                        }
                        setTimeout(() => { this.isReturningFocusToOpCode = false; }, 0);
                    });
                }
            });
        }
    }

    openSerialAssignFindFormModal() {
        this.findFormLoaded.serialAssign = true;
        this.serialAssignFindForm.loadComponent().then(element=>{
            element.showFindForm(false);
        });
    }

    serialAssignFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow[0].serialnum) {
            this.populateSerialNumberForNewTCRecord(selectedRow[0]);
        }
    }

    populateSerialNumberForNewTCRecord(serialNumber) {
        this.newTcRecord.update(n => ({...n, ulSerialNumber: serialNumber.serialnum}));
        this.newTcRecord.update(n => ({...n, workOrder: serialNumber.workOrder}));
        if (this.newTcRecord().workOrder) {
            this.getWorkOrder(false, true);
        } else {
            this.newTcRecord.update(n => ({...n, ulPartNumber: serialNumber.partNumber}));
            this.newTcRecord.update(n => ({...n, quantity: 1}));
        }
    }

    getSerialNumbers() {
        if (this.newTcRecord().ulSerialNumber) {
            this.serialAssignListGridData = [];
            let params = {
                "internalSn":   this.newTcRecord().ulSerialNumber ? this.newTcRecord().ulSerialNumber.toUpperCase() : "",
                "partNumber":   this.newTcRecord().ulPartNumber ? this.newTcRecord().ulPartNumber : "",
                "workOrder":    this.newTcRecord().workOrder ? this.newTcRecord().workOrder : "",
                "businessUnit": this.userData.businessUnit

            };

            this.tcDetailService.findSerialAssignList(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;

                    this.tipSharedService.messageDialogBoxService.show(this.warningMessageYesNo2, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.serialAssignList.length > 0) {
                        this.populateSerialNumberForNewTCRecord(data.serialAssignList[0]);
                    }
                }
            });
        } else {
            this.newTcRecord.update(n => ({...n, workOrder: ""}));
        }
    }

    openReceiverFindFormModal(forModifyKeyData = false) {
        this.forModifyKeyData = forModifyKeyData;
        this.findFormLoaded.receiver = true;
        setTimeout(() => {

            this.receiverFindForm.loadComponent().then(element=>{
                element.showFindForm(this);
            })
        }, 0);
    }

    openReceiverFindModlaFromGrid(rowIndex) {
        this.receiverFindFromLowerLevelGrid = true;
        this.findFormLoaded.receiver = true;
        let row = this.tcLowerLevelGrid().getGridInstance().getVisibleRows()[rowIndex];
        if (row) {
            this.domain.currentLowerRecord = row.data;
            setTimeout(() => {

                this.receiverFindForm.loadComponent().then(element=>{
                    element.showFindForm(this);
                })
            }, 0);
        }
    }

    receiverFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow[0].receiverNum) {
            if (this.receiverFindFromLowerLevelGrid) {
                this.domain.currentLowerRecord.receiverNumber = selectedRow[0].receiverNum;
                this.isTcLowerUpdated = true;
                this.receiverFindFromLowerLevelGrid = false;
                this.performSnUpperLevelRevValidation();
                this.tcDetailService.evaluateReceiver(this.domain.currentLowerRecord, this);
            } else if (!this.forModifyKeyData) {
                this.newTcRecord.update(n => ({...n, ulReceiverNumber: selectedRow[0].receiverNum}));
                this.newTcRecord.update(n => ({...n, ulPartNumber: selectedRow[0].partNumber}));
                if (this.domain.snSetup.revFromBomRecv == "R") {
                    this.newTcRecord.update(n => ({...n, traceBomPartRev: selectedRow[0].partRevision}));
                } else {
                    this.newTcRecord.update(n => ({...n, traceBomPartRev: null}));
                }
            } else {
                this.modifyTcRecord.update(m => ({...m, ulReceiverNumber: selectedRow[0].receiverNum}));
                this.modifyTcRecord.update(m => ({...m, ulPartNumber: selectedRow[0].partNumber}));
            }
        }
    }

    openWorkOrderFindFormModal(forModifyKeyData = false) {
        this.forModifyKeyData = forModifyKeyData;
        this.findFormLoaded.workOrder = true;
        setTimeout(() => {
           this.workOrderFindForm.loadComponent().then(element=>{
                element.showFindForm(false, false,null, null);
           })
        }, 0);
    }

    openWorkOrderFindMoadlFromGrid() {
        this.woFindFromLowerLevelGrid = true;
        this.findFormLoaded.workOrder = true;
        setTimeout(() => {
            this.workOrderFindForm.loadComponent().then(element=>{
                element.showFindForm(false, false,null, null);
           })
        }, 0);
    }

    selectWorkOrderFind(selectedRow: WorkOrderFindFormEvent) {
        if (selectedRow?.workOrder) {
            if (this.woFindFromLowerLevelGrid) {
                this.domain.currentLowerRecord.workOrder = selectedRow.workOrder;
                this.isTcLowerUpdated = true;
                this.woFindFromLowerLevelGrid = false;
                this.performSnUpperLevelRevValidation();
            } else if (!this.forModifyKeyData) {
                this.newTcRecord.update(n => ({...n, workOrder: selectedRow.workOrder}));
                this.newTcRecord.update(n => ({...n, ulSerialNumber: null}));
                this.populateWorkOrderForNewTCRecord(selectedRow);
            } else {
                this.modifyTcRecord.update(m => ({...m, workOrder: selectedRow.workOrder}));
            }
        }

    }

    populateWorkOrderForNewTCRecord(workOrder: SfeWorkOrderDTO) {
        this.newTcRecord.update(n => ({...n, ulPartNumber: workOrder.partNumber}));
        this.newTcRecord.update(n => ({...n, quantity: workOrder.orderQty}));
        this.newTcRecord.update(n => ({...n, ulPartRevision: workOrder.partRevision}));
        this.newTcRecord().ulLotCode = workOrder.lotCode ? workOrder.lotCode
            : this.userData.businessUnitObj.workOrderAsLotCode == "T" ? this.newTcRecord().workOrder : null;
        if (this.domain.snSetup.revFromBomRecv == "R") {
            this.newTcRecord.update(n => ({...n, traceBomPartRev: workOrder.partRevision}));
        } else {
            this.newTcRecord.update(n => ({...n, traceBomPartRev: null}));
        }
        this.getItemMasterRecordData();

        if (!this.newTcRecord().ulSerialNumber) {
            this.getWorkOrderSerialNumber();
        } else {
            this.newTcRecord.update(n => ({...n, quantity: 1}));
        }
    }

    getWorkOrder (forModifyKeyData = false, isSnPopulated = false) {
        if (this.newTcRecord().workOrder) {
            let params = {
                "workOrder":    this.newTcRecord().workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.tcDetailService.getWorkOrder(params).subscribe(data => {
                if (data.workOrder) {
                    if (!forModifyKeyData) {
                        if (!isSnPopulated) {
                            this.newTcRecord.update(n => ({...n, ulSerialNumber: null}));
                        }
                        this.populateWorkOrderForNewTCRecord(data.workOrder);
                    } else {
                        this.modifyTcRecord.update(m => ({...m, ulPartNumber: data.workOrder.partNumber}));
                    }
                } else {
                    this.clearWorkOrderDetails();
                }
            });
        } else {
            this.clearWorkOrderDetails();
        }
    }

    clearWorkOrderDetails() {
        this.newTcRecord.update(n => ({...n, ulSerialNumber: null}));
        this.newTcRecord.update(n => ({...n, ulLotCode: null}));
        this.newTcRecord.update(n => ({...n, quantity: 1}));
    }

    getWorkOrderSerialNumber() {
        if (this.newTcRecord() && this.newTcRecord().workOrder && this.newTcRecord().quantity > 0) {
            let params = {
                "workOrder":    this.newTcRecord().workOrder,
                "businessUnit": this.newTcRecord().businessUnit
            };
            this.tcDetailService.findSerialAssignList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;

                    this.tipSharedService.messageDialogBoxService.show(this.warningMessageYesNo2, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.serialAssignList && data.serialAssignList.length == 1) {
                    this.newTcRecord.update(n => ({...n, ulSerialNumber: data.serialAssignList[0].serialnum}));
                    this.newTcRecord.update(n => ({...n, quantity: 1}));
                } else {
                    this.newTcRecord.update(n => ({...n, ulSerialNumber: null}));
                }
            });
        }
    }

    // Create Tc Find Form End

    validateCreateTcData() {
        if (!this.newTcRecord().ulPartNumber) {
            this.warningMessage2 = this.lang().PLEASE_ENTER_A_PART_NUMBER_BEFORE_CONTINUING;

            this.tipSharedService.messageDialogBoxService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if ((this.domain.showTraceCodes && ((this.itemMasterRec().traceByDateCode == 'T' && !this.newTcRecord().ulDateCode) || (this.itemMasterRec().traceByHeatCode == 'T' && !this.newTcRecord().ulHeatCode)
                || (this.itemMasterRec().traceByLotCode == 'T' && !this.newTcRecord().ulLotCode) || (this.itemMasterRec().traceByTraceCode == 'T' && !this.newTcRecord().ulTraceCode)
                || (this.itemMasterRec().traceByWorkOrder == 'T' && !this.newTcRecord().workOrder) || (this.itemMasterRec().traceByReceiverNumber == 'T' && !this.newTcRecord().ulReceiverNumber)))
                || (this.itemMasterRec().traceBySerialNumber == 'T' && !this.newTcRecord().ulSerialNumber)) { // DDD 3/2/2019 : Added this.domain.showTraceCodes param-check in the validation otherwise it will fail validation even when fields are hidden
            this.warningMessage2 = this.lang().PLEASE_ENTER_TRACEABLE_ELEMENT_BEFORE_CONTINUING;

            this.tipSharedService.messageDialogBoxService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (this.itemMasterRec().traceByInventoryItemNumber == 'T' && !this.newTcRecord().inventoryItemNumber) {
            this.warningMessage2 = this.lang().PLEASE_ENTER_INVENTORY_ITEM_NUMBER_BEFORE_CONTINUING;

            this.tipSharedService.messageDialogBoxService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    promptTcBomWhenTcCreate() {
        if (!this.isTraceBomConfirmed && this.domain.snPwadmin.promptUserForBom == 'T' ) {
            this.warningMessageYesNo2 = this.lang().DO_YOU_WANT_TO_USE_BOM;

            this.tipSharedService.messageDialogBoxService.show(this.warningMessageYesNo2, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.useTcBom();
                } else {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        this.doNotUseTcBom();
                    }
                }
            });
            return false;
        }

        return true;
    }

    useTcBom() {
        this.newTcRecord.update(n => ({...n, useTraceBom: "T"}));
        this.isTraceBomConfirmed = true;
        hideModal('#warningMessageYesNoModal2');
        this.createIndependentTc(  );
    }

    doNotUseTcBom() {
        this.newTcRecord.update(n => ({...n, useTraceBom: "F"}));
        this.isTraceBomConfirmed = true;

        hideModal('#warningMessageYesNoModal2');
        this.createIndependentTc(  );
    }

    specifyUseTraceBomChanged () {
        if (!this.specifyUseTraceBom) {
            this.newTcRecord.update(n => ({...n, useTraceBom: 'F'}));
            this.isTraceBomConfirmed = false;
        }
    }

    createTcConfigValidate() {
        if (this.specifyUseTraceBom) {
            this.newTcRecord.update(n => ({...n, useTraceBom: 'T'}));
            this.isTraceBomConfirmed = true;
        }
        if (this.newTcRecord() && this.newTcRecord().popLowerLvlUsingWoPickList) {
            this.newTcRecord.update(n => ({...n, usePickList: 'T'}));
        }
        if (!this.promptTcBomWhenTcCreate()) {
            return;
        }

        this.createIndependentTc();
    }

    createIndependentTc(reactivate = false) {
        if (!reactivate && !this.validateCreateTcData()) {
            return;
        }
        if (this.newTcRecord().workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.newTcRecord().workOrder);
        }
        if (this.newTcRecord().ulPartNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.newTcRecord().ulPartNumber);
        }
        if (this.newTcRecord().ulReceiverNumber) {
            this.angularDataService.addMRUEntry('receiverNumberMRU', this.newTcRecord().ulReceiverNumber);
        }
        let params = {
            ...this.newTcRecord(),
            configEffDate: this.newTcRecord().configEffDate ? dateToFrmtDate(this.newTcRecord().configEffDate) : null
        };
        this.tcDetailService.createIndependentTcRecord(params).subscribe(data =>{
            if (data.message) {
                if (data.message == 'TRACEABLE_CONFIGURATION_REACTIVATE_CONFIRM') {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.newTcRecord.update(n => ({...n, reactivating: true}));
                            this.createIndependentTc();
                        } else if(choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.newTcRecord.update(n => ({...n, createConfigurationWithLatestBOM: true}));
                            this.createIndependentTc();
                        }
                    });
                } else {
                    this.newTcRecord.update(n => ({...n, traceBomPartRev: data.ulPartRev ? data.ulPartRev : this.domain.snSetup.substPartRev}));
                    this.errorMessageKeyValue = data.message;
                    let errorMessageTcCreate = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    if (data.message.includes("YES_NO") || data.message == 'SINGLE_TC_BOM_FOUND') {
                        this.warningMessageYesNo3 = errorMessageTcCreate;
                        this.fillDataInErrorMessage();

                       showModal('#warningMessageYesNoModal3');

                    } else if (data.message == 'NO_TC_BOM_FOUND') {
                        this.warningMessageYesNo3 = this.lang().YES_NO_NO_TRACEABLE_BOM_FOR_PN;
                        this.errorMessageKeyValue = 'YES_NO_NO_TRACEABLE_BOM_FOR_PN';
                        this.fillDataInErrorMessage();

                        showModal('#warningMessageYesNoModal3');
                    } else {
                        if (errorMessageTcCreate != "MULTIPLE_TRACEABLE_BOM_EXIST") {
                            this.warningMessage2 = errorMessageTcCreate;
                            this.fillDataInErrorMessage();

                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.ulPartRevFromServer = data.ulPartRev ? data.ulPartRev : this.domain.snSetup.substPartRev;
                            this.openBomPartRevModal(data.snBomUpperList);
                            if (this.snBOMUpperList.length > 0) {
                                this.selectBOMPartRev().getGridInstance().selectRows(this.snBOMUpperList[0], false);
                            }
                        }
                    }
                }
            } else {
                if (reactivate) {
                    this.domain.tcList.set(this.domain.tcList());
                    this.domain.tcList.update(arr => { const newArr = [...arr]; newArr.splice(this.domain.currentRecordIndex, 1); return newArr; });
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    this.domain.currentRecordIndex > 0 ? this.domain.currentRecordIndex-- : this.domain.currentRecordIndex;
                    this.navigate(['/app/traceableconfiguration/tclist']);
                } else {
                    if (data.snUpperLevelList && data.snUpperLevelList.length > 0) {
                        this.domain.partNumberList = [];
                        this.domain.partList.set([]);
                        this.domain.tcSelectedRow = data.snUpperLevelList[0];
                        this.domain.tcList.set(this.domain.tcList());
                        this.domain.tcList.update(arr => [...arr, this.domain.tcSelectedRow]);
                        this.domain.currentGridResults = this.domain.currentGridResults ? this.domain.currentGridResults : [];
                        this.domain.currentGridResults.push(this.domain.tcSelectedRow);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        this.domain.partNumberList.push( data.snUpperLevelList[0].ulPartNumber );
                        this.domain.partList.update(arr => [...arr, {
                            "partNo":   data.snUpperLevelList[0].ulPartNumber,
                            "ulsn":     data.snUpperLevelList[0].ulsn,
                            "ulRev":    data.snUpperLevelList[0].ulRev,
                           // "partDesc": data.snUpperLevelList[0].partDescription  //TODO
                        }]);
                        this.saveCustomElementsData();
                        setTimeout(() => {
                            this.navigateWithReload(this.domain.isShopFloorTc()
                                ? '/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail'
                                : '/app/traceableconfiguration/tcdetail');
                        }, 0);
                    }
                    hideModal('#tcCreateModal');
                }
            }
        });
    }

    fillDataInErrorMessage() {
        switch (this.errorMessageKeyValue) {
            case 'SINGLE_TC_BOM_FOUND':
                this.warningMessageYesNo3 = this.lang().SINGLE_TC_BOM_FIND_WANT_TO_YES_NO;
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace( "%1%", this.newTcRecord().traceBomPartRev );
                break;
            case "INVALID_RECIVER_PN_HEAT_CODE_COMBINATION":
            case "YES_NO_RECIVER_PN_HEAT_CODE_COMBINATION":
            case "INVALID_RECIVER_PN_TRACE_CODE_COMBINATION":
            case "YES_NO_RECIVER_PN_TRACE_CODE_COMBINATION":
            case "INVALID_RECIVER_PN_LOT_CODE_COMBINATION":
            case "YES_NO_RECIVER_PN_LOT_CODE_COMBINATION":
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace("%1%", this.newTcRecord().ulPartNumber);
                break;
            case "YES_NO_NO_TRACEABLE_BOM_FOR_PN":
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace("%1%", this.newTcRecord().ulPartNumber);
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace("%2%", this.newTcRecord().workOrder ? this.newTcRecord().workOrder : this.domain.snSetup.substWorkOrder );
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace("%3%", this.newTcRecord().traceBomPartRev ? this.newTcRecord().traceBomPartRev : this.domain.snSetup.substPartRev);
                break;
            default:
                break;
        }
    }

    softWarningClickYes3(isModifying?:boolean) {
        let flagValues: any = {};
        let recallMethod = false;
        switch (this.errorMessageKeyValue) {
            case "YES_NO_TC_PN":
                flagValues.isPnAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_RECIVER_PN_LOT_CODE_COMBINATION":
                flagValues.isLotCodePnCombAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_RECEIVER_LOT_CODE":
                flagValues.isLotCodeAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_RECIVER_PN_TRACE_CODE_COMBINATION":
                flagValues.isTraceCodePnCombAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_RECEIVER_TRACE_CODE":
                flagValues.isTraceCodeAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_RECIVER_PN_HEAT_CODE_COMBINATION":
                flagValues.isHeatCodePnCombAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_RECEIVER_HEAT_CODE":
                flagValues.isHeatCodeAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_RECIVER_PN_DATE_CODE_COMBINATION":
                flagValues.isDateCodePnCombAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_RECEIVER_DATE_CODE":
                flagValues.isDateCodeAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_INVALID_PN_SN_COMBINATION":
                flagValues.isPnSnCombAccepted = true;
                recallMethod = true;
                break;
            case "YES_NO_NO_TRACEABLE_BOM_FOR_PN":
                flagValues.skipBomUpperLevelValidation = true;
                recallMethod = true;
                break;
            case "YES_NO_LOSE_SESSION_CHANGES_FOR_TC":
                flagValues.skipBomUpperLevelValidation = true;
               //angular.element("#tcCreateModal").modal("hide");
               hideModal('#tcCreateModal');
                break;
            case 'SINGLE_TC_BOM_FOUND':
                flagValues.skipBomUpperLevelValidation = true;
                recallMethod = true;
                break;
            case "DELETE_TC_RECORD":
                this.deleteTcRecord();
                break;
            default:
                break;
        }
        if (isModifying) {
            this.modifyTcRecord.set({
                ...this.modifyTcRecord(),
                ...flagValues
            });
            if (recallMethod) {
                this.clickSave(this.modifyTcRecord());
            }
        } else {
            this.newTcRecord.set({
                ...this.newTcRecord(),
                ...flagValues
            });
            if (recallMethod) {
                this.createIndependentTc();
            }
        }
    }

    softWarningClickNo3() {
        switch (this.errorMessageKeyValue) {
            case "YES_NO_TC_PN":
                this.newTcRecord.update(n => ({...n, isPnAccepted: false}));

                hideModal('#warningMessageYesNoModal3');
                break;
            case "YES_NO_RECIVER_PN_LOT_CODE_COMBINATION":
                this.newTcRecord.update(n => ({...n, isLotCodePnCombAccepted: false}));

               hideModal('#warningMessageYesNoModal3');

                break;
            case "YES_NO_RECEIVER_LOT_CODE":
                this.newTcRecord.update(n => ({...n, isLotCodeAccepted: false}));

                const modal = this.warningMessageModal();
                if (modal) {
                    ($(modal.nativeElement) as any).modal('hide');
                }

                break;
            case "YES_NO_RECIVER_PN_TRACE_CODE_COMBINATION":
                this.newTcRecord.update(n => ({...n, isTraceCodePnCombAccepted: false}));

               hideModal('#warningMessageYesNoModal3');

                break;
            case "YES_NO_RECEIVER_TRACE_CODE":
                this.newTcRecord.update(n => ({...n, isTraceCodeAccepted: false}));

                hideModal('#warningMessageYesNoModal3');

                break;
            case "YES_NO_RECIVER_PN_HEAT_CODE_COMBINATION":
                this.newTcRecord.update(n => ({...n, isHeatCodePnCombAccepted: false}));

                hideModal('#warningMessageYesNoModal3');

                break;
            case "YES_NO_RECEIVER_HEAT_CODE":
                this.newTcRecord.update(n => ({...n, isHeatCodeAccepted: false}));

               hideModal('#warningMessageYesNoModal3');

                break;
            case "YES_NO_RECIVER_PN_DATE_CODE_COMBINATION":
                this.newTcRecord.update(n => ({...n, isDateCodePnCombAccepted: false}));

              hideModal('#warningMessageYesNoModal3');

                break;
            case "YES_NO_RECEIVER_DATE_CODE":
                this.newTcRecord.update(n => ({...n, isDateCodeAccepted: false}));

                hideModal('#warningMessageYesNoModal3');

                break;
            case "YES_NO_INVALID_PN_SN_COMBINATION":
                this.newTcRecord.update(n => ({...n, isPnSnCombAccepted: false}));

               hideModal('#warningMessageYesNoModal3');

                break;
            case "YES_NO_NO_TRACEABLE_BOM_FOR_PN":
                this.newTcRecord.update(n => ({...n, skipBomUpperLevelValidation: false}));
                this.errorMessageKeyValue = "YES_NO_LOSE_SESSION_CHANGES_FOR_TC";
                this.warningMessageYesNo3 = this.lang().YES_NO_LOSE_SESSION_CHANGES_FOR_TC;
                break;
            case 'SINGLE_TC_BOM_FOUND':
                this.newTcRecord.update(n => ({...n, skipBomUpperLevelValidation: false}));

                hideModal('#warningMessageYesNoModal3');

                break;
            case "DELETE_TC_RECORD":

                hideModal('#warningMessageYesNoModal3');
                break;
            default:
                break;
        }
    }

    openBomPartRevModal(gridData) {

        const modal = this.bomPartRevModal();
        if (modal) {
            ($(modal.nativeElement) as any).modal('show');
        }
        this.snBOMUpperList = gridData ? gridData : [];
    }

    getBomPartRevisionGrid ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectBOMPartRevContainer); //Load default config from Grid Component
        gridConfig.columns = this.tcDetailService.getBomPartRevListColumns( lang, this.domain.snSetup.substPartRev, this.domain.snSetup.substWorkOrder );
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
        gridConfig.onContentReady = ( e ) => {
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
                let BOMPartRevRowSelectedData = e.component.getSelectedRowsData()[0];
                if ( BOMPartRevRowSelectedData ) {
                    this.newTcRecord.update(n => ({
                        ...n,
                        traceBomPartRev: BOMPartRevRowSelectedData.ulPartRev,
                        selectedBomUlsn: BOMPartRevRowSelectedData.ulsn
                    }));
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let BOMPartRevRowSelectedData = e.data;
                if ( BOMPartRevRowSelectedData ) {
                    this.newTcRecord.update(n => ({
                        ...n,
                        traceBomPartRev: BOMPartRevRowSelectedData.ulPartRev,
                        selectedBomUlsn: BOMPartRevRowSelectedData.ulsn
                    }));
                }
            }
        };
        return gridConfig;
    }

    cancelBomPartRevModal() {
        this.newTcRecord.update(n => ({...n, traceBomPartRev: null, selectedBomUlsn: 0}));
    }

    okBomPartRevModal() {
        if (this.newTcRecord().traceBomPartRev) {

            hideModal('#bomPartRevModal');
            this.newTcRecord.update(n => ({...n, skipBomUpperLevelValidation: true}));
            this.createIndependentTc();
        } else {
            this.partSelectWarnMessage = this.lang().PLEASE_SELCET_A_PART_REVISION;
        }
    }

    getItemMasterRecordData(forModifyKeyData = false, recordCreate = false) {
        if (!forModifyKeyData && this.newTcRecord().ulPartNumber) {
            let params = {
                "partNumber":                  this.newTcRecord().ulPartNumber,
                "businessUnit":                this.newTcRecord().businessUnit,
                "fetchFlowableCustomElements": true
            };
            this.tcDetailService.getItemMaster(params, true).subscribe(data => {
                if (!data.message && data.itemMaster) {
                    this.itemMasterRec.set(data.itemMaster);
                    if (this.snSetupObj.revFromBomRecv == 'N') {
                        this.newTcRecord.update(n => ({...n, traceBomPartRev: this.itemMasterRec().partRevision}));
                    }
                    // Flow over custom element data from item master
                    if (data.flowableCustomElements && data.flowableCustomElements.length > 0) {
                        this.flowItemMasterCustomDataToTcRec(data.flowableCustomElements);
                    }
                    if (recordCreate) {
                        this.createIndependentTc(true);
                    }
                }
            });
        } else if (forModifyKeyData && this.modifyTcRecord().ulPartNumber) {
            let params = {
                "partNumber":                  this.modifyTcRecord().ulPartNumber,
                "businessUnit":                this.modifyTcRecord().businessUnit,
                "fetchFlowableCustomElements": true
            };
            this.tcDetailService.getItemMaster(params, true).subscribe(data => {
                if (!data.message && data.itemMaster) {
                    this.itemMasterRec.set(data.itemMaster);
                    // Flow over custom element data from item master
                    if (data.flowableCustomElements && data.flowableCustomElements.length > 0) {
                        this.flowItemMasterCustomDataToTcRec(data.flowableCustomElements);
                    }
                }
            });
        }
    }

    flowItemMasterCustomDataToTcRec(flowableCustomElementsData: any[]): void {
        let customElementIdArray: number[] = [];
        if (!this.lookUpUIElementById) {
            // If lookUpUIElementById is not initialized, no custom elements are available for flow-over
            return;
        }

        for (let key of this.lookUpUIElementById.keys()) {
            if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                customElementIdArray.push(this.lookUpUIElementById.get(key).elementId);
            }
        }

        // Filter flowable elements to only include those that are in the current UI and have flow-over enabled
        let filteredElements = flowableCustomElementsData.filter(customElement => {
            return customElement.flowOver == 'T' && customElementIdArray.includes(customElement.elementId);
        });

        if (filteredElements && filteredElements.length > 0) {
            this.assignCustomDataToElement(filteredElements);
        }
    }

    flowItemMasterCustomDataToLowerLevelRow(flowableCustomElementsData: any[], rowData: any): void {
        if (!this.lookUpUIElementById) {
            // If lookUpUIElementById is not initialized, no custom elements are available for flow-over
            return;
        }

        let customElementIdArray: number[] = [];
        for (let key of this.lookUpUIElementById.keys()) {
            if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                customElementIdArray.push(this.lookUpUIElementById.get(key).elementId);
            }
        }

        // Filter flowable elements to only include those that are in the current UI and have flow-over enabled
        let filteredElements = flowableCustomElementsData.filter(customElement => {
            return customElementIdArray.includes(customElement.elementId);
        });

        if (filteredElements && filteredElements.length > 0) {
            // Flow custom element data to the specific grid row
            for (let element of filteredElements) {
                let elementId = element.elementId.toString();
                let uiElement = this.lookUpUIElementById.get(element.elementId);

                if (uiElement) {
                    switch (uiElement.elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            rowData[elementId] = element.textValue;
                            break;
                        case 'checkbox':
                            rowData[elementId] = element.textValue === 'T' ? true : false;
                            break;
                        case 'number':
                            rowData[elementId] = element.numberValue;
                            break;
                        case 'date':
                        case 'datetime':
                            rowData[elementId] = element.dateValue;
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            rowData[elementId] = element.textValue || '';
                            break;
                        default:
                            rowData[elementId] = element.textValue;
                            break;
                    }
                }
            }
        }
    }

    // Delete record
    promptForDeleteRecord() {
        if (!objectIsEmpty(this.domain.tcSelectedRow) && this.domain.tcSelectedRow.ulsn) {
            this.errorMessageKeyValue = "DELETE_TC_RECORD";
            this.warningMessageYesNo3 = this.lang().DELETE_RECORD_CONFIRM;

            this.tipSharedService.messageDialogBoxService.show(this.warningMessageYesNo3, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.softWarningClickYes3(true);
                }else if(this.enums.MESSAGE_DIALOG_BOX.NO){
                    this.softWarningClickNo3();
                }
            });
        }
    }

    deleteTcRecord() {
        if (!objectIsEmpty(this.domain.tcSelectedRow) && this.domain.tcSelectedRow.ulsn) {
            let params = {
                "ulsn":         this.domain.tcSelectedRow.ulsn,
                "businessUnit": this.domain.tcSelectedRow.businessUnit
            };
            this.tcDetailService.deleteTcRecord(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage2 = data.message;

                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.partNumberList = [];
                    this.domain.partList.set([]);

                    this.domain.tcList.update(arr => { const newArr = [...arr]; newArr.splice(this.domain.currentRecordIndex, 1); return newArr; });
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    this.domain.currentRecordIndex > 0 ? this.domain.currentRecordIndex-- : this.domain.currentRecordIndex;
                    this.domain.allSelectedListRows = [];

                    this.navigate(['/app/traceableconfiguration/tclist']);
                }
            });
        }
    }

    clickAddLower() {
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        dataGrid.saveEditData().then(() => {
            const newRecord = this.setNewRowValues();
            this.domain.tcLowerLevelList.update(arr => [...arr, lodash.cloneDeep(newRecord)]);
            this.domain.lowerGridResults.push(lodash.cloneDeep(newRecord));
            this.domain.currentLowerIndex = this.domain.lowerGridResults.length - 1;
            this.domain.currentLowerRecord = this.domain.lowerGridResults[this.domain.currentLowerIndex];
            this.changeSelectedRow();
            this.isTcLowerUpdated = true;
            this.domain.isNewRow = true;
            this.lockIfUnlocked();
        });
    }

    clickDeleteLower() {
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        let indices = dataGrid.getSelectedRowKeys().map(function(key) {
            return dataGrid.getRowIndexByKey(key);
        });

        dataGrid.saveEditData().then(() => {
            if (rows.length > 1 && this.massDataEntry()) {
                this.messageDialogBoxService.show(this.getVariMessage('DELETE_LL_RECORDS_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        for (var i = 0; i < rows.length; i++) {
                            for (var j = 0; j < this.domain.tcLowerLevelList().length; j++) {
                                if (rows[i].llsn == this.domain.tcLowerLevelList()[j].llsn) {
                                    rows[i].isDeleted = true;
                                    this.deletedLowerLevelList.push(rows[i]);
                                    this.domain.tcLowerLevelList.update(arr => { const newArr = [...arr]; newArr.splice(j, 1); return newArr; });
                                    break;
                                }
                            }
                        }
                        this.enableTcLowerApply = true;
                    }
                });
            } else if (! this.massDataEntry()) {
                dataGrid.deleteRow(indices[0]);
            }
        });

    }

    setNewRowValues() {
        let data = this.tcDetailService.getTcNewDataRowObjDefaults(this.domain.tcSelectedRow.ulsn, this.domain.tcSelectedRow.businessUnit, this.domain.tcSelectedRow.ulQuantity, this.userData.loginId);
        data.id = this.nextId++;
        data.allowRevDifference = (this.snSetupObj && this.snSetupObj.defaultAllowRevDiffValue == 'T') ? 'T' : 'F';
        if (this.domain.lowerLevelCustomElementIds) {
            this.domain.lowerLevelCustomElementIds.forEach(elemId => {
                data[elemId] = null;
            });
        }
        return data;
    }

    readFromBarcode(barCodeString) {
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if ( !keys || keys.length == 0 ) {
            return;
        }
        let index = dataGrid.getRowIndexByKey(keys[0]);

        if (barCodeString.startsWith("PN:")) {
            var codeEntries = barCodeString.split(';');
            //var isCarriageReturn = barCodeString.slice(-1) === '\n';
            var i = 0;
            var decodedData = {};
            for (i = 0; i < codeEntries.length; i++) {
                var codeEntry = codeEntries[i].trim().split(':');
                decodedData[codeEntry[0]] = codeEntry[1];
            }
            this.handleLotCodeChange(this.domain.tcLowerLevelList()[index], decodedData['RR']);
            this.handleLlSerialNumberChange(this.domain.tcLowerLevelList()[index], decodedData['SN']);
            this.domain.tcLowerLevelList.update(arr => {
                const newArr = [...arr];
                newArr[index] = {
                    ...newArr[index],
                    lotCode: decodedData['RR'],
                    llSerialNumber: decodedData['SN'],
                    inventoryItemNumber: decodedData['INV'],
                    shelfLifeExpiration: decodedData['EXPIR']
                };
                return newArr;
            });
        }
    }

    setEditorConfigForUpperComm() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateUpperLevelCommentsText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.isUpperCommentReadOnly();

        return editorConfig;

    }

    isUpperAttachReadOnly() {
        return !this.domain.tcSelectedRow || this.configurationComplete() || (this.domain.externalDomain == null && this.domain.accessType() != 'E') || this.isScreenViewOnly();
    }

    isUpperCommentReadOnly(): boolean {
        return this.isUpperAttachReadOnly() || this.lockUlConfigCmnt(this.configurationComplete()) || (!this.snUpperLevel() || this.snUpperLevel().rstatus == 'D');

    }

    setEditorConfigForLowerComm() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateLowerLevelCommentsText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.isLowerCommentReadOnly();
        editorConfig.bindingOptions = {
            "value":    'vm.lowerLevelComments',
            // "readOnly": 'vm.isLowerCommentReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;

    }

    isLowerAttachReadOnly() {
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        return !dataGrid || dataGrid.getSelectedRowKeys().length == 0 || this.configurationComplete() || (this.domain.externalDomain == null && this.domain.accessType() != 'E');
    }

    isLowerCommentReadOnly() {
        return this.isLowerAttachReadOnly() || !this.allowChangeNontraceFields();
    }

    setEditorConfigForUpperComm1() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = true;
        const upperComments = this.upperLevelCommentsContainer1();
        if (upperComments) {
            setHtmlConfigToComponent(upperComments, editorConfig);
        }
    }

    setEditorConfigForLowerComm1() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = true;
        const lowerComments = this.lowerLevelCommentsContainer1();
        if (lowerComments) {
            setHtmlConfigToComponent(lowerComments, editorConfig);
        }
    }

    setEditorConfigForModifyUpperCom() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.isModelKeyDataFieldDisable() || (this.domain.snPwadmin && this.domain.snPwadmin.allowModifyKeyDataConfig != "T");
        // editorConfig.bindingOptions = {
        //     "value":    'vm.modifyTcRecord.upperLevelComments',
        //     // "readOnly": 'vm.isScreenViewOnly  || vm.domain.snPwadmin.allowModifyKeyDataConfig != "T"',
        //     "disabled": 'false'
        // };
        //return editorConfig;
        const modifyComments = this.modifytcUpperLevelcomments();
        if (modifyComments) {
            setHtmlConfigToComponent(modifyComments, editorConfig);
        }
    }
    setEditorConfigForNewUpperCom() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = false;
        // editorConfig.bindingOptions = {
        //     "value":    'vm.newTcRecord.upperLevelComments',
        //     "readOnly": 'false',
        //     "disabled": 'false'
        // };
        //return editorConfig;
        const newComments = this.newUpperLevelCommentsContainer();
        if (newComments) {
            setHtmlConfigToComponent(newComments, editorConfig);
        }
    }

    dataModified() {
        this.isTcDetailFromChange.set(true);
        this.isCustomElementUpdated = true;
        this.performSnUpperLevelRevValidation();
        this.lockIfUnlocked();
    }

    lockIfUnlocked() {
        if (this.snUpperLevel() && this.snUpperLevel().ulsn && this.domain.lockedSn != this.snUpperLevel().ulsn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            this.lockRecord(this.snUpperLevel().ulsn).then(() => {
                this.recordLockIsProcessing = false;
            });
        }
    }

    subscribeRecordLockUpdate(record) {
        //GT process is implemented differently than other module.
        if (this.notificationService) {
            if (record && record.ulsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("SN" + record.ulsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("SN" + record.ulsn + this.userData.businessUnit, this);
        }
    }

    unlockRecord ( ulsn, cleanup?:any, hideLoadPanel?:any ) {
        if (ulsn != 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       ulsn,
                "moduleCode":   "SN"
            };
            this.tipSharedService.angularDataService.unLockRecord( params, cleanup ).subscribe();
            this.updateLockStatus(0, false);
        }
    }

    lockRecord ( lockSn ) {
        if (lockSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "SN"
            };
            return firstValueFrom(this.tcDetailService.lockRecord(params)).then( result => {
                if (result && result && result.lockStatus) {
                    if (result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.lockStatus);
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("SN", lockSn);
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                            });
                        } else {
                            this.updateLockStatus(lockSn, false);
                        }
                    } else {
                        this.updateLockStatus(0, true);
                    }
                }
            });
        }
    }

    expandIPInspectGrid() {
        this.tcLowerLevelGrid().getGridInstance().option('height', 750);
    }

    shrinkIPInspectGrid() {
        this.tcLowerLevelGrid().getGridInstance().option('height', 500);
    }

    checkRecordLockStatus(lockSn) {
        this.domain.lockedByOther.set(false);
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "SN"
        };
        return firstValueFrom(this.tcDetailService.recordLockStatus(params)).then( result => {
            if (result && result) {
                if ( result.isLocked && result.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result);
                    this.updateLockStatus(0, true);
                } else if ( result.isLocked && result.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result);
                    if (result.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("SN", lockSn).then(() => {
                                    return result;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return result;
                        });
                    } else {
                        this.updateLockStatus(lockSn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                }
                return result;
            }

            return null;
        });
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly();
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther.set(true);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "SN", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly();
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.clearRecordChanged()
            });
        }
    }

    clearRecordChanged() {
        this.isTcLowerUpdated = false;
        this.enableTcLowerApply = false;
        this.isTcDetailFromChange.set(false);
    }

    setScreenViewOnly() {
        this.isScreenViewOnly.set(true);
        this.gridCanEdit.set(false);
        this.userCanEditLower.set(false);
        this.upperLevelAttachSettings.isViewOnly = true;
        this.lowerLevelAttachSettings.isViewOnly = true;
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        if ( dataGrid ) {
            dataGrid.option("editing.allowUpdating", false);
        }
        let combinedArrayOfAllSection = [ this.upperLevelView ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
    }

    unsetScreenViewOnly() {
        this.isScreenViewOnly.set(false);
        this.gridCanEdit.set(true);
        this.userCanEditLower.set(true);
        this.upperLevelAttachSettings.isViewOnly = false;
        this.lowerLevelAttachSettings.isViewOnly = false;
        let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
        if ( dataGrid ) {
            dataGrid.option("editing.allowUpdating", true);
        }
    }

    canClickDone() {
        return this.stateParams.stateToReturn &&
               (this.stateParams.stateToReturn.includes("ipinspectresult") ||
                this.stateParams.stateToReturn.includes("traceableresult") ||
                this.stateParams.stateToReturn.includes("testinspect") ||
                this.domain.navigatingFromTcCompletionApprovalModal);
    }

    onDoneClick() {
        const targetState = this.stateParams.stateToReturn || this.domain.stateToReturn;

        if (targetState) {
            this.navigate([targetState]);
            this.domain.navigatingFromTcCompletionApprovalModal = false;
            this.domain.snUpperLevelFromModal = this.snUpperLevel();
            this.domain.stateToReturn = null;
        }
    }

    openUidForm (upperLevel) {
        this.upperLevelUidForm = upperLevel;
        let rows;
        if (upperLevel) {
            rows = [ this.snUpperLevel().ulSerialNumber ];
        } else {
            let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
            rows = dataGrid.getSelectedRowsData().map(row => row.llSerialNumber);
        }
        for (let row of rows) {
            if (!row) {
                return;
            }
        }
        if (upperLevel) {
            let row = lodash.cloneDeep(this.snUpperLevel());
            row.serialNumber = row.ulSerialNumber;
            row.partNumber = row.ulPartNumber;
            row.dateUidConfirmed = row.dateConfirmed;
            row.whoUidConfirmed = row.whoConfirmed;
            this.findFormLoaded.uid = true;
            setTimeout(() => {
                //openUidForm(this, [ row ], true, null, null, null, this.isScreenViewOnly);
                this.getWorkOrderDetails(row.workOrder, this.userData.businessUnit).then(wo => {
                    this.uidForm.loadComponent().then(element=>{
                        element.openUidForm(this, [ row ], true, null, null, null, this.isScreenViewOnly(), wo?.customerId);
                    })
                })
            }, 0);
        } else {
            let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
            let rows : any[] = dataGrid.getSelectedRowsData();
            if (rows && rows.length > 0) {
                rows = rows.map(row => lodash.cloneDeep(row));
                for (let row of rows) {
                    row.partNumber = row.llPartNumber;
                    row.serialNumber = row.llSerialNumber;
                    row.dateUidConfirmed = row.dateConfirmed;
                    row.whoUidConfirmed = row.whoConfirmed;
                }
                this.findFormLoaded.uid = true;
                setTimeout(() => {
                   //openUidForm(this, rows, true, null, null, null, this.isScreenViewOnly);
                   this.uidForm.loadComponent().then(element=>{
                    element.openUidForm(this, rows, true, null, null, null, this.isScreenViewOnly());
                   })
                }, 0);
            }
        }
    }

    getWorkOrderDetails(workOrder: string, businessUnit: string): Promise<WorkOrderQueryResult> {
        let params: WorkOrderQueryRequestDTO = {
            "businessUnit": businessUnit,
            "workOrder": workOrder
        };

        return firstValueFrom(this.tcDetailService.getWorkOrderDetails(params)).then(data => {
            if(data.message || !data.workOrderQueryResult || data.workOrderQueryResult.length == 0) {
                return null;
            } else {
                return data.workOrderQueryResult[0];
            }
        });
    }

    uidFormGridClickOK () {
    }

    saveUidRow (row) {
        this.updateUidRows([ row ]);
    }

    updateUidRows (rows) {
        let serialMap = new Map();
        if (this.upperLevelUidForm) {
            serialMap.set(this.snUpperLevel().ulSerialNumber, this.snUpperLevel());
        } else {
            for (let row of this.domain.tcLowerLevelList()) {
                serialMap.set(row.llSerialNumber, row);
            }
        }
        let unconfirmed = false;
        for (let row of rows) {
            let rowPart = {
                "storedUid":       row.storedUid,
                "rawUid":          row.rawUid,
                "concatenatedUid": row.concatenatedUid,
                "uidConfirmed":    row.uidConfirmed,
                "whoConfirmed":    row.whoUidConfirmed,
                "dateConfirmed":   dateToFrmtDate(row.dateUidConfirmed)
            };
            let foundRow = serialMap.get(row.serialNumber);
            if (foundRow) {
                lodash.merge(foundRow, rowPart);
                if (foundRow.qaConfirmed === 'T') {
                    foundRow.qaConfirmed = 'F';
                    unconfirmed = true;
                }
            }
        }
        if (this.upperLevelUidForm) {
            this.clickSave(this.snUpperLevel());
        } else {
            if (unconfirmed) {
                this.messageDialogBoxService.show(this.getVariMessage('CHANGES_HAVE_BEEN_MADE_TO_THIS_LOWER_LEVEL_WILL_UNCONFIRM'), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                    this.updateRows();
                });
            } else {
                this.updateRows();
            }
        }
    }

    getWorkOrderForPNSN(llPartNumber: string, llSerialNumber: string, rowData: TcLowerLevel): void {
        if (!isNullOrEmpty(llPartNumber) && !isNullOrEmpty(llSerialNumber)) {
            let params: SfeFindWorkOrderListRequestDTO = {
                "partNumber": llPartNumber,
                "serialnum":  llSerialNumber
            };
            this.tcDetailService.getWorkOrderForPNSN(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let woList = data.list;
                    if (woList?.length > 0) {
                        rowData.workOrder = woList[0].workOrder;
                    } else {
                        rowData.workOrder = '';
                    }
                }
            });
        }
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther.set(lockByOther);
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.tcDetailService.updateRecordLockWithNewSession(params)).then(data => {
            if (data && data) {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    openInventoryItemNumberFindForm(forModifyKeyData = false) {
        this.forModifyKeyData = forModifyKeyData;
        this.findFormLoaded.invNumber = true;
        setTimeout(() => {
            this.inventoryItemNumberFindForm.loadComponent().then(element => element.showFindForm());
        }, 100);
    }

    selectInventoryItemNumberFind(data) {
        if (this.forModifyKeyData) {
            this.modifyTcRecord.update(m => ({...m, inventoryItemNumber: data[0].inventoryItemNumber}));
        } else {
            this.newTcRecord.update(n => ({...n, inventoryItemNumber: data[0].inventoryItemNumber}));
        }
    }

    openAssetNumberFindForm() {
        let gtData = {
            "gtype":     this.imSetup.gtype,
            "stockRoom": this.imSetup.stockRoom,
            "readOnly":  false
        };
        this.findFormLoaded.assetNumber = true;
        setTimeout(() => {
            this.assetNumberFindForm.loadComponent().then(element=>{
                element.showFindForm(false,gtData);
            })

        }, 0);
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0].toolNum && selectedRows[0].toolNum !== this.shelfLifeUpdateModalData().toolNum) {
            this.shelfLifeUpdateModalData().toolNum = selectedRows[0].toolNum;
            this.filterStockRoomLocationDropDownList(selectedRows[0]);
        }

    }

    deviceApprovalStatusChange() {
        if (this.modifyTcRecord() && this.modifyTcRecord().isConfigComplete && this.modifyTcRecord().isConfigComplete === 'F'
            && this.modifyTcRecord().deviceApproved && this.modifyTcRecord().deviceApproved === 'T'
            && this.snUpperLevel().isConfigComplete && this.snUpperLevel().isConfigComplete === 'T'
            && this.snUpperLevel().deviceApproved && this.snUpperLevel().deviceApproved === 'T') {
            this.messageDialogBoxService.show(this.getVariMessage('UNCHECKING_CONFIGURATION_COMPLETE_FLAG_WARNING'), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.modifyTcRecord.update(m => ({...m, deviceApproved: 'F'}));
                    } else {
                        this.modifyTcRecord.update(m => ({...m, isConfigComplete: 'T'}));
                    }
                });
        }
    }

    initTcCreateUpdateFlags(record) {
        record.isPnAccepted = false;
        record.isLotCodePnCombAccepted = false;
        record.isLotCodeAccepted = false;
        record.isTraceCodePnCombAccepted = false;
        record.isTraceCodeAccepted = false;
        record.isHeatCodePnCombAccepted = false;
        record.isHeatCodeAccepted = false;
        record.isDateCodePnCombAccepted = false;
        record.isDateCodeAccepted = false;
        record.isPnSnCombAccepted = false;
    }

    performSnUpperLevelRevValidation() {
        if (!this.latestSnUpperLevel || this.latestSnUpperLevel.ulsn != this.snUpperLevel().ulsn) {
            this.validateSnUpperLevelRevision().then(passed => {
                if (!passed) {
                    this.messageDialogBoxService.show(this.getVariMessage("CONFIG_HAS_BEEN_UPDATED_WARN"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    validateSnUpperLevelRevision() {
        let params = {
            "ulsn":         this.snUpperLevel().ulsn,
            "businessUnit": this.snUpperLevel().businessUnit
        };
        if (!this.latestSnUpperLevel || this.latestSnUpperLevel.ulsn != this.snUpperLevel().ulsn) {
            return firstValueFrom(this.tcDetailService.getTraceableConfig(params)).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.latestSnUpperLevel = data.snUpperLevel;
                    return this.snUpperLevel().ulRev == this.latestSnUpperLevel.ulRev;
                }
            });
        } else {
            //return Promise.resolve(this.snUpperLevel().ulRev == this.latestSnUpperLevel.ulRev);
            return new Promise((resolve)=>{
                resolve(this.snUpperLevel().ulRev == this.latestSnUpperLevel.ulRev);
            })
        }
    }

    //////  UI LAYOUT CODE STARTS FROM HERE

    initializeUILayout() {
        this.defaultFieldsForUILayout();
        this.loadLayout().then(() => {
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.upperLevelView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.lowerLevelView);
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.lastSyncedViewOnlyState = null;
            this.refreshDataSource.update(v => v + 1);
            // this.enableDisableField();
            if (this.isFromUIConfig) {
                this.uiConfigSetup();
                this.refreshDataSource.update(v => v + 1);
            } else {
                this.loadCustomElementsData();
            }
            this.domain.upperLevelCustomElementIds = this.getElementIdsFromView(this.upperLevelView);
            this.domain.lowerLevelCustomElementIds = this.getElementIdsFromView(this.lowerLevelView);
            if (this.isTcDetailViewOnly()) {
                this.setUiConfigScreenViewOnly();
            }
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
            if(this.domain.allAttachmentBarComponents == null){
                this.domain.allAttachmentBarComponents = [];
            }

            this.enableDisableFields();
        });
    }

    loadLayout() {
        if (this.isFromUIConfig || this.snSetupObj) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     "SN",
                    "typeRev":      this.isFromUIConfig ? this.snParamsDomain.selectedListRow.snsetupSn : this.snSetupObj.snsetupSn,
                    "businessUnit": this.userData.businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj = JSON.parse(result.layoutObject);
                        this.domain.uiLayout = result;
                        if (uiLayoutObj) {
                            this.processUILayoutString(uiLayoutObj);
                        }
                    }
                });
            });
        }
        return Promise.resolve();
    }

    /** Load custom element in screen **/
    loadCustomElements() {
        let params = {
            "moduleFk":     1,
            "moduleRev":    this.getModuleSn(),
            "moduleSn":     this.getModuleSn(),
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "SN",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.tcDetailService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i], false);
                            this.adminDrawerView.push(data.elements[i]);
                            // Ensure lookUpUIElementById is initialized before using it
                            if (!this.lookUpUIElementById) {
                                this.lookUpUIElementById = new Map();
                            }
                            this.lookUpUIElementById.set(data.elements[i].id, data.elements[i]);
                        }
                    }
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    isSegmentLabelEditAllowed(): boolean {
        return this.isFromUIConfig;
    }

    resetSegmentLabelEditEnabled(): void {
        this.lookUpUIElementById.forEach((element) => {
            element.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        });
    }

    /** Call this function for each custom element **/
    prepareElementToDisplay(customElement: CustomElementDTO, isReadOnly) {
        const elementToView: TipQaUiElement = customElement as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated = true;
                this.updateSnParams();
            };
        }
        elementToView.width = "col-xs-8 col-sm-4 col-md-4";
        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateSnParams();
            };
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8";
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            // Doing this so that validation is done based on Tolerance
            lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
            lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
            lData.numMaxValue = null;
            lData.numMinValue = null;
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEvent = this.dataModified.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isReadOnly);
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.upperLevelView, uiLayoutObj.lowerLevelView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView, this.upperLevelView, this.lowerLevelView ]);
        let viewList = [ 'adminDrawerView', 'upperLevelView', 'lowerLevelView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsUpperLevelView = this.getSortableOptionsProperties('upperLevelView');
        this.sortableOptionsLowerLevelView = this.getSortableOptionsProperties('lowerLevelView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    activateTypeCodeSetup() {

         uiLayoutUtils.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent() {

        uiLayoutUtils.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateSnParams.bind(this));
    }

    loadCustomElementsData() {
        let upperLevelElementIdList = [];
        let lowerLevelElementIdList = [];
        if (this.lookUpUIElementById) {
            this.lookUpUIElementById.forEach((value, key) => {
                if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                    let upperLevelElement = this.upperLevelView.find(item => item.elementId && item.elementId == key);
                    let lowerLevelElement = this.lowerLevelView.find(item => item.elementId && item.elementId == key);
                    if (upperLevelElement) {
                        upperLevelElementIdList.push(this.lookUpUIElementById.get(key).elementId);
                    }
                    if (lowerLevelElement) {
                        lowerLevelElementIdList.push(this.lookUpUIElementById.get(key).elementId);
                    }
                }
            });
        }
        if (this.snUpperLevel() && this.snUpperLevel().ulsn) {
            let params = {
                "upperLevelElementIdList": upperLevelElementIdList,
                "lowerLevelElementIdList": lowerLevelElementIdList,
                "ulsn":                    this.snUpperLevel().ulsn,
                "ulRev":                   this.snUpperLevel().ulRev,
                "screenName":              this.name,
                "businessUnit":            this.snUpperLevel().businessUnit,
                "rStatus":                 this.domain.tcSelectedRow.rstatus
            };
            return firstValueFrom(this.tcDetailService.getSavedCustomElementDataForTraceableConfig(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                    this.domain.tcLowerLevelList.set(data.lowerLevelList ? data.lowerLevelList : []);
                    this.addCustomElementDataToLowerLevelRecords();
                    this.updateLowerLevelAfterFetchingData();
                    this.addCustomElementColumnsToLowerLevelGrid();
                    this.refreshDataSource.update(v => v + 1);
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    /** Assign database data to element to display on screen **/
    assignCustomDataToElement(dataFromDb) {
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                this.lookUpUIElementById.forEach((value, key) => {
                    if (dataFromDb[i].elementId == this.lookUpUIElementById.get(key).elementId) {
                        switch (this.lookUpUIElementById.get(key).elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then( data => {
                                        this.customElementData[dataFromDb[i].elementId] = data.text;
                                        this.lookUpUIElementById.get(key).prevMtsn = dataFromDb[i].textMtsn;
                                        this.lookUpUIElementById.get(key).memoTextOriginal = lodash.cloneDeep(this.customElementData[dataFromDb[i].elementId]);
                                        this.refreshDataSource.update(v => v + 1);
                                    });
                                } else {
                                    this.customElementData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[dataFromDb[i].elementId] = frmtDateToDate( dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    }
                });
            }
        }
    }

    getMemoTextByMtsn( mtsn ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'SN',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.tcDetailService.getMemoText(params)).then( data => {
            if (data) {
                return data;
            }
        });
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    isViewOnlyUIConfig() {
        return lodash.get(this, 'userData.menuAccessMap.SNfrmSnSetup482.accessType', null) != 'E';
    }

    getSortableOptionsProperties(viewName) {
        return {
            "connectWith": '#SNParamsTcDetailParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this[viewName].map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                } else {
                    this.movedFromView = viewName;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateSnParams();
                }
                this.updating = false;
            }
        };
    }

    disableSortableOptions() {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsUpperLevelView = {
            "disabled": true
        };
        this.sortableOptionsLowerLevelView = {
            "disabled": true
        };
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.upperLevelView, this.lowerLevelView ];
    }

    mergeUiLayout(viewName, uiLayoutObj, allSavedElements, allDefaultElements) {
        if (uiLayoutObj[viewName]) {
            this[viewName] = uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    defaultFieldsForUILayout() {
        this.adminDrawerView = [];
        this.lowerLevelView = [];
        this.upperLevelView = [];
        let upperLevelFieldMap = this.getUpperLevelFieldMap();
        for (let [ key, value ] of upperLevelFieldMap) {
            this.upperLevelView.push({
                "id":             value,
                "elementType":    "input",
                "displayLabelID": key,
                "isVisible":      true,
                "isReadOnly":     true,
                "ngChangeEvent":  this.dataModified.bind(this),
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.snUpperLevel(),
                "width":          'col-xs-8 col-sm-4 col-md-4',
                "bindValue":      value,
                "helpdoc_key":    key
            });
        }
        this.upperLevelView.push({
            "id":                  "upperLevelComments",
            "elementType":         "attachmentbarWithTextarea",
            "displayLabelID":      "UPPER_LEVEL_COMMENTS",
            "isVisible":           true,
            "isReadOnly":          this.isUpperCommentReadOnly(),
            "attachmentSettings":  this.upperLevelAttachSettings,
            "attachmentSaveEvent": this.saveUpperLevelAttachments.bind(this),
            "dataSource":          this.domain,
            "bindValue":           "upperLevelComments",
            "ngChangeEvent":       this.updateUpperLevelCommentsText.bind(this),
            "width":               'col-xs-12 col-sm-6 col-md-6',
            "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
            "helpdoc_key":         "COMMENTS_GLOBAL"
        },
        {
            "id":                  "lowerLevelComments",
            "elementType":         "attachmentbarWithTextarea",
            "displayLabelID":      "LOWER_LEVEL_COMMENTS",
            "isVisible":           true,
            "isReadOnly":          this.isLowerCommentReadOnly(),
            "attachmentSettings":  this.lowerLevelAttachSettings,
            "attachmentSaveEvent": this.saveLowerLevelAttachments.bind(this),
            "dataSource":          this.domain,
            "bindValue":           "lowerLevelComments",
            "ngChangeEvent":       this.updateLowerLevelCommentsText.bind(this),
            "width":               'col-xs-12 col-sm-6 col-md-6',
            "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
            "helpdoc_key":         "COMMENTS_GLOBAL"
        });

        if (this.isFromUIConfig && this.snParamsDomain) {
            const traceValidateMap = this.getTraceFieldValidateMap();
            const snSetupRecord: any = this.snParamsDomain.selectedListRow;
            [ ...this.upperLevelView, ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.snParamsDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                        if (element.isLockIconVisible === undefined) element.isLockIconVisible = false;
                        if (element.isRequiredIconVisible === undefined) element.isRequiredIconVisible = true;
                        if (element.isLookupIconVisible === undefined) element.isLookupIconVisible = true;
                        if (element.isNullIconVisible === undefined) element.isNullIconVisible = true;
                        if (element.isValidationIconVisible === undefined) element.isValidationIconVisible = true;
                        // Restore saved validation from the snSetup record (the layout strips validationType); always set it so navigating to a revision without validation clears stale asterisks.
                        const validateField = traceValidateMap[element.id];
                        if (validateField && snSetupRecord) {
                            element.validationType = snSetupRecord[validateField] || 'O';
                            element.isRequired = snSetupRecord[validateField] === 'V';
                        }
                    }
                });
        }
    }

    getUpperLevelFieldMap() {
        let map = new Map();
        map.set("UPPER_LEVEL_SERIAL_NUMBER", "ulSerialNumber");
        map.set("CUSTOMER_SERIAL_NUMBER", "customerSerialNumber");
        map.set("PART_REVISION", "ulPartRev");
        map.set("LOT_CODE", "ulLotCode");
        map.set("HEAT_CODE", "ulHeatCode");
        map.set("DATE_CODE", "ulDateCode");
        map.set("WORK_ORDER", "workOrder");
        map.set("RECEIVER_NUMBER", "ulReceiverNumber");
        map.set("TRACE_CODE", "ulTraceCode");
        map.set("OPERATION", "ulOperation");
        map.set("DRAWING_NUMBER", "drawingNumber");
        map.set("CONFIGURATION_REVISION", "ulRev");
        map.set("SYSTEM_VERSION", "systemVersion");
        map.set("DRAWING_REVISION", "drawingRev");
        map.set("BOM_REVISION", "ulBomRev");
        map.set("SYSTEM_REVISION", "systemRevision");
        map.set("INVENTORY_ITEM_NUMBER", "inventoryItemNumber");
        return map;
    }

    /** Maps upper-level trace field ids to their snSetup validation columns; only fields that have a column persist. */
    getTraceFieldValidateMap(): { [id: string]: string } {
        return {
            "ulSerialNumber":       "cnfgUSnValidate",
            "customerSerialNumber": "custSnValidate",
            "ulLotCode":            "lotCodeValidate",
            "ulHeatCode":           "heatCodeValidate",
            "ulDateCode":           "dateCodeValidate",
            "workOrder":            "woValidate",
            "ulReceiverNumber":     "receiverValidate",
            "ulTraceCode":          "traceCodeValidate",
            "ulOperation":          "operationValidate"
        };
    }

    addDataSegment() {
        let findFormParams = {
            "appliesTo": "SN"};

        this.dataSegmentFindForm.loadComponent()
        .then(element => {
            element.showFindForm(findFormParams);
        });
    }

    /** Called when user click on Ok button in data segment find form **/
    dataSegmentFindFormGridClickOK(selectedRow: DataSegmentFindFormEvent) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.showWarningMessage("DUPLICATE_DATA_SEGMENT_IN_TAB");
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                }
            }
        }
    }

    getAttachmentSettings(isReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isReadOnly,
            "moduleType":          "SN",
            "canInsertAttachment": isReadOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    updateCustomElementsValidations() {
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                const element = this.lookUpUIElementById.get(key);
                if (element.isCustomElement) {
                    if (element.isRequired != element.forceRequired) {
                        element.isRequired = element.forceRequired;
                        this.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    updateSnParams() {
        this.removeInvalidElementFromLowerLevelView();
        if (this.isWebAdminAndFromUiConfig()) {
            this.updateCustomElementsValidations();
            // Persist the toggled field validation to the snSetup record (the layout strips validationType).
            const snSetupRecord: any = this.snParamsDomain.selectedListRow;
            if (snSetupRecord) {
                const traceValidateMap = this.getTraceFieldValidateMap();
                Object.keys(traceValidateMap).forEach(fieldId => {
                    const el = this.lookUpUIElementById.get(fieldId);
                    if (el) {
                        snSetupRecord[traceValidateMap[fieldId]] = el.validationType;
                    }
                });
            }
            // Immediately reflect the validation selection (asterisk/red border) on every validate-capable field, without waiting for a reload.
            this.getCombinedArrayOfAllSection().forEach(view => {
                view.forEach(el => {
                    if (el && el.isValidationIconVisible) { el.isRequired = el.validationType == 'V'; }
                });
            });
            this.refreshDataSource.update(v => v + 1);
            this.snParamsDomain.dataChanged = true;
            this.snParamsDomain.saveDataDisable = false;
            this.snParamsDomain.recordNotEditing = false;
            this.snParamsDomain.isFromUIConfig = true;
        }
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView,true);
        let upperLevelView = uiLayoutUtils.getViewWithoutDataSources(this.upperLevelView,true);
        let lowerLevelView = uiLayoutUtils.getViewWithoutDataSources(this.lowerLevelView,true);
        let uiLayout = { "adminDrawerView": adminDrawerView, "upperLevelView": upperLevelView, "lowerLevelView": lowerLevelView };
        let uiLayoutString = stringifyWithCircularReference(uiLayout);
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     "SN",
            "typeRev":      this.getModuleSn(),
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

    }

    updateRecordsToElementsRelation() {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let element of this.lookUpUIElementById.keys()) {
            if (this.lookUpUIElementById.get(element).isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = Number.parseInt(this.lookUpUIElementById.get(element).elementId + "");
                spec.isRequired = this.lookUpUIElementById.get(element).isRequired ? "T" : "F";
                spec.segmentLabel = this.lookUpUIElementById.get(element).segmentLabel;
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          1,
                "moduleRev":         this.getModuleSn(),
                "moduleName":        "SN",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            return firstValueFrom(this.tcDetailService.updateRecordsToElementsRelation(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    getModuleSn() {
        return this.isFromUIConfig ? this.snParamsDomain.selectedListRow.snsetupSn : this.snSetupObj.snsetupSn;
    }

    isTcDetailViewOnly() {
        return this.isFromUIConfig || this.isScreenViewOnly();
    }

    /**  Set all fields of the scrren in view only mode **/
    setUiConfigScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    removeInvalidElementFromLowerLevelView() {
        if (this.movedFromView) {
            let invalidElement = this.lowerLevelView.find(item => this.isElementInvalidForLowerLevel(item) === true);
            let index = this.lowerLevelView.indexOf(invalidElement);
            if (!isNullOrEmpty(invalidElement) && index > -1) {
                this.lowerLevelView.splice(index, 1);
                this[this.movedFromView].push(invalidElement);
            }
        }
    }

    isElementInvalidForLowerLevel(element) {
        const validElementTypes = [ 'checkbox', 'date', 'dropdown', 'number', 'input' ];
        return !element.isCustomElement || !validElementTypes.includes(element.elementType);
    }

    /** Save custom element data in DB **/
    saveCustomElementsData() {
        let dataToSave = this.createCustomElementDataDtoForUpperLevel();
        if ((this.snUpperLevel() && this.snUpperLevel().ulsn) || (this.domain.partList && this.domain.partList().length > 0 && this.domain.partList()[0].ulsn)) {
            let params = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "ulsn":               (this.snUpperLevel() && this.snUpperLevel().ulsn) ? this.snUpperLevel().ulsn : this.domain.partList()[0].ulsn,
                "ulRev":              (this.snUpperLevel() && this.snUpperLevel().ulsn) ? this.snUpperLevel().ulRev : this.domain.partList()[0].ulRev,
                "screenName":         this.name
            };
            return firstValueFrom(this.tcDetailService.saveCustomElementDataForTraceableConfig(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    /** Create custom element data dto for save request that exists in Upper Level only **/
    createCustomElementDataDtoForUpperLevel() {
        let customElementDataDTO = [];
        if (this.customElementData) {
            for (let key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for (let key in this.customElementData) {
                let elementInUpperView = this.upperLevelView.find(item => item.elementId && item.elementId == key);
                if (!key.includes('ev2') && !key.includes('ev3') && elementInUpperView) {
                    let data: any = {};
                    data.elementId = parseInt(key);
                    data.guiElementsFk = this.lookUpUIElementById.get(data.elementId).guiElementsPk;
                    switch (this.lookUpUIElementById.get(data.elementId).elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            this.setRequiredCustomElementFieldLabelForWarning(data.textValue, data.elementId);
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            this.setRequiredCustomElementFieldLabelForWarning(data.memoText, data.elementId);
                            if (data.memoText != this.lookUpUIElementById.get(data.elementId).memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            } else {
                                data.textMtsn = this.lookUpUIElementById.get(data.elementId).prevMtsn;
                            }
                            if (this.lookUpUIElementById.get(data.elementId).attachmentSettings && this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = !isNullOrEmptyZeroAsNotNull(this.customElementData[key])? Number(this.customElementData[key]): this.customElementData[key];
                            this.setRequiredCustomElementFieldLabelForWarning(data.numberValue, data.elementId);
                            this.toleranceValidation(data.numberValue, data.elementId);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData[key], true) : null;
                            this.setRequiredCustomElementFieldLabelForWarning(data.dateValue, data.elementId);
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    addCustomElementColumnsToLowerLevelGrid() {
        const customElementIds = this.domain.lowerLevelCustomElementIds;

        if (customElementIds?.length) {
            let dataGrid = this.tcLowerLevelGrid()?.getGridInstance();
            let columns: any = this.tcDetailService.getLowerLevelGridColumns(this.lang(), true, this.domain);
            dataGrid.beginUpdate();
            let state = dataGrid.state();

            this.addCustomColumnsToArray(columns);

            dataGrid.option("columns", columns);
            dataGrid.state(state);
            dataGrid.endUpdate();
            dataGrid.refresh();
        }
    }

    getElementIdsFromView(view) {
        return lodash.filter(view, (row)=>{
            return row.isCustomElement;
        }).map(element => element.elementId);
    }

    addCustomElementDataToLowerLevelRecords() {
        let elementIds = this.domain.lowerLevelCustomElementIds;
        this.domain.tcLowerLevelList.update(arr => {
            return arr.map(record => {
                const updatedRecord = { ...record };
                elementIds.forEach(key => {
                    switch (this.lookUpUIElementById.get(key).elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                            updatedRecord[key] = record.customElementDataMap[key]?.textValue;
                            break;
                        case 'number':
                            updatedRecord[key] = record.customElementDataMap[key]?.numberValue;
                            break;
                        case 'date':
                            updatedRecord[key] = record.customElementDataMap[key]?.dateValue;
                            break;
                        default:
                            break;
                    }
                });
                return updatedRecord;
            });
        });
    }

    getUpdatedLowerLevelCustomElementData(lowerLevel) {
        if (!lowerLevel.customElementDataMap) {
            lowerLevel.customElementDataMap = {};
        }
        let elementIds = this.domain.lowerLevelCustomElementIds;
        elementIds.forEach(key => {
            if (!lowerLevel.customElementDataMap[key]) {
                lowerLevel.customElementDataMap[key] = {};
            }
            switch (this.lookUpUIElementById.get(key).elementType) {
                case 'input':
                case 'checkbox':
                case 'dropdown':
                    lowerLevel.customElementDataMap[key].textValue = lowerLevel[key];
                    break;
                case 'number':
                    lowerLevel.customElementDataMap[key].numberValue = lowerLevel[key];
                    break;
                case 'date':
                    lowerLevel.customElementDataMap[key].dateValue = dateToFrmtDateDetailedWithoutAmPm(lowerLevel[key], true);
                    break;
                default:
                    break;
            }
            lowerLevel.customElementDataMap[key].screenName = this.name;
            lowerLevel.customElementDataMap[key].elementId = this.lookUpUIElementById.get(key).elementId;
            lowerLevel.customElementDataMap[key].guiElementsFk = this.lookUpUIElementById.get(key).guiElementsPk;
        });
        return lowerLevel.customElementDataMap;
    }

    setRequiredCustomElementFieldLabelForWarning(value, key) {
        if (this.lookUpUIElementById.get(key) &&
            this.lookUpUIElementById.get(key).isRequired &&
            isNullOrEmptyZeroAsNotNull(value) &&
            this.requiredCustomElementWarningMessage != null
            && !this.onlyToleranceVal) {
            let str = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD").replace("%1%", this.lookUpUIElementById.get(key).label);
            if (!this.requiredCustomElementWarningMessage.includes(str)) {
                this.requiredCustomElementWarningMessage += str + '\n';
            }
        }
    }

    toleranceValidation(value, key) {
        if (!this.validateToleranceLevel(value, this.lookUpUIElementById.get(key).tempNumMinValue, this.lookUpUIElementById.get(key).tempNumMaxValue) && !this.onlyRequiredVal) {
            if (this.lookUpUIElementById.get(key).toleranceValidation === 'P') {
                let msg = this.lang().PREVENT_ACCEPTABLE_TOLERANCE_MESSAGE;
                let replaceString = "for Data Segment " + this.lookUpUIElementById.get(key).label;
                msg = msg.replace("(%1%)", replaceString);
                if (!this.requiredCustomElementWarningMessage.includes(msg)) {
                    this.requiredCustomElementWarningMessage += msg + '\n';
                }
            } else if (this.lookUpUIElementById.get(key).toleranceValidation === 'M') {
                let msg = this.lang().WARN_ACCEPTABLE_TOLERANCE_MESSAGE;
                let replaceString = "for Data Segment " + this.lookUpUIElementById.get(key).label;
                msg = msg.replace("(%1%)", replaceString);
                if (!this.toleranceValidationWarningMessages.includes(msg)) {
                    this.toleranceValidationWarningMessages.push(msg);
                }
            } else {
                return;
            }
        }
    }

    validateToleranceLevel(inputValue, minTolerance, maxTolerance) {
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

    validateCustomElementRequiredFields(onlyLowerLevel, onlyUpperLevel, onlyToleranceVal, onlyRequiredVal?:any): Promise<boolean> {
        this.onlyToleranceVal = onlyToleranceVal ? true : false;
        this.onlyRequiredVal = onlyRequiredVal ? true : false;
        this.toleranceValidationWarningMessages = [];
        this.requiredCustomElementWarningMessage = "";
        if (!onlyLowerLevel) {
            // Check Upper Level
            this.createCustomElementDataDtoForUpperLevel();
        }
        if (!onlyUpperLevel) {
            // Check Lower Level
            for (let id in this.domain.tcLowerLevelList()) {
                for (let key in this.domain.tcLowerLevelList()[id]) {
                    let elementkey;
                    let lowerLevelCustomElementId = this.domain.lowerLevelCustomElementIds.find(item => item && item.toString() == key);
                    if (lowerLevelCustomElementId) {
                        elementkey = lowerLevelCustomElementId;
                    } else {
                        elementkey = key;
                    }
                    this.setRequiredCustomElementFieldLabelForWarning(this.domain.tcLowerLevelList()[id][key], elementkey);
                    if (this.lookUpUIElementById.get(elementkey) && this.lookUpUIElementById.get(elementkey).elementType == "number") {
                        this.toleranceValidation(this.domain.tcLowerLevelList()[id][key], elementkey);
                    }
                }
            }
        }
        if (isNullOrEmptyString(this.requiredCustomElementWarningMessage)) {
            return this.showToleranceWarningMessages();
        } else {
            this.showWarningMessage(this.requiredCustomElementWarningMessage);
            return Promise.resolve(false);
        }
    }

    showToleranceWarningMessages(): Promise<boolean> {
        if (this.toleranceValidationWarningMessages.length == 0) {
            return Promise.resolve(true);
        } else {
            return this.messageDialogBoxService.show(this.toleranceValidationWarningMessages[0], this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.toleranceValidationWarningMessages.shift();
                    return this.showToleranceWarningMessages();
                } else {
                    return Promise.resolve(false);
                }
            });
        }
    }

    reactivateTc() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().TRACEABLE_CONFIGURATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.newTcRecord.set(lodash.cloneDeep(this.snUpperLevel()));
                    this.newTcRecord.update(n => ({...n, reactivating: true}));
                    this.getItemMasterRecordData(false, true);
                }
            });
    }

    clearQaConfirmedFields(row) {
        row.qaConfirmed = 'F';
        row.whoQaConfirmed = null;
        row.dateQaConfirmed = null;
        this.isTcLowerUpdated = true;
    }

    checkAndClearQaConfirmedFields(row) {
        if (row.qaConfirmed === 'T' && !this.confirmRowButtonClicked) {
            this.clearQaConfirmedFields(row);
        }
    }

    partNumberValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData<TcLowerLevel, number>): void {
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.getPartNumberDetailsForLowerLevelPartNumberRowUpdate(e.value, options.data);
    }

    getPartNumberDetailsForLowerLevelPartNumberRowUpdate(partNumber: string, selectedData: TcLowerLevel): void {

        let params = {
            "partNumber":                  partNumber,
            "businessUnit":                this.userData.businessUnit,
            "fetchFlowableCustomElements": true
        };
        this.tcDetailService.getPartData(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;

                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.itemMaster) {
                    selectedData.partDesc = data.itemMaster.partDesc;
                    selectedData.partCriticality = data.itemMaster.partCriticalityCode;
                    selectedData.externallyManaged = data.itemMaster.externallyManaged;
                    selectedData.traceByTraceCode = data.itemMaster.traceByTraceCode;
                    selectedData.traceByLotCode = data.itemMaster.traceByLotCode;
                    selectedData.traceByHeatCode = data.itemMaster.traceByHeatCode;
                    selectedData.traceByDateCode = data.itemMaster.traceByDateCode;
                    selectedData.traceBySerialNumber = data.itemMaster.traceBySerialNumber;
                    selectedData.traceByWorkOrder = data.itemMaster.traceByWorkOrder;
                    selectedData.traceByShelfLife = data.itemMaster.traceByShelfLife;
                    selectedData.traceByUid = data.itemMaster.traceByUid;
                    selectedData.traceByReceiverNumber = data.itemMaster.traceByReceiverNumber;
                    selectedData.traceByInventoryItemNumber = data.itemMaster.traceByInventoryItemNumber;

                    //selectedData.tcmOverConsumptionValid = data.itemMaster.tcmOverConsumptionValid;
                    selectedData.temperatureControlledItem = data.itemMaster.temperatureControlledItem;
                    selectedData.suppressMatAllocToHost = data.itemMaster.suppressMatAllocToHost;
                    selectedData.treatInventoryAsSingleItem = data.itemMaster.treatInventoryAsSingleItem;
                    selectedData.lifeCycleDuration = data.itemMaster.lifeCycleDuration;

                }

                // Flow over custom element data from item master to grid row
                if (data.flowableCustomElements && data.flowableCustomElements.length > 0) {
                    this.flowItemMasterCustomDataToLowerLevelRow(data.flowableCustomElements, selectedData);
                }
            }
        });
        this.getWorkOrderForPNSN(partNumber, selectedData.llSerialNumber, selectedData);
    }

    traceCodeValueChanged(e, options){
        options.setValue(e.value);
    }

    inventoryItemNumberValueChanged(e, options){
        options.setValue(e.value);
    }

    containerValueChanged(e, options){
        options.setValue(e.value);
    }

    workOrderValueChanged(e, options){
        options.setValue(e.value ? e.value.toUpperCase() : '');
    }

    receiverNumberValueChanged(e, options){
        options.setValue(e.value?.toUpperCase());
    }

    storedUidValueChanged(e, options){
        options.setValue(e.value);
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string) {
        this.lookUpUIElementById.get(element).isReadOnly = readOnlyValue === "T" ? true : false;
    }

    enableDisableFields() {
        this.setElementState("ulPartRev", this.isElementReadonly("ulPartRev") ? "T" : "F");
    }

    canModifyKeyData() {
        return this.domain.snPwadmin.allowModifyKeyDataConfig == 'T' && !this.isFromUIConfig && this.snUpperLevel().rstatus != 'D' && this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType == 'E'
        && !this.isScreenViewOnly();
    }

    isUpperLevelElementsReadonly() {
        return this.isFromUIConfig || this.snUpperLevel().rstatus !== 'A' || this.isScreenViewOnly() || this.configurationComplete();
    }

    isPartRevisionReadOnly(): boolean {
        return this.isUpperLevelElementsReadonly() || this.snSetupObj.lockPartRev === 'T';
    }

    canOpenUidModal(): boolean {
        return !(!this.snUpperLevel().ulSerialNumber || this.isUpperLevelElementsReadonly());
    }

    isElementReadonly(element: string): boolean {
        let isReadonly = true;

        if(element === "ulPartRev") {
            isReadonly = this.isPartRevisionReadOnly();
        }

        return isReadonly;
    }

    shouldPaintCellBackgroundInBlue(traceBy: string, componentType: string): boolean {
        let filteredComponentTypes = ['S', 'B'];
        return traceBy === 'T' && (isNullOrEmptyString(componentType) || isValueInList(componentType, filteredComponentTypes) || !this.doesBuHaveCostpointInterfaceProfile());
    }

    updateDmWhereUsedListForUpperLevel(): void {
        let upperLevelAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "upperLevelComments");
        if (upperLevelAttachment) {
            const upperSettings = upperLevelAttachment.settings();
            this.upperLevelAttachSettings = {
                ...upperSettings,
                prevAttachGrp: upperSettings.attachmentGrp,
                attachmentGrp: this.snUpperLevel().attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.snUpperLevel().ulPartNumber,
                    null, "Upper Level Comments", null)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.upperLevelAttachSettings],
                upperLevelAttachment.attachmentService,
                upperLevelAttachment.lang()
            );
        }
    }

    updateDmWhereUsedListForLowerLevel(): void{
        let lowerLevelAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "lowerLevelComments");
        if (lowerLevelAttachment) {
            const lowerSettings = lowerLevelAttachment.settings();
            this.lowerLevelAttachSettings = {
                ...lowerSettings,
                prevAttachGrp: lowerSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
            for (let savedLowerLevel of this.domain.tcLowerLevelList()) {
                let prevLowerLevel = this.domain.tcLowerLevelListCopy?.find(row => row.llsn == savedLowerLevel.llsn);
                if (!prevLowerLevel || savedLowerLevel.attachmentGrp != prevLowerLevel.attachmentGrp) {
                    this.lowerLevelAttachSettings.dmWhereUsedDTOList.push({
                        prevAttachGrp: prevLowerLevel ? prevLowerLevel.attachmentGrp : 0,
                        attachmentGrp: savedLowerLevel.attachmentGrp,
                        moduleType:    this.lowerLevelAttachSettings.moduleType,
                        businessUnit:  this.lowerLevelAttachSettings.businessUnit,
                        partAssetNum:  savedLowerLevel.llPartNumber,
                        attachBarName: "Lower Level Comments"});
                }
            }

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.lowerLevelAttachSettings],
                lowerLevelAttachment.attachmentService,
                lowerLevelAttachment.lang()
            );
        }
    }

    isLowerLevelAddDisable() {
        return this.hasEditData() || this.domain.snPwadmin.allowLowerConfigInsert != 'T'
        || (this.domain.externalDomain == null && this.domain.accessType() != 'E') ||
        this.isScreenViewOnly() || this.snUpperLevel().rstatus == 'D' || this.snUpperLevel().isConfigComplete == 'T'
    }

    isLowerLevelDeleteDisable() {
        return this.hasEditData() || this.domain.snPwadmin.lowerConfigDel != 'T' ||
        (this.domain.externalDomain == null && this.domain.accessType() != 'E') ||
        this.isScreenViewOnly() || this.snUpperLevel().rstatus == 'D' || this.snUpperLevel().isConfigComplete == 'T'
    }

    disableViewIndenture() {
        return this.isFromUIConfig || this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType != 'E';
    }

    isLowerLevelSaveDisabled(): boolean {
        return !this.hasEditData() || (this.domain.externalDomain == null && this.domain.accessType() != 'E') ||
            this.isScreenViewOnly() || this.snUpperLevel().rstatus == 'D'
    }

    isLowerLevelApplyDisabled(): boolean {
        return this.hasEditData() || !this.enableTcLowerApply || (this.domain.externalDomain == null && this.domain.accessType() != 'E') ||
            this.isScreenViewOnly() || this.snUpperLevel().rstatus == 'D'
    }

    updateLowerLevelAfterFetchingData(): void {
        this.domain.tcLowerLevelList.update(list => list.map(row => ({ ...row, id: this.nextId++ })));
        this.domain.tcLowerLevelListCopy = lodash.cloneDeep(this.domain.tcLowerLevelList());
        this.domain.currentLowerRecord = this.domain.tcLowerLevelList().find(row => row.llsn == this.domain.currentLowerRecord?.llsn);
        this.populateDataSource();
    }

    isModelKeyDataFieldDisable(): boolean {
        return this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType != 'E';
    }

    cancelUpperLevelEdit(): void {
        this.cancel();
        this.snUpperLevel.set(lodash.cloneDeep(this.domain.snUpperLevel));
        this.initializeUILayout();
    }


}