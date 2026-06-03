import { AfterViewInit, ChangeDetectionStrategy, Component, computed, effect, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TraceableElementTransactionsFormViewService } from './traceableElementTransactionsFormView.service';
import { TraceableElementTransactionsDomain } from '../traceableElementTransactions.domain';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import * as lodash from 'lodash';
import { dateToFrmtDateDetailed, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { SnSpecInstructionsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/snSpecInstructionsResponseDTO.model';
import { GUiCustomRecords } from 'src/sm_client/app/common/dataservice/domain/gUiCustomRecords.model';
import { GetTraceStatusInternCustSnRelHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { NonconformanceFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { DefectCodeFindFormComponent, DefectCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { RouteCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { WorkShiftFindFormComponent, WorkShiftFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workShiftFindForm/workShiftFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { SFEToolUsageDTO } from 'src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model';
import { map } from 'rxjs/operators';
import { SFEToolUsageRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEToolUsageRequestDTO.model';
import { LinkedNcCreationParams, SerialListType, TipLinkedNcCreationPromptComponent } from 'src/sm_client/app/components/tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component';
import { of } from 'rxjs';
import { MinStepSnRequestDTO } from 'src/sm_client/app/common/dataservice/dto/minStepSnRequestDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { SnTransHistAudit } from 'src/sm_client/app/common/dataservice/domain/snTransHistAudit.model';
import { ShopFloorExecutionDomain } from 'src/sm_client/app/components/shopFloorExecution/shopFloorExecution.domain';
import { TraceElemTransactionsQueryResponseObj } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryResponseObj.model';
import { NavigationService } from '../../../../../services/navigation.service';
import { FormsModule } from '@angular/forms';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'traceable-element-transactions-form-view',
    templateUrl: './traceableElementTransactionsFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        FormsModule,
        TipDateFieldComponent,
        TipAttachmentBarComponent,
        GridComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        LocationFindFormComponent,
        WorkShiftFindFormComponent,
        ProjectFindFormComponent,
        WorkCenterFindFormComponent,
        FactoryFindFormComponent,
        RouteCodeFindFormComponent,
        SupplierFindFormComponent,
        ReassigneeFindFormComponent,
        DefectCodeFindFormComponent,
        AssetNumberFindFormComponent,
        NonconformanceFindFormComponent,
        TipLinkedNcCreationPromptComponent,
        TipInfoDrilldownComponent,
        DxHtmlEditorModule,
        CapitalizeDirective,
        ValidateNumber,
        TipTrueFalseValueDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TraceableElementTransactionsFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    traceableElementTransactionsFormViewService: TraceableElementTransactionsFormViewService;
    angularDataService: AngularDataService;
    domain: TraceableElementTransactionsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    // Reactive state flags as signals
    readOnly = signal<boolean>(false);
    isFromSfe = signal<boolean>(false);
    isSfeReadOnly = signal<boolean>(false);
    recordIsViewOnly = signal<boolean>(false);

    // ViewChild as signal
    codeMaintenanceFormViewComponent = viewChild<GenericCodeMaintenanceFormViewComponent>(GenericCodeMaintenanceFormViewComponent);

    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    historyListGridContainer: string;
    historyListGenericName: string;
    historyListDataGrid = viewChild<GridComponent>('historyListDataGrid');
    historyListGridHelper: GridHelper;
    sfeTimeLapseInfoGridContainer: string;
    sfeTimeLapseInfoGridGenericName : string;
    sfeTimeLapseInfoDataGrid = viewChild<GridComponent>('sfeTimeLapseInfoDataGrid');
    sfeTimeLapseInfoGridHelper: GridHelper;
    shopToolsGridContainer: string;

    // Grid data arrays as signals
    historyList = signal<SnTransHistAudit[]>([]);
    shopToolsGridData = signal<SFEToolUsageDTO[]>([]);

    shopToolsDataGrid = viewChild<GridComponent>('shopToolsDataGrid');
    toolNumEntry: any;
    tempPercent: number;

    // MRU values arrays as signals
    partNumberMRUValues = signal<string[]>([]);
    workOrderMRUValues = signal<string[]>([]);
    workCenterMRUValues = signal<string[]>([]);
    supplierMRUValues = signal<string[]>([]);

    commentsAttachSettings: TipAttachmentSettings;
    commentsHistAttachSettings: TipAttachmentSettings;
    visibleAttachmentSettings: TipAttachmentSettings;
    snSpecInstAttachSettings: TipAttachmentSettings;
    overrideAttachSettings: TipAttachmentSettings;

    dateUidConfirmed: string;
    dateModifiedString: string;
    snComments: string;
    snSpecInstText: string;

    customDataCaptureInstView = signal<any[]>([]);
    customRecordDetail: GUiCustomRecords;
    snCommentsHist: string;

    // Grid configs as signals
    traceElementTransHistoryListGridConfig = signal<TipGridConfig<any> | null>(null);
    shopToolsGridConfig = signal<TipGridConfig<SFEToolUsageDTO> | null>(null);
    timeLapseInfoGridConfig = signal<TipGridConfig<any> | null>(null);

    selectedHistRec: any;
    siteCodeList = signal<string[]>([]);
    focusId: string;
    modalYesEvent: any;
    customElementInstData: any;
    currentSnCustomData: any;
    customDataCalcGridData: any;
    currentCustomGrid: any;
    editCustomDataRow: any;
    elementIdSn: number;
    sfeDomain: ShopFloorExecutionDomain;
    numOfCustomRows: any;
    customDataCalculationElements: any[];
    elementIdtoCustomElement: any;
    groupNoToAssetVal: any[];
    groupToRequiredAssetValMap: any;
    timeLapseInfoGridDataCollection: any;
    record: TraceElemTransactionsQueryResponseObj;
    warningMessOkEvent: any;

    // Computed properties
    isCommentsReadOnlyComputed = computed(() =>
        this.isSfeReadOnly() || this.isTraceElemTransactionsViewOnlyComputed()
    );

    isTraceElemTransactionsViewOnlyComputed = computed(() => {
        if ((this.domain.accessType() != null && this.domain.accessType() != 'E') ||
            !this.domain.currentSelectedRecord() ||
            this.domain.currentSelectedRecord().rstatus != 'A' ||
            this.domain.currentSelectedRecord().businessUnit != this.userData.businessUnit) {
            return true;
        }
        return false;
    });

    // ViewChild as signals
    snCommentsContainer = viewChild<DxHtmlEditorComponent>('snCommentsContainer');
    snCommentsHistContainer = viewChild<DxHtmlEditorComponent>('snCommentsHistContainer');
    commentsAttachComponent = viewChild<TipAttachmentBarComponent>('commentsAttachComponent');
    snSpecInstAttachComponent = viewChild<TipAttachmentBarComponent>('snSpecInstAttachComponent');
    visibleAttachmentComponent = viewChild<TipAttachmentBarComponent>('visibleAttachmentComponent');
    overrideAttachComponent = viewChild<TipAttachmentBarComponent>('overrideAttachComponent');
    commentsHistAttachComponent = viewChild<TipAttachmentBarComponent>('commentsHistAttachComponent');

    // Lazy-loaded find form components with helpers
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormComponent = viewChild<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormComponent = viewChild<OperationFindFormComponent>(OperationFindFormComponent);

    workShiftFindForm = new LazyLoadedChildHelper<WorkShiftFindFormComponent>();
    workShiftFindFormComponent = viewChild<WorkShiftFindFormComponent>(WorkShiftFindFormComponent);

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormComponent = viewChild<LocationFindFormComponent>(LocationFindFormComponent);

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormComponent = viewChild<ProjectFindFormComponent>(ProjectFindFormComponent);

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    workCenterFindFormComponent = viewChild<WorkCenterFindFormComponent>(WorkCenterFindFormComponent);

    nextWorkCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    nextWorkCenterFindFormComponentSignal = viewChild<WorkCenterFindFormComponent>('nextWorkCenterFindFormComponentId');

    factoryFindFormComponent = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    factoryFindFormComponentSignal = viewChild<FactoryFindFormComponent>(FactoryFindFormComponent);

    routeCodeFindFormComponent = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    routeCodeFindFormComponentSignal = viewChild<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormComponentSignal = viewChild<SupplierFindFormComponent>(SupplierFindFormComponent);

    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    reassignFindFormComponentSignal = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);

    defectCodeFindFormComponent = new LazyLoadedChildHelper<DefectCodeFindFormComponent>();
    defectCodeFindFormComponentSignal = viewChild<DefectCodeFindFormComponent>(DefectCodeFindFormComponent);

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormComponentSignal = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);

    nonconformanceFindForm = new LazyLoadedChildHelper<NonconformanceFindFormComponent>();
    nonconformanceFindFormComponentSignal = viewChild<NonconformanceFindFormComponent>(NonconformanceFindFormComponent);

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    infoDrillDownComponentSignal = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

    linkedNcCreationPrompt = new LazyLoadedChildHelper<TipLinkedNcCreationPromptComponent>();
    linkedNcCreationPromptComponentSignal = viewChild<TipLinkedNcCreationPromptComponent>(TipLinkedNcCreationPromptComponent);

    fldName: string;
    lookupParams: any;
    
    constructor(traceableElementTransactionsFormViewService: TraceableElementTransactionsFormViewService, traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService, sfeDomain: ShopFloorExecutionDomain, router: Router) {
        super("traceableElementTransactionsFormView", tipSharedService.angularDataService, tipSharedService.navigationService, traceableElementTransactionsDomain, tipSharedService, router);

        this.traceableElementTransactionsFormViewService = traceableElementTransactionsFormViewService;
        this.domain = traceableElementTransactionsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
        this.toolNumEntry = this.getToolNumEntry();
        this.sfeDomain = sfeDomain;

        // Initialize objects to prevent undefined errors
        if (!this.domain.currentSelectedRecord()) {
            this.domain.currentSelectedRecord.set({});
        }

        // Effect handlers for lazy-loaded components
        effect(() => {
            const component = this.partNumberFindFormComponent();
            if (component) this.partNumberFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.workOrderFindFormComponent();
            if (component) this.workOrderFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.operationFindFormComponent();
            if (component) this.operationFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.workShiftFindFormComponent();
            if (component) this.workShiftFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.locationFindFormComponent();
            if (component) this.locationFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.projectFindFormComponent();
            if (component) this.projectFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.workCenterFindFormComponent();
            if (component) this.workCenterFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.nextWorkCenterFindFormComponentSignal();
            if (component) this.nextWorkCenterFindFormComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.factoryFindFormComponentSignal();
            if (component) this.factoryFindFormComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.routeCodeFindFormComponentSignal();
            if (component) this.routeCodeFindFormComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.supplierFindFormComponentSignal();
            if (component) this.supplierFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.reassignFindFormComponentSignal();
            if (component) this.reassignFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.defectCodeFindFormComponentSignal();
            if (component) this.defectCodeFindFormComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.assetNumberFindFormComponentSignal();
            if (component) this.assetNumberFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.nonconformanceFindFormComponentSignal();
            if (component) this.nonconformanceFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.infoDrillDownComponentSignal();
            if (component) this.infoDrillDown.componentSetter(component);
        });

        effect(() => {
            const component = this.linkedNcCreationPromptComponentSignal();
            if (component) this.linkedNcCreationPrompt.componentSetter(component);
        });
    }

    ngAfterViewInit(): void {
        let self = this;
        const historyGrid = this.historyListDataGrid();
        if (historyGrid) {
            this.historyListGridHelper = new GridHelper(this.angularDataService, this.historyListGridContainer, this.historyListGenericName, historyGrid.getGridInstance());
        }

        const timeLapseGrid = this.sfeTimeLapseInfoDataGrid();
        if(timeLapseGrid) {
            this.sfeTimeLapseInfoGridHelper = new GridHelper(this.angularDataService, this.sfeTimeLapseInfoGridContainer, this.sfeTimeLapseInfoGridGenericName, timeLapseGrid.getGridInstance());
        }

        this.setEditorConfigSnComm();
        this.setEditorConfigCommHist();

        this.setupAttachBars(self.commentsAttachSettings);
        this.setupAttachBars(self.snSpecInstAttachSettings);
        this.setupAttachBars(self.visibleAttachmentSettings);
        this.setupAttachBars(self.commentsHistAttachSettings);
        this.setupAttachBars(self.overrideAttachSettings);

        const commentsAttach = this.commentsAttachComponent();
        this.domain.allAttachmentBarSettings.set([
            commentsAttach
            // this.snSpecInstAttachSettings,
            // this.visibleAttachmentSettings,
            // this.commentsHistAttachSettings,
            // this.overrideAttachSettings
        ]);
    }

    ngOnInit(): void {
        super.onInit();

        // Initialize signals from service/domain state
        this.isFromSfe.set(this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetransaction"));

        this.historyListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TRACE_ELEMENT_TRANS_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TRACE_ELEMENT_TRANS_HISTORY_LIST_GENERIC_NAME;
        this.sfeTimeLapseInfoGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_CONTAINER;
        this.sfeTimeLapseInfoGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME;
        this.shopToolsGridContainer = "shopToolsGridContainer";

        // Initialize signal arrays
        this.historyList.set([]);
        this.shopToolsGridData.set([]);
        this.tempPercent = 100.00

        // Initialize MRU signals
        this.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));
        this.workOrderMRUValues.set(this.angularDataService.getMRUList("workOrderMRU"));
        this.workCenterMRUValues.set(this.angularDataService.getMRUList("workCenterMRU"));
        this.supplierMRUValues.set(this.angularDataService.getMRUList("supplierMRU"));
        var self = this;

        this.subscribeToEventQueueService(this.domain,  'RECORD_CHANGED', ()=> {
            self.loadData();
        } );

        this.subscribeToEventQueueService(this.sfeDomain,  'OPERATION_CHANGED', () => {
            if (this.domain.isShopFloorTransaction()) {
                this.navigate(['/app/shopfloorexecution/sfetransactions/sfetraceableelementtransactionslist'], {});
            }
        } );

        this.commentsAttachSettings = {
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

        this.commentsHistAttachSettings = {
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

        this.snSpecInstAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };

        this.visibleAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "attachmentGrpList":   null,
            "insertFileOnly":      true
        };

        this.overrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (lodash.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        if (this.stateParams.ncsn && this.stateParams.ncsn > 0 && this.tipSharedService.stateInfoService.stateInfo.previousState.includes("/app/nonconformance")) {
            self.loadData();
            this.updateRecordAndSave(this.stateParams.ncsn);
        }

        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck(): boolean {
        // Add your validations here
        return false;
    }

    saveData(): void {
        if (this.validationCheck()) {
            return;
        }
        // Add your save data logic here

        // use following methods to update/push data in grid and change record after saving
        // record is the record which has been just saved
        //this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
        //this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
        this.domain.currentSelectedRecord.set(lodash.cloneDeep(this.record));
        this.domain.clearFlags();
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    // filterBy(record, item): boolean {
    //     // return item.countryCode == record.countryCode;
    // }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                if (this.domain.recordEdited() && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.domain.originalRecord.set(record);
        this.readOnly.set(this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()));
    }

    loadData() {
        this.isSfeReadOnly.set(false);
        if (this.domain.currentSelectedRecord()) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.commentsAttachSettings.attachmentGrp = this.record.attachmentGrp;
            this.convertDate(this.record);
        } else {
            this.record = {};
            this.commentsAttachSettings.attachmentGrp = 0;
        }
        if (this.domain.isShopFloorTransaction()) {
            this.isSfeReadOnly.set(true);
        }
        this.commentsAttachSettings.isViewOnly = this.isSfeReadOnly() || this.isTraceElemTransactionsViewOnlyComputed();
        if (this.record.overrideBy) {
            this.overrideAttachSettings.attachmentGrp = this.record.overrideAttachmentGrp;
        } else {
            this.overrideAttachSettings.attachmentGrp = 0;
        }
        if (this.record.partNumber) {
            this.getItemType(this.record.partNumber);
        }
        this.loadCommentsData();
        this.loadOverrideTextData();
        this.loadSpecInsData();
    }

    convertDate(record) {
        this.dateUidConfirmed = dateToFrmtDateDetailed( record.dateUidConfirmed );
        this.dateModifiedString = dateToFrmtDateDetailed(record.dateModified) ;
        this.record.opdatetime = frmtDateToDate( record.opdatetime );
    }

    loadCommentsData() {
        if (this.record) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.record.transHistMtsn,
                "businessUnit": this.record.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            this.record.commentText = this.snComments;
                        } else {
                            this.snComments = "";
                        }
                    });
            } else {
                this.snComments = "";
            }
        } else {
            this.snComments = "";
        }
    }

    loadOverrideTextData() {
        if (this.record && this.record.overrideBy) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.record.overrideMtsn,
                "businessUnit": this.record.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.record.overrideText = data.text;
                        } else {
                            this.record.overrideText = "";
                        }
                    });
            } else {
                this.record.overrideText = "";
            }
        } else {
            this.record.overrideText = "";
        }
    }

    snCommentAttachmentSaveEvent(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited();
    }

    commentChanged() {
        this.record.commentText = this.snComments;
        this.record.isCommentRevised = "T";
        this.domain.recordIsEdited();
    }

    loadSpecInsData() {
        this.snSpecInstAttachSettings.attachmentGrpList = [0];
        this.visibleAttachmentSettings.attachmentGrpList = [0];
        if (this.record && this.record.snsn && this.record.businessUnit) {
            let params = {
                "revision":     this.record.revision,
                "businessUnit": this.record.businessUnit,
                "snsn":         this.record.snsn
            };
            this.traceableElementTransactionsFormViewService.getSnSpecInstructionsForSnTransHist(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let specInsData = data ? data : null;
                    this.loadSnSpecInstructionsData(specInsData);
                }
            });
        }
    }

    loadSnSpecInstructionsData(specInsData: SnSpecInstructionsResponseDTO) {
        if (specInsData) {
            this.snSpecInstAttachSettings.attachmentGrpList = specInsData.attachmentGrpList;
            this.visibleAttachmentSettings.attachmentGrpList = specInsData.attachmentGrpViewableList;
            this.snSpecInstText = specInsData.snSpecTextHtml;
            this.customDataCaptureInstView.set(specInsData.elements);
            this.customRecordDetail = specInsData.customRecordDetail;
            // Set ModuleFk and ModuleRev
            if (this.customRecordDetail) {
                this.setHasCustomElementData(this.customRecordDetail.moduleFk, this.customRecordDetail.moduleRev, this.customRecordDetail.moduleName);
            } else {
                this.setHasCustomElementData(0, 0, "SNS"); // No custom Element
            }
            this.getSavedElementsInstData(this.record.snsn);
        }
    }

    openAuditTrail() {
        if (this.domain.currentSelectedRecord()) {
            let params: GetTraceStatusInternCustSnRelHistRequestDTO = {
                "snsn":         this.domain.currentSelectedRecord().snsn,
                "businessUnit": this.domain.currentSelectedRecord().businessUnit
            };
            this.traceableElementTransactionsFormViewService.getTraceElementTransactionsAuditTrail(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal("#traceElementTransAuditModal");
                    this.commentsHistAttachSettings.attachmentGrp = 0;
                    this.snCommentsHist = "";
                    this.traceElementTransHistoryListGridConfig.set(this.getHistoryListGridConfig());
                    this.historyList.set(data.snTransHistAuditList || []);
                    const historyGrid = this.historyListDataGrid();
                    if (historyGrid) {
                        historyGrid.getGridInstance().refresh();
                    }
                }
            });
        }
    }

    getHistoryListGridConfig (  ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.historyListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.traceableElementTransactionsFormViewService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        gridConfig.paging = {
            pageSize: 10
        };
        gridConfig.editing = {
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };
        gridConfig.onRowClick = ( e ) => {
            this.selectedHistRec = e.data ? e.data : null;
            if (e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadHistCommentsData();
            }
        };
        gridConfig.stateStoring = this.historyListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.historyListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadHistCommentsData() {
        this.commentsHistAttachSettings.attachmentGrp = 0;
        if (this.selectedHistRec) {
            this.commentsHistAttachSettings.attachmentGrp = this.selectedHistRec.attachmentGrp;
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.selectedHistRec.transHistMtsn,
                "businessUnit": this.selectedHistRec.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snCommentsHist = data.memoHtml;
                        } else {
                            this.snCommentsHist = "";
                        }
                    });
            } else {
                this.snCommentsHist = "";
            }
        } else {
            this.snCommentsHist = "";
        }
    }

    openPartNumberFindFormModal(fldName: string) {
        this.fldName = fldName;
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            if (this.fldName == "PN") {
                this.record.partNumber = selectedRows[0].partNumber;
                this.record.itemType = selectedRows[0].itemType;
                this.fldName = "";
                this.domain.recordIsEdited();
            } else if ( this.fldName == "COMP") {
                this.record.component = selectedRows[0].partNumber;
                this.fldName = "";
                this.domain.recordIsEdited();
            }
        }
    }

    openWorkOrderFindFormModal(fldName: string) {
        this.fldName = fldName;
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm(false, false, 'parent');
        });
    }

    selectWorkOrderFind(selectedListRow: WorkOrderFindFormEvent) {
        if (selectedListRow) {
            if (this.fldName == "WO") {
                this.record.workOrder = selectedListRow.workOrder;
                this.record.partNumber = selectedListRow.partNumber;
                this.fldName = "";
                this.domain.recordIsEdited();
            } else if ( this.fldName == "PWO") {
                this.record.prevWorkOrder = selectedListRow.workOrder;
                this.fldName = "";
                this.domain.recordIsEdited();
            }
        }
    }

    openOperationFindFormModal(fldName: string) {
        this.fldName = fldName;
        this.lookupParams = {
            "appliesTo": []
        };
        this.operationFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    selectOperationFind(selectedListRows: OperationFindFormEvent) {
        if (selectedListRows && selectedListRows.length > 0) {
            if (this.fldName == "OC") {
                this.record.operation = selectedListRows[0].operationCode;
                this.record.opControlInspection = selectedListRows[0].opControlInspection;
                this.record.opControlManufacturing = selectedListRows[0].opControlManufacturing;
                this.record.opControlOsp = selectedListRows[0].opControlOsp;
                this.fldName = "";
                this.domain.recordIsEdited();
            } else if ( this.fldName == "NOC") {
                this.record.operation = selectedListRows[0].operationCode;
                this.fldName = "";
                this.domain.recordIsEdited();
            }
        }
    }

    openLocationFindFormModal() {
        let params = { "moduleType": "SN" };
        this.locationFindForm.loadComponent().then(component => {
            component.showFindForm(params);
        });
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.locateCode = selectedRows[0].locateCode;
            this.domain.recordIsEdited();
        }
    }

    openProjectFindFormModal() {
        this.projectFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.project = selectedRows[0].project;
            this.record.contract = selectedRows[0].contract;
            this.record.priorityRating = selectedRows[0].priorityRating;
            this.domain.recordIsEdited();
        }
    }

    openWorkCenterFindFormModal() {
        this.workCenterFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent) {
        if (selectedListRow) {
            this.record.workCenter = selectedListRow[0].workCenter;
            this.domain.recordIsEdited();
        }
    }

    openWorkShiftForm() {
        this.workShiftFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workShiftFindFormGridClickOK(selectedRows:  WorkShiftFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.workShift = selectedRows[0].workShift;
            this.domain.recordIsEdited();
        }
    }

    openFactoryFindFormModal() {
        this.factoryFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.factoryCode = selectedRows[0].factoryCode;
            this.domain.recordIsEdited();
        }
    }

    openDefectCodeFindFormModal() {
        this.defectCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, {moduleType: "SN"});
        });
    }

    defectCodeFindFormGridClickOK(selectedRows: DefectCodeFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.defectnum = selectedRows[0].defectCode;
            this.domain.recordIsEdited();
        }
    }

    openSupplierFindFormModal() {
        this.supplierFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        if (supplierRowData) {
            this.record.compvend = supplierRowData[0].supplierNumber;
            this.updateSiteCode();
            this.domain.recordIsEdited();
        }
    }

    updateSiteCode () {
        if (this.record.compvend) {
            this.siteCodeList.set([]);
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.record && this.record.compvend) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.record.compvend
            };
            this.traceableElementTransactionsFormViewService.getSupplierName(params).subscribe(data => {
                const siteList = data.siteCodeList ? data.siteCodeList : [];
                this.siteCodeList.set(siteList);
                if (this.siteCodeList() && this.record.siteCode && this.siteCodeList().indexOf(this.record.siteCode) < 0) {
                    this.record.siteCode = "";
                }
                // Sort the site code list
                this.siteCodeList.update(list => [...list].sort());
            });
        }
    }

    setEditorConfigSnComm(){
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let self = this;
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    self.commentChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        const snCommentsContainerRef = this.snCommentsContainer();
        if (snCommentsContainerRef) {
            setHtmlConfigToComponent(snCommentsContainerRef, editorConfig);
        }
    }

    setSpecInst() {
        if (document.getElementById('opInstDiv')) {
            document.getElementById('opInstDiv').innerHTML = "";
        }

        const div = document.createElement('div');
        div.className = 'col-md-12';
        div.innerHTML = lodash.cloneDeep(this.snSpecInstText);
        if (document.getElementById('opInstDiv')) {
            document.getElementById('opInstDiv').innerHTML = "";
            //$("#opInstDiv").html("");
            document.getElementById('opInstDiv').appendChild(div);
        }
    }

    buildCustomDataElements() {
        this.setSpecInst();
        let addedData = [];
        if (this.customDataCaptureInstView() != null) {
            this.customDataCaptureInstView().forEach(element => {
                if (addedData.includes(element.elementId)) {
                    return;
                }
                addedData.push(element.elementId);
                element.embeddedHtml = true;
                element.id = element.elementId;
                element.isRequired = element.isRequired === "T" ? true : false;
                element.mruCapable = element.mruCapable === "T" ? true : false;
                if (this.domain.sfeViewOnly() || this.recordIsViewOnly()) {
                    element.isReadOnly = true;
                } else {
                    element.isReadOnly = false;
                }
                element.isVisible = true;
                element.canDelete = false;
                element.startStampClickEventName = 'stampClickEvent';
                element.stopStampClickEventName = 'stopStampEvent';
                element.ngChangeEventName = 'customeElementDataInstUpdated';
                element.dataSourceName = 'customElementInstData';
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
                if (element.attributes &&
                                element.elementType != 'timeLapseEvent') {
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
                    this.customElementInstData[element.bindValue] = element.defaultSelectedOption;
                }
                if (element.maxLimitTc) {
                    element.minLimitTc = element.minLimitTc ? element.minLimitTc : 0;
                //this.customElementData[element.bindValue4] = element.maxLimitTc;
                }
                if (element.elementType === 'attachmentbarWithTextarea') {
                    element.attachmentSettings = this.getAttachmentSettings();
                }
                if (element.elementType === 'spcDataEntry') {
                    element.startSessionEventName = 'startSessionEvent';
                    element.viewPastResultsEventName = 'viewPastResultsEvent';
                    if (element.method == '%') {
                        element.methodDesc = this.lang().PERCENTAGE;
                    } else {
                        element.methodDesc = this.lang().FIXED_SIZE;
                    }
                    let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
                    if (element.method === '%') {
                        element.sampleQty = Math.ceil((this.domain.selectedWorkOrderData().orderQty * 100) / sampleSize);
                    } else {
                        element.sampleQty = sampleSize;
                    }
                    element.showSpcDataEntryGrid = element.showSpcDataEntryGrid || false;
                    element.spcDataEntryListContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SPC_DATA_ENTRY_LIST_CONTAINER + element.label;
                    element.spcDataEntryGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SPC_DATA_ENTRY_GENERIC_NAME + element.label;
                    element.spcDataEntryList = element.spcDataEntryList || [];
                    element.spcDataEntryListConfig = GridComponent.getGridDefaultConfig(element.spcDataEntryListContainer);
                    element.spcDataEntryCanEdit = this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
                }

                if (element.elementType === 'timeLapseEvent') {
                    if (this.isFromSfe() && this.sfeDomain.currentOperationInfo) {
                        var dataFetchParams = {
                            "businessUnit":   this.userData.businessUnit,
                            "gOperationPk":   this.sfeDomain.currentOperationInfo.operation.goperationPk,
                            "gUiElementPk":   element.guiElementsPk,
                            "opCodeRevision": this.sfeDomain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                            "workOrder":      this.sfeDomain.selectedWorkOrderData.workOrder,
                            "snsn":           this.elementIdSn,
                            "screenName":     "specificInstructions"
                        };
                        this.traceableElementTransactionsFormViewService.getTimeLapseInfoGridData(dataFetchParams).subscribe(data => {
                            // if (data.message) {
                            //     this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            //     angular.element('#sfeWarningMess').modal('show');
                            // } else {
                            //     var endTime = this.customElementData[element.bindValue];
                            //     element.dateTimeRow = data.dateTimeRow;
                            //     if (data.completionDate) {
                            //         element.dateTimeRow.completionDate =frmtDateToDate(data.completionDate);
                            //     }
                            //     this.setTimeLapseAttributeValuesToGridRows(data.gridRows, data.attribute);
                            //     if (endTime) {
                            //         this.setTimeLapseGridDuration(data.gridRows, endTime,frmtDateToDate(data.completionDate));
                            //     }
                            //     //element.infoGridData = data.gridRows || [];
                            //     this.timeLapseInfoGridDataCollection[element.elementId] = data.gridRows || [];
                            // }

                            if (data.message) {
                                this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                               showModal('#sfeInstWarningMess');
                            } else {
                                if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                                    this.domain.timeLapseOperationBatchData.set(data);
                                    this.domain.isTimeLapseElementInStep.set(true);
                                    this.domain.timeLapseElementIndex.set(this.customDataCaptureInstView().indexOf(element));
                                    this.domain.timeLapseBatchSelectGridData.set(data.timeLapseBatchSelectList);
                                    this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                                    this.updateTimeLapseView();
                                }
                            }
                        });
                    }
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
                        "opCodePk":       this.domain.currentOperationInfo().operation.goperationPk,
                        "gUiElementsFk":  element.guiElementsPk,
                        "elementId":      element.elementId,
                        "moduleName":     "SN"
                    };
                    this.currentSnCustomData[element.id] = snCustomDataCalc;
                    this.customDataCalcGridData[element.id] = lodash.cloneDeep(gridData);
                    this.currentCustomGrid[element.id] = lodash.cloneDeep(this.customDataCalcGridData[element.id]);
                    this.editCustomDataRow[element.id] = false;
                    this.numOfCustomRows[element.id] = this.currentCustomGrid[element.id].length;
                    this.customDataCalculationElements.push(element);
                    this.elementIdtoCustomElement[element.id] = this.customDataCalculationElements.length - 1;
                }
                if (element.elementType === 'recordAsset') {
                    let getAssetSpecParam = {
                        "GUiCustomRecordsPk": this.customRecordDetail.guiCustomRecordsPk,
                        "GUiElementsId":      element.elementId,
                        "screenName":         "specificInstructions",
                        "businessUnit":       this.userData.businessUnit
                    };
                    this.traceableElementTransactionsFormViewService.getGUiAssetSpecData(getAssetSpecParam).subscribe(data => {
                        if (data.message) {
                            let message = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.groupNoToAssetVal = [];
                            this.groupToRequiredAssetValMap = {};
                            if (data.assetSpecData && data.assetSpecData.length > 0) {
                                this.domain.recordAssetGroupsGridData.set(data.assetSpecData);
                            } else {
                                this.domain.recordAssetGroupsGridData.set(element.recordAssetGroupsGrid ? element.recordAssetGroupsGrid : []);
                            }
                            let subElements = [];
                            if (this.domain.recordAssetGroupsGridData() && this.domain.recordAssetGroupsGridData().length > 0) {
                                let groupNames = [];
                                let groupsToShow = [];
                                this.domain.recordAssetGroupsGridData().forEach(record => {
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
                                for (let j = 0; j < groupsToShow.length; j++) {
                                    let elem = lodash.cloneDeep(element);
                                    elem.required = groupsToShow[j].isRequired == 'T' ? true : false;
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
                                let elem = lodash.cloneDeep(element);
                                elem.required = element.required == 'T';
                                elem.label = '""';
                                subElements.push(element);
                            }
                            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(subElements);
                            element.subElements = subElements;
                        }
                    });
                    // element.ngBlurEventName = 'assetNumberLostFocus';
                    // element.ngfocusEventName = 'assetNumberGotFocus';
                    // element.maxlength = 32;
                    // element.hasValidInput = true;
                    // element.labelOrig = element.label;
                    // let label = "";
                    // let spec = '';
                    // if (element.assetInputType === "assetNumber" ) {
                    //     element.assetNumber = element.assetNumber || element.elementSpecInputValue || '';
                    //     label = this.lang().RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', element.assetNumber || '');
                    //     spec = '-an-' + element.assetNumber;
                    // } else if (element.assetInputType === 'assetFamily') {
                    //     element.assetFamily = element.assetFamily || element.elementSpecInputValue || '';
                    //     label = this.lang().RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', element.assetFamily || '');
                    //     spec = '-af-' + element.assetFamily;
                    // } else {
                    //     label = '""';
                    // }
                    // element.label = label;
                    // if (!isNaN(element.id)) {
                    //     element.id = element.id + spec;
                    // }
                }
            });
            //this.assignUILayoutDataSources(this.customDataCaptureInstView);
            let self = this;
            var fillElements = document.getElementsByClassName("customElement");
            for (var n = 0; n < fillElements.length; n++) {
                // if (fillElements[n].id != 0) { //*TODO
                //     let html = angular.element(`<span *ngFor="let element of customDataCaptureInstView | filter:{elementId:${fillElements[n].id}}"><tipqaui element="element" lang="lang()"></tipqaui>${this.extraElementArguments()}</span>`);
                //     //let element = document.getElementById(fillElements[n].id);
                //     if (isNaN(fillElements[n].id)) {
                //         html = angular.element(`<span *ngFor="let element of customDataCaptureInstView | filter:{id:'${fillElements[n].id}'}:true">
                //         <button class="btn btn-primary" *ngIf="element.toleranceValidation == 'P'" (click)="getDataSegmentSupOverrideList(element, true)">{{lang().VIEW_OVERRIDE}}</button><br>
                //         <tipqaui element="element" lang="lang()"></tipqaui>${this.extraElementArguments()}</span>`);
                //     }
                //     let element = fillElements[n];
                //     element = angular.element(element);
                //     element.append(html);
                //     html = self.$compile(html)(self.$scope);
                // }
                if (this.getElementIdFromID(fillElements[n].id) != 0) { //*TODO
                    let html = `<span *ngFor="let element of customDataCaptureInstView | filter:{elementId:${fillElements[n].id}}"><tip-qa-ui [lang]="lang()" [element]="element"></tip-qa-ui>${this.extraElementArguments()}</span>`;
                    if (isNaN(this.getElementIdFromID(fillElements[n].id))) {
                        html = `<span *ngFor="let element of customDataCaptureInstView | filter:{id:'${fillElements[n].id}'}:true">
                        <button class="btn btn-primary" *ngIf="element.toleranceValidation == 'P'" (click)="getDataSegmentSupOverrideList(element, true)">{{lang().VIEW_OVERRIDE}}</button><br>
                        <tip-qa-ui [lang]="lang()" [element]="element"></tip-qa-ui>${this.extraElementArguments()}</span>`;
                    }
                    let element = document.getElementById(fillElements[n].id);
                    element.append(html);
                }
            }
            this.domain.customElementsUpdated.set(false);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureInstView());
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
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

    getElementIdFromID(id) {
        return id && isNaN(id) ? id.split('-', 1)[0] : id;
    }

    sortCustomDataByDisplayOrder(gridData) {
        var i = 0;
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

    extraElementArguments() {
        let string = `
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
                        <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.opCollectionBatchNumber" />
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <label (focus)="helpModalListener(lang().OPERATION_CODE, 'Operation_Code', 'Operation_Code_1')" (mouseleave)="cleanHelpTimer(timer)">{{lang().OPERATION_CODE}}</label>
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <label (focus)="helpModalListener(lang().STEP_ORDER, 'Step_Order_Sub_Step_Order', 'Step_Order_Sub_Step_Order_1')" (mouseleave)="cleanHelpTimer(timer)">{{lang().STEP_ORDER}}</label>
                    </div>
                    <div class="col-sm-6">
                        <label>{{lang().SUB_DASH_STEP_ORDER}}</label>
                    </div>
                </div>
                <div class="col-sm-3">
                    <label>{{lang().SEGMENT_NAME}}</label>
                </div>
                <div class="col-sm-4">
                    <label>{{lang().COMPLETION_DATE_TIME}}</label>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.operationCode" />
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.stepOrder" />
                    </div>
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.subStepOrder" />
                    </div>
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.segmentName" />
                </div>
                <div class="col-sm-4">
                    <tip-date-field className="col-sm-12" type="datetime" [readOnly]="true" [(value)]="element.dateTimeRow.completionDate"></tip-date-field>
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
                            <tip-date-field className="col-sm-12" type="datetime" [readOnly]="!element.dateTimeRow.completionDate" [(value)]="customElementInstData[element.id]" min="1900-01-01" max="9999-12-31"></tip-date-field>
                        </div>
                        <div class="col-sm-1">
                            <button class="btn btn-default btn-sm" *ngIf="!customElementInstData[element.id]" [disabled]="isTimeLapseEndTimeStampDisabled() || !element.dateTimeRow.completionDate" (click)="element.startStampClickEvent(element)">
                                {{lang().STAMP}}
                            </button>
                            <button class="btn btn-default btn-sm" *ngIf="customElementInstData[element.id]" [disabled]="isTimeLapseEndTimeStampDisabled()" (click)="element.startStampClickEvent(element)">
                                {{lang().UN_STAMP}}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row" style="padding-top: 5px;">
                <div class='col-xs-12 col-sm-12 margin-btn-rows'>
                    <!--+ element.id-->
                    <tip-grid #sfeTimeLapseInfoDataGrid
                        [gridContainer]="sfeTimeLapseInfoGridContainer + element.id"
                        [gridConfig]="timeLapseInfoGridConfig"
                        [results]="timeLapseInfoGridDataCollection[element.id]" 
                        [stateGenericName]="sfeTimeLapseInfoGridGenericName" 
                        [lang]="lang()"
                        [gridHelper]="sfeTimeLapseInfoGridHelper"
                    >
                    </tip-grid>
                </div>
            </div>
        </div>`;
        return string;
    }

    getTimeLapseInfoGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeTimeLapseInfoGridContainer);
        gridConfig.columns = this.traceableElementTransactionsFormViewService.getTimeLapseInfoGridColumns(this.lang());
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

    setStatusTimeLapseBatchSelectList(timeLapseOperationDataList, timeLapseBatchSelectList) {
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

    updateTimeLapseView() {
        this.timeLapseInfoGridDataCollection =  {};
        this.timeLapseInfoGridConfig.set(this.getTimeLapseInfoGridConfig());
        if (this.sfeDomain.copyOfSelectedTimeLapseBatchRec) {
            this.sfeDomain.currentSelectedTimeLapseBatchRecord = lodash.cloneDeep(this.sfeDomain.copyOfSelectedTimeLapseBatchRec);
            this.sfeDomain.copyOfSelectedTimeLapseBatchRec = null;
        }
        let tempTimeLapseBatchData = null;
        if (this.sfeDomain.currentSelectedBatch() && this.sfeDomain.currentSelectedBatch().batchNumber) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData().timeLapseOperationDataList.find(x => x.batchNumber === this.sfeDomain.currentSelectedBatch().batchNumber);
        }
        if (!tempTimeLapseBatchData) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData().timeLapseOperationDataList[0];
        }
        const customDataView = this.customDataCaptureInstView();
        customDataView[this.domain.timeLapseElementIndex()].dateTimeRow = tempTimeLapseBatchData.dateTimeRow;
        if (tempTimeLapseBatchData.completionDate) {
            customDataView[this.domain.timeLapseElementIndex()].dateTimeRow.completionDate = frmtDateToDate(tempTimeLapseBatchData.completionDate);
        }
        if (this.sfeDomain.currentSelectedTimeLapseBatchRecord) {
            customDataView[this.domain.timeLapseElementIndex()].dateTimeRow.opCollectionBatchNumber = this.sfeDomain.currentSelectedTimeLapseBatchRecord.batchNumber;
            customDataView[this.domain.timeLapseElementIndex()].dateTimeRow.completionDate = frmtDateToDate(this.sfeDomain.currentSelectedTimeLapseBatchRecord.startDateTime);
            this.sfeDomain.currentSelectedBatch().quantity = this.sfeDomain.currentSelectedTimeLapseBatchRecord.quantity;
            this.sfeDomain.currentSelectedTimeLapseBatchRecord = null;
        }
        this.setTimeLapseAttributeValuesToGridRows(tempTimeLapseBatchData.gridRows, this.domain.timeLapseOperationBatchData().attribute);
        this.timeLapseInfoGridDataCollection[customDataView[this.domain.timeLapseElementIndex()].elementId] = [];

        //if same operation code and same time lapse segment combination being used in multiple instructions, then there will be multiple
        //opTimeLapseData record which needs to be filtered out
        if (tempTimeLapseBatchData.gridRows) {
            let timeLapseGridRow = tempTimeLapseBatchData.gridRows.find(record => record.stepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder
                && record.subStepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub
                && (this.isNullOrEmpty(record.batchNumber) || record.batchNumber == this.domain.currentSelectedBatch().batchNumber));
            if (!this.objectIsEmpty(timeLapseGridRow)) {
                this.timeLapseInfoGridDataCollection[customDataView[this.domain.timeLapseElementIndex()].elementId].push(timeLapseGridRow);
            }
        }
        //After rendering time lapse element, need to populate fields with already saved data value
        if (this.sfeDomain.customElementsInstDataFromDb && this.sfeDomain.currentSelectedBatch
            && this.sfeDomain.currentSelectedBatch().batchNumber && this.customElementInstData) {
            let timeLapseDataSavedValue = this.sfeDomain.customElementsInstDataFromDb.find(item => item.elementId == customDataView[this.domain.timeLapseElementIndex()].elementId && item.batchNumber == this.sfeDomain.currentSelectedBatch().batchNumber);
            if (timeLapseDataSavedValue) {
                this.populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, customDataView[this.domain.timeLapseElementIndex()], this.customElementInstData);
            }
        }
    }

    populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, timeLapseElement, savedDataObject) {
        var endDate = frmtDateToDate(timeLapseDataSavedValue.dateValue);
        savedDataObject[timeLapseDataSavedValue.elementId] = endDate;
        if (timeLapseElement.dateTimeRow && timeLapseElement.dateTimeRow.completionDate) {
            this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[timeLapseDataSavedValue.elementId], endDate, timeLapseElement.dateTimeRow.completionDate);
        }
    }

    getTimeLapseDuration (endTime, completionDate) {
        if (endTime != null && completionDate != null) {
            return Math.round((endTime - completionDate) / (1000 * 60));
        }
        return null;
    }

    setTimeLapseGridDuration(gridData, endTime, completionDate) {
        var duration = this.getTimeLapseDuration(endTime, completionDate);
        if (duration !== null && duration < 1) {
            duration = 1;
        }
        gridData.forEach(row => {
            row.duration = duration;
        });
    }

    setTimeLapseAttributeValuesToGridRows(list, eventAttribute) {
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

    getMinStepSn(groupManagementInfo) {
        let stepSn = this.objectIsEmpty(groupManagementInfo) ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn : groupManagementInfo.stepSn;
        if (stepSn) {
            let params: MinStepSnRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "stepSn":       !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepSn : this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn
            };
            return this.traceableElementTransactionsFormViewService.getMinStepSn(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    return data.stepSn;
                }
            });
        }
    }

    getSavedElementsInstData(snTransHistSn) {
        let elementIdList = [];
        const customDataView = this.customDataCaptureInstView();
        if (customDataView) {
            for (let key in customDataView) {
                if (customDataView[key] && customDataView[key].elementId) {
                    elementIdList.push(customDataView[key].elementId);
                }
            }
        }

        if ((this.isFromSfe() && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn)
        || (!this.isFromSfe() && this.record.operationStepSn)) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "stepSn":       this.isFromSfe() ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn : this.record.operationStepSn
            };
            return this.traceableElementTransactionsFormViewService.getMinStepSn(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    showModal('#sfeWarningMess')
                } else {
                    this.elementIdSn = data.stepSn;
                    return this.getSavedElementsInstDataByMinStepSn(data.stepSn, elementIdList, snTransHistSn); // ModuleSn
                }
            });
        } else {
            this.setSpecInst();
        }
    }

    getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn) {
        if (minStepSn) {
            let params = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    "specificInstructions"
            };
            return this.traceableElementTransactionsFormViewService.getSavedCustomElementDataForSn(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    showModal('#sfeInstWarningMess');
                } else {
                    if (data.customElementsData) {
                        // this.customDataCaptureInstView = data.customElementsData;
                        if (data.assetCustomData && data.assetCustomData.length > 0) {
                            this.domain.recordAssetSavedData.set(data.assetCustomData);
                        }
                        this.customElementInstData = {};
                        this.buildCustomDataElements();
                        this.updateInstView(data.customElementsData);
                        //this.updateInstView(this.instructionData.instructionData[this.currentIndex].customElementsData);
                    } else {
                        this.setSpecInst();
                    }
                }
            });
        }
    }

    getItemType (partNumber) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableElementTransactionsFormViewService.getItemMaster(params).subscribe(data => {
                if (data.itemMaster) {
                    this.record.itemType = data.itemMaster.itemType;
                }
            });
        }
    }

    updateInstView(dataFromDb) {
        // this.customElementInstData = {};
        const customDataView = this.customDataCaptureInstView();
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < customDataView.length; j++) {
                    if (dataFromDb[i].elementId == customDataView[j].elementId) { //Do this only for operation level elements
                        switch (customDataView[j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            }
                            case 'textarea':
                            case 'attachmentbarWithTextarea': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        customDataView[j].memoTextOriginal = lodash.cloneDeep(this.customElementInstData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementInstData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    customDataView[j].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            }
                            case 'spcDataEntry': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        customDataView[j].memoTextOriginal = lodash.cloneDeep(this.customElementInstData[dataFromDb[i].elementId]);
                                        let fields = JSON.parse(data.text);
                                        customDataView[j].showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
                                        customDataView[j].spcDataEntryList = fields.spcDataEntryList || [];
                                    });
                                }
                                break;
                            }
                            case 'number': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            }
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp': {
                                this.customElementInstData[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            }
                            case 'timeControlled': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementInstData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'oven'] = dataFromDb[i].textValue;
                                if (dataFromDb[i].startTime) {
                                    //this.loadAssociatedMaterialAllocationRecords(dataFromDb[i].elementId); //TODO
                                }
                                break;
                            }
                            case 'timeLapseEvent': {
                                var endDate = frmtDateToDate(dataFromDb[i].dateValue);
                                this.customElementInstData[dataFromDb[i].elementId] = endDate;
                                if (customDataView[i].dateTimeRow && customDataView[i].dateTimeRow.completionDate) {
                                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[dataFromDb[i].elementId], endDate, customDataView[i].dateTimeRow.completionDate);
                                }
                                break;
                            }
                            case 'customDataCalculation': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCalculationElements[this.elementIdtoCustomElement[dataFromDb[i].elementId]].gridGenerated = true;
                                break;
                            }
                            case 'recordAsset': {
                                if (this.domain.recordAssetSavedData() && this.domain.recordAssetSavedData().length > 0) {
                                    let recordAssetSavedData = this.domain.recordAssetSavedData().filter(record => record.snCustomDataPk == dataFromDb[i].snCustomDataPk);
                                    if (recordAssetSavedData) {
                                        recordAssetSavedData.forEach(row => {
                                            let key = this.formKeyForRecordAssetDataSegment(dataFromDb[i].elementId, row.groupNo);
                                            this.customElementInstData[key] = row.assetValue;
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
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureInstView());

        super.setScreenViewOnly([ this.customDataCaptureInstView() ]);

        // this.customDataCalcIndex = 0;
        // this.customDataCalc();
    }

    getMemoTextByMtsn(mtsn: number) {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType": 'SN',
            "rStatus": 'A',
            "mtsn": mtsn
        };
        return firstValueFrom(this.traceableElementTransactionsFormViewService.getMemoText(params)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    setEditorConfigCommHist() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        const snCommentsHistContainerRef = this.snCommentsHistContainer();
        if (snCommentsHistContainerRef) {
            setHtmlConfigToComponent(snCommentsHistContainerRef, editorConfig);
        }
    }

    generateNcStart(record) {
        let propertyMap: Map<string, string> = new Map( [
            ["modLinkSn",     "snsn"],
            ["workOrder",    "workOrder"],
            ["ncPn",          "partNumber"],
            ["ncPnRev",      "inspectPartRevision"],
            ["operationCode", "operation"],
            ["stepOrder",    "stepOrder"],
            ["stepOrderSub", "stepOrderSub"],
            ["ncLotQty",      "1"],
            ["ncQtyNc",     "1"],
            ["ncQtyInsp",     "0"]
        ]);

        let evaluations = [];
        if (evaluations.length == 0) {
            evaluations.push({
                "letter":     'A',
                "defectCode": "",
                "ncDesc":     ""
            });
        }
        if (evaluations.length == 1) {
            evaluations[0].letter = 'A';
            evaluations[0].defectCode = record.defectnum ? record.defectnum : "";
            evaluations[0].defectQty = record.defectQty ? record.defectQty : null;
        }

        let serialList: SerialListType = [];
        serialList.push({"sn": record.serialnum});

        let params: LinkedNcCreationParams = {
            "parentRecord":                record, //Object from where you want to copy data to NC identification
            "parentLines":                 evaluations, //Object(s) from where you want to copy data to NC Discrepancy
            "propertyMap":                 propertyMap, //Map which map properties of two module
            "currentModule":               'SN', //Module in which you are currently in
            //letterFieldName: 'ncLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect":           false, //If you want to create CA using multiple letter then true, else false
            "defaultLine":                 evaluations[0], //allowLetterSelect is false than set the current line as default lines
            "serialList":                  record.serialnum ? serialList : null,
            "ncDataField":                 'ncsn', //ncsn or ncnumber in defaultLine/serialList
            "isSerialized":                record.serialnum ? true : false,
            "lotControlled":               false,
            "selectLinesNotSerialNumbers": true,
            "screenName":                  "TRACEABLE_ELEMENT_TRANSACTIONS",
            "isFromSfe":                   this.isFromSfe()
        };
        setTimeout(() => {
            this.linkedNcCreationPrompt.loadComponent()
                .then(element => element.openLinkedNcCreationPrompt(params))
        }, 0);
    }

    updateRecordAndSave(ncsn) {
        this.record.ncsn = ncsn;
        this.domain.currentSelectedRecord.set(lodash.cloneDeep(this.record));
        this.domain.dispatchEvent('UPDATE_RECORD_AND_SAVE');
    }

    getToolNumEntry() {
        return {
            "toolNumDesc":        "",
            "toolNum":            "",
            "toolBeingValidated": false
        };
    }

    shopData() {
        if (this.record && (this.record.workOrder || this.record.partNumber)) {
            let params: SFEToolUsageRequestDTO = {
                "operationCode": this.record.operation ? this.record.operation : null,
                "stepOrder":     this.record.stepOrder ? this.record.stepOrder : null,
                "stepOrderSub":  this.record.stepOrderSub ? this.record.stepOrderSub : null,
                "partNumber":    this.record.partNumber ? this.record.partNumber : null,
                "workOrder":     this.record.workOrder,
                "businessUnit":  this.userData.businessUnit
            };
            this.traceableElementTransactionsFormViewService.getShopRecordToolsData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        showModal("#assetUsageModal");
                        if (data.sfeToolUsage) {
                            this.shopToolsGridData.set(data.sfeToolUsage);
                            // this.domain.setSnSetup(data.data.snSetup);
                        } else {
                            this.shopToolsGridData.set([]);
                        }
                        this.shopToolsGridConfig.set(this.getShopToolsGridConfig());
                    }
                });
        } else {
            showModal("#assetUsageModal");
            this.shopToolsGridData.set([]);
            this.shopToolsGridConfig.set(this.getShopToolsGridConfig());
        }
    }

    getShopToolsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.shopToolsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.traceableElementTransactionsFormViewService.getShopDataCollectionGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        return gridConfig;
    }

    addTool() { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            this.validateAndSaveToolNumberEntry();
        }
    }

    validateAndSaveToolNumberEntry() {
        //Check for duplicate entry for this operation.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData(), this.domain.snSetupObj().gageValidate).subscribe(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = validation.message;
                if (validation.askToContinue) {
                    this.modalYesEvent = this.saveToolNumEntered;
                    showModal('#warningMessYesNo');
                } else {
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered(this.toolNumEntry, this.shopToolsGridData());
            }
        });
    }

    validateToolNumber(toolNum, toolUsage, gageValidate) {
        let validation: any = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum);
        });
        if (dupExits) {
            validation.validated = false;
            validation.message = "The Tool " + toolNum + ", has already been entered.";
            validation.askToContinue = false;
            validation.toolNumDesc = "";
            return of(validation);
        } 
        return this.doToolValidation(toolNum, gageValidate).pipe(map(result => result));
    }

    saveToolNumEntered(toolNumEntry, shopToolsGridData) {
        //add tool to grid.
        let newTool:SFEToolUsageDTO = {
            "moduleSn":        0,
            "module":          "SN",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        null,
            "businessUnit":    this.userData.businessUnit,
            "partNumber":      this.record.partNumber ? this.record.partNumber : null,
            "workOrder":       this.record.workOrder ? this.record.workOrder : null,
            "operation":       this.record.operation ? this.record.operation : null,
            "stepOrder":       this.record.stepOrder ? this.record.stepOrder : null,
            "stepOrderSub":    this.record.stepOrderSub ? this.record.stepOrderSub : null,
            "gtMasterUsagePk": 0
        };
        //Save to database
        return this.saveTool(newTool).pipe(
            map((result: any) => {
                if (result.sfeToolUsageDTO) {
                    shopToolsGridData.push(result.sfeToolUsageDTO);
                }
                return result;
            })
        ).subscribe(() => {
            //angular.element('#shopToolsGridContainer').dxDataGrid('instance').refresh();
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
            this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
            this.toolNumEntry.toolNumDesc = "";
        });
    }

    doToolValidation(toolNum: string, gageValidate: string) {
        //call server to validate tool and skill.
        return this.traceableElementTransactionsFormViewService.validateToolNumber(toolNum, gageValidate).pipe(map(result => {
            return { "validated": result.validated, "message": result.message, "askToContinue": result.askToContinue, "toolNumDesc": result.toolNumDesc };
        }));
    }

    saveTool(sfeToolUsageRec: SFEToolUsageDTO) {
        return this.traceableElementTransactionsFormViewService.sfeSaveTool(sfeToolUsageRec).pipe(map(result => result));
    }

    deleteTool() {
        const shopToolsGridRef = this.shopToolsDataGrid();
        if (!shopToolsGridRef) return;

        let dataGrid = shopToolsGridRef.getGridInstance();
        let rows = dataGrid.getSelectedRowKeys();
        let toolRow = rows[0];
        if (toolRow) {
            this.deleteToolData(toolRow.toolNum, this.shopToolsGridData());
        }
    }

    deleteToolData(toolNum, shopToolsGridData) {
        let index = -1;
        for (let i = 0; (i < shopToolsGridData.length) && (index == -1); i++) {
            if (shopToolsGridData[i].toolNum === toolNum) {
                index = i;
            }
        }

        if (index > -1) {
            let params: SFEToolUsageDTO = {
                "toolNum":      shopToolsGridData[index].toolNum,
                "operation":    this.record.operation ? this.record.operation : null,
                "stepOrder":    this.record.stepOrder ? this.record.stepOrder : null,
                "stepOrderSub": this.record.stepOrderSub ? this.record.stepOrderSub : null,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableElementTransactionsFormViewService.sfeDeleteTool(params).subscribe(result => result); //Delete from database.
            shopToolsGridData.splice(index, 1); //Delete tool from tool storage array.
        }
    }

    modalContinue() {
        hideModal('#warningMessYesNo');
        this.modalYesEvent(this.toolNumEntry, this.shopToolsGridData);
        this.modalYesEvent = null;
    }

    warningMessOkClick() {
        let action = this.warningMessOkEvent;
        this.warningMessOkEvent = null;
        if (action) {
            action();
        }
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    formKeyForRecordAssetDataSegment(elementId, groupNo) {
        let key = {
            "elementId": elementId,
            "groupNo":   groupNo
        };
        return JSON.stringify(key);
    }

    setHasCustomElementData(moduleFk, moduleRev, moduleName) {
        this.domain.hasCustomElement.set({
            "moduleFk":   moduleFk,
            "moduleRev":  moduleRev,
            "moduleName": moduleName
        });
    }

    openNextWorkCenterFindFormModal() {
        this.nextWorkCenterFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }
    nextWorkCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent) {
        if (selectedListRow) {
            this.record.nextWorkCenter = selectedListRow[0].workCenter;
            this.domain.recordIsEdited();
        }
    }
}

