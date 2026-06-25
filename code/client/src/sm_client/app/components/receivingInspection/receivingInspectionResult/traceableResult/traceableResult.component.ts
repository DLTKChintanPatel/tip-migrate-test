import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import $log from 'hlog';
import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, signal, viewChild, effect } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { RIResultController } from "../RIResultController";
import { TraceableResultService } from "./traceableResult.service";
import { ReceivingInspectionService } from "../../receivingInspection.service";
import { ReceivingInspectionProcessDomain } from "../../receivingInspectionProcess.domain";
import { ReceivingInspectionDomainEventTypes } from "../../receivingInspection.domain";
import { RiParametersDomain } from "../../../riAdministration/riParameters/riParameters.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { AppEvent } from "src/sm_client/app/appEvent/event.class";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { RITransactSplitRequestDTO } from "src/sm_client/app/common/dataservice/dto/rITransactSplitRequestDTO.model";
import { RiTransactDTO } from 'src/sm_client/app/common/dataservice/dto/riTransactDTO.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { getSnFromNumber } from 'src/sm_client/app/utils/stringUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { RiFirstArticleTransact } from 'src/sm_client/app/common/dataservice/domain/riFirstArticleTransact.model';
import lodash from 'lodash';
import { RITraceability } from '../../receivingInspectionModals/RITraceability/RITraceability.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { RiTransact } from 'src/sm_client/app/common/dataservice/domain/riTransact.model';
import { RiAuditTrail, RiAuditTrailModalParams } from '../../receivingInspectionModals/RiAuditTrail/RiAuditTrail.component';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { SnPwadmin } from 'src/sm_client/app/common/dataservice/domain/snPwadmin.model';
import { UpperLowerPartRevRequestDTO } from 'src/sm_client/app/common/dataservice/dto/upperLowerPartRevRequestDTO.model';
import { SnBomUpper } from 'src/sm_client/app/common/dataservice/domain/snBomUpper.model';
import { SnSetupDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupDTO.model';
import { UserSettingsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/userSettingsRequestDTO.model';
import { TcCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcCreateRequestDTO.model';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { RiLabel } from '../../receivingInspectionModals/riLabel/riLabel.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import Query from "devextreme/data/query";
import { RiNcHistory } from '../../receivingInspectionModals/RiNcHistory/RiNcHistory.component';
import { TipUidFormComponent } from 'src/sm_client/app/components/common/uidForm/tipUidForm.component';
import { MemoTextFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.component';
import { TipQaUiLabelComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.component';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { getCircularReplacer } from 'src/sm_client/app/utils/tipUtils';
import { SpcPastResultsDetailsStandaloneComponent, StandaloneSpcPastResultDetailParams } from '../../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipLinkedNcCreationPromptComponent } from '../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { TipValidationTypeInfoComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';

@Component({
    selector: 'traceable-result',
    templateUrl: './traceableResult.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipZoomMemoFormComponent,
        TipQaUiLabelComponent,
        TipUiSortableComponent,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        TipValidationTypeInfoComponent,
        OperationFindFormComponent,
        LocationFindFormComponent,
        MemoTextFindFormComponent,
        TipUidFormComponent,
        DataSegmentFindFormComponent,
        TipInfoDrilldownComponent,
        TipLinkedNcCreationPromptComponent,
        RiNcHistory,
        RiLabel,
        RITraceability,
        SpcPastResultsDetailsStandaloneComponent
    ]
})
export class TraceableResult extends RIResultController implements OnInit, OnDestroy, AfterViewInit {
    refreshDataSource = signal<number>(0);
    uidEnabled: boolean;
    RITraceableResultGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    RITraceableResultGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    riFaiCompleteGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    RITraceableResultGridConfig: TipGridConfig<RiTransactDTO>;
    riFaiCompleteGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    traceGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    traceGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    assignGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    assignGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;

    riTraceabilityModal = new LazyLoadedChildHelper<RITraceability>();
    snPwadmin: SnPwadmin;
    selectBOMPartRevContainer: GRID_CONTAINERS_GENERIC_NAMES;
    selectBOMPartRev: GRID_CONTAINERS_GENERIC_NAMES;
    splitQty: number;
    RITraceableResultGridHelper: GridHelper;
    riTraceableResultGridDataSource: TipGridDataSource<RiTransactDTO>;
    canCreateConfig: boolean;
    inspectionRemarksLabelElement: TipQaUiElement = {};
    inspectionApprovedLabelElement: TipQaUiElement = {};
    approvedByLabelElement: TipQaUiElement = {};
    dateApprovedLabelElement: TipQaUiElement = {};
    riFaiCompleteGridConfig: TipGridConfig<RiFirstArticleTransact>;
    assignGridData: RiFirstArticleTransact[];
    traceGridData: RiTransactDTO[];
    traceGridConfig: TipGridConfig<RiFirstArticleTransact>;
    assignGridConfig: TipGridConfig<RiFirstArticleTransact>;
    configurationPartRev: string;
    snBOMUpperList: SnBomUpper[];
    BOMPartRevRowSelectedData: SnBomUpper;
    multipleTCBom: boolean = false;
    bomPartRevGridConfig: TipGridConfig<SnBomUpper>;
    snSetup: SnSetupDTO;
    inspectionViewOnly: boolean = false;
    tccTopView = signal<TipQaUiElement[]>([]);
    tccMiddleView = signal<TipQaUiElement[]>([]);
    tccBottomView = signal<TipQaUiElement[]>([]);
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    createConfigRowsData: RiTransactDTO[];
    tccData: TcCreateRequestDTO;
    defaultOperationWarningMessage: string;
    enableDefaultOperationCodeForNewTC: boolean;
    promptWhenSNAssignTCCreateIsInited: boolean;
    partRevWarningMessage: string;
    onlyCreateSNUpper: boolean;
    defaultOperationCode: string;
    bomPartRevExits: boolean;
    skipOperationCodeValidation: boolean;
    skipBomUpperLevelValidation: boolean;
    operationCodeField: boolean;
    NO_TRACEABLE_BOM_FOR_PN: boolean;
    failedSerialList: string[];
    serialNumberValidationFailed: boolean;
    sortableOptionsRIDrawer: any;
    sortableOptionsCriticalView: any;
    sortableOptionsQualityView: any;
    riTraceabilityModalSignal = viewChild(RITraceability);
    riAuditTrailModal = new LazyLoadedChildHelper<RiAuditTrail>();
    riAuditTrailModalSignal = viewChild(RiAuditTrail);
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormSignal = viewChild(OperationFindFormComponent);
    RiLabelModal = new LazyLoadedChildHelper<RiLabel>();
    RiLabelModalSignal = viewChild(RiLabel);
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormSignal = viewChild(LocationFindFormComponent);
    uidForm = new LazyLoadedChildHelper<TipUidFormComponent>();
    uidFormSignal = viewChild(TipUidFormComponent);
    riNcHistoryModalSignal = viewChild(RiNcHistory);
    memoTextFindFormSignal = viewChild(MemoTextFindFormComponent);
    spcResultDetailsComponent = new LazyLoadedChildHelper<SpcPastResultsDetailsStandaloneComponent>();
    spcResultDetailsComponentSignal = viewChild(SpcPastResultsDetailsStandaloneComponent);
    infoDrillDownSignal = viewChild(TipInfoDrilldownComponent);
    linkedNcCreationPromptSignal = viewChild(TipLinkedNcCreationPromptComponent);
    zoomMemo = new LazyLoadedChildHelper<TipZoomMemoFormComponent>();
    zoomMemoSignal = viewChild(TipZoomMemoFormComponent);
    resultsCommentsTextEditor = viewChild.required<DxHtmlEditorComponent>("resultsCommentsTextEditor");
    scopeFaiCommentsTextEditor = viewChild.required<DxHtmlEditorComponent>("scopeFaiCommentsTextEditor");
    traceableResultDataGrid = viewChild.required<GridComponent>("RiTraceableResultDataGrid");
    traceDataGrid = viewChild.required<GridComponent>("traceDataGrid");
    assignDataGrid = viewChild.required<GridComponent>("assignDataGrid");
    bomPartRevDataGrid = viewChild.required<GridComponent>("bomPartRevDataGrid");
    riTraceableSplitModal = viewChild.required<ElementRef>('riTraceableSplitModal');
    assignTraceabilityModal = viewChild.required<ElementRef>('assignTraceabilityModal');
    sfeSnCreateConfigModal = viewChild.required<ElementRef>('sfeSnCreateConfigModal');
    bomPartRevisionModal = viewChild.required<ElementRef>('bomPartRevisionModal');
    moduleType:string= "appliesToRiResult";
    dataSegmentFindFormSignal = viewChild(DataSegmentFindFormComponent);

    constructor ( public traceableResultService: TraceableResultService, public receivingInspectionService: ReceivingInspectionService,
        public receivingInspectionDomain: ReceivingInspectionProcessDomain, public riParametersDomain: RiParametersDomain,
        notificationService: NotificationService, public tipSharedService: TipSharedService, router: Router) {
        super(receivingInspectionService, receivingInspectionDomain, riParametersDomain, notificationService, tipSharedService, router);
        this.name = "traceableResultRI";
        this.domain.updateRiSetup = this.updateRITraceResult.bind(this);

        // Setup effect() blocks for LazyLoadedChildHelper components
        effect(() => {
            const element = this.riTraceabilityModalSignal();
            if (element) {
                this.riTraceabilityModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riAuditTrailModalSignal();
            if (element) {
                this.riAuditTrailModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.operationFindFormSignal();
            if (element) {
                this.operationFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.RiLabelModalSignal();
            if (element) {
                this.RiLabelModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.locationFindFormSignal();
            if (element) {
                this.locationFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.uidFormSignal();
            if (element) {
                this.uidForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riNcHistoryModalSignal();
            if (element) {
                this.riNcHistoryModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.memoTextFindFormSignal();
            if (element) {
                this.memoTextFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.spcResultDetailsComponentSignal();
            if (element) {
                this.spcResultDetailsComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.infoDrillDownSignal();
            if (element) {
                this.infoDrillDown.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.linkedNcCreationPromptSignal();
            if (element) {
                this.linkedNcCreationPrompt.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.zoomMemoSignal();
            if (element) {
                this.zoomMemo.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.dataSegmentFindFormSignal();
            if (element) {
                this.dataSegmentFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.ngOnInit();
        this.uidEnabled = false;
        this.RITraceableResultGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_TRACEABLE_RESULT_LIST_GRID_CONTAINER;
        this.RITraceableResultGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_TRACEABLE_RESULT_LIST_GENERIC_NAME;
        this.riFaiCompleteGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_COMPLETE_SERIAL_GRID_CONTAINER;
        this.riFaiCompleteGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_COMPLETE_SERIAL_GRID_GENERIC_NAME;
        this.traceGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_COMP_TRACE_GRID_CONTAINER;
        this.traceGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_COMP_TRACE_GRID_GENERIC_NAME;
        this.assignGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_COMP_ASSIGNED__GRID_CONTAINER;
        this.assignGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_COMP_ASSIGNED__GRID_GENERIC_NAME;

        this.loadGridData = this.loadGridDataLocal.bind(this);
        this.updateGrid = this.updateGridLocal.bind(this);
        this.getUILayoutView = this.getUILayoutViewLocal.bind(this);
        this.defaultUiFields = this.defaultUiFieldsLocal.bind(this);
        this.initializeFaiCompleteGrid = this.initializeFaiCompleteGridLocal.bind(this);
        this.getSelectedMrbSerials = this.getSelectedMrbSerialsLocal.bind(this);
        this.initUISortingOptions = this.initUISortingOptionsLocal.bind(this);
        this.setRIResultScreenViewOnly = this.setScreenViewOnly.bind(this);
        this.clearQuantities = this.clearTraceableResultQuantities.bind(this);
        this.riFirstArticle = {};
        this.criticalView.set([]);
        this.quantityView.set([]);
        if (!this.domain.modifiedRiIdentRec) {
            this.domain.modifiedRiIdentRec = {};
        }
        if (!this.domain.modifiedRiIdentRec.riRecord) {
            this.domain.modifiedRiIdentRec.riRecord = {};
        }

        this.subscribeToEventQueueService(this.domain, 'ADD_RI_DATA_SEGMENT', () => {
            this.updateRITraceResult();
        });
        this.subscribeToEventQueueService(this.domain, 'RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            this.loadGridDataLocal();
        });

        this.subscribeToEventQueueService(this.riParametersDomain, 'RI_SETUP_LOADED', (event: AppEvent<ReceivingInspectionDomainEventTypes | "RI_SETUP_LOADED", any>) => {
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            if (event.payload) {
                this.saveConfiguration();
            } else {
                this.loadRIResultUILayout();
            }
        });
        this.subscribeToEventQueueService(this.riParametersDomain, 'CANCEL_RI_PARAMETERS_CHANGES', () => {
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.loadRIResultUILayout();
        });
        this.subscribeToEventQueueService(this.riParametersDomain, 'CREATE_RI_PARAMETER_REVISION', () => {
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.loadRIResultUILayout();
        });
        this.subscribeToEventQueueService(this.riParametersDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.loadGridDataLocal();
            this.loadData();
            this.setAccess();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {

        this.getSnSetup(); // Added from IP Inspect Result
        this.getPwadmin(); // Added from IP Inspect Result
        this.initGrids(); // Added from IP Inspect Result
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.setLanguageFromUiConfiguration();
        }
        this.getRIResultAttachmentSettings();
        if (this.tipSharedService.navigationService.getCurrentParams().ncsn > 0 && this.tipSharedService.stateInfoService.getPreviousState().includes("/app/nonconformance")) {
            this.initializeRiIdentificationFields().then(() => {
                this.loadGridDataLocal();
                this.loadData();
                this.setAccess();
            });
        } else if(this.tipSharedService.navigationService.getCurrentParams().reload) {
            this.loadGridDataLocal();
            this.loadData();
            this.setAccess();
        } else if(!objectIsEmpty(this.domain.currentSelectedRI)) {
            this.loadGridDataLocal();
            this.loadData();
            this.setAccess();
        } else {
            this.loadGridDataLocal();
        }
        this.loadRIResultUILayout();

        this.RITraceableResultGridHelper = new GridHelper(this.angularDataService, this.RITraceableResultGridContainer, this.RITraceableResultGenericName, this.traceableResultDataGrid().getGridInstance());
        this.riTraceableResultGridDataSource = new TipGridDataSource(
            this.domain.getOriginalRiTraceableResultList.bind(this.domain),
            this.domain.getCurrentRiTraceableResultList.bind(this.domain),
            this.domain.getcurrentRiTraceableResultRecord.bind(this.domain),
            this.domain.getCurrentRiTraceableResultIndex.bind(this.domain),
            this.domain.setCurrentRiTraceableResultList.bind(this.domain),
            this.domain.setcurrentRiTraceableResultRecord.bind(this.domain),
            this.domain.setCurrentRiTraceableResultIndex.bind(this.domain)
        );
        this.RITraceableResultGridConfig = this.getListGridConfig();
        this.getEditorConfigForResult();
        this.getEditorConfigForScopeFai();
        if (!this.domain.modifiedRiIdentRec.riRecord) {
            this.domain.modifiedRiIdentRec.riRecord = {};
        }

        this.RiResultControllerFunctionalities();

        if (this.tipSharedService.navigationService.getCurrentParams().ncsn > 0
            && this.tipSharedService.stateInfoService.getPreviousState().includes("/app/nonconformance")
            && this.tipSharedService.navigationService.getCurrentParams().isHistoryModalOpen) {
            this.openRiNcHistoryModal();
        }
    }

    clearTraceableResultQuantities() {
        // No Action Needed as per original impelmentation
    }


    cancelChanges() {
        this.domain.currentRiTraceableResultRecord = {};
        this.domain.currentRITraceableResultIndex = 0;
    }

    loadGridDataLocal() {
        this.domain.currentRITraceableResultList = this.domain.modifiedRiIdentRec ? this.domain.modifiedRiIdentRec.transactList : [];
        this.domain.originalRiTraceableResultList = lodash.cloneDeep(this.domain.currentRITraceableResultList ? this.domain.currentRITraceableResultList : []);
        this.traceableResultDataGrid().getGridInstance().refresh();
    }

    canSplit() {
        if (this.domain.currentRiTraceableResultRecord && this.domain.currentRiTraceableResultRecord.action == 'O'
            && this.domain.currentRiTraceableResultRecord.qtySn > 1 && !this.domain.recordIsEdited) {
            return true;
        } else {
            return false;
        }
    }

    openSplit() {
        this.splitQty = 0;
        showModal(this.riTraceableSplitModal().nativeElement);
    }

    doSplit() {
        // validate
        if (this.splitQty >= this.domain.currentRiTraceableResultRecord.qtySn) {
            let msg = this.lang().TRACEABLE_SPLIT_ERR;
            msg = msg.replace("%1%", this.domain.currentRiTraceableResultRecord.qtySn);
            this.tipSharedService.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        hideModal(this.riTraceableSplitModal().nativeElement);
        if (!this.splitQty) {
            return;
        }
        let params: RITransactSplitRequestDTO = {
            risn:           this.domain.currentSelectedRI.risn,
            businessUnit:   this.userData.businessUnit,
            sourceTransact: this.domain.currentRiTraceableResultRecord,
            splitAmount:    this.splitQty};
        this.traceableResultService.splitRiTransact(params).subscribe(data => {
            $log.info("splitRiTransact result: ", data);
            if (data.message) {
                let msg = this.getVariMessage(data.message);
                msg = msg.replace("%1%", this.domain.currentRiTraceableResultRecord.qtySn + "");
                this.tipSharedService.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.modifiedRiIdentRec.transactList = data.transactList;
                this.domain.originalRiTraceableResultList = this.domain.modifiedRiIdentRec.transactList;
                this.domain.currentRITraceableResultList = data.transactList;
                this.traceableResultDataGrid().getGridInstance().deselectAll();
                this.traceableResultDataGrid().getGridInstance().refresh();
            }
        });
    }

    changeSelectedRow() {
        this.traceableResultDataGrid().getGridInstance().selectRows([this.domain.currentRiTraceableResultRecord], false);
    }

    enableTraceFieldsToEdit() {
        return (this.domain.riPwAdmin.editClosedSerial == 'T' && (this.domain.modifiedRiIdentRec &&
            this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspStatus == 'C'));
    }

    updateGridLocal() {
        let dataGrid = this.traceableResultDataGrid().getGridInstance();
        let enableTraceFields = this.enableTraceFieldsToEdit();
        dataGrid.beginUpdate();
        let columns = [ 'lotCode', 'dateCode', 'heatCode', 'traceCode', 'shelfLifeExpire' ];
        for (let column of columns) {
            dataGrid.columnOption(column, 'allowEditing', enableTraceFields);
            dataGrid.columnOption(column, 'cssClass', enableTraceFields ? '' : 'readonly');
        }
        dataGrid.endUpdate();
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<RiTransactDTO>(this.RITraceableResultGridContainer);
        gridConfig.columns = this.traceableResultService.getListGridColumns(this.lang(), this.enableTraceFieldsToEdit(), this.domain.riSetup);
        gridConfig.editing = {
            'mode':             'cell',
            'allowUpdating':    true
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            e.component.beginUpdate();

            this.riTraceableResultGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.riTraceableResultGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentRiTraceableResultRecord = e.data;
                this.domain.currentRITraceableResultIndex = this.domain.originalRiTraceableResultList.indexOf(e.data);
                this.changeSelectedRow();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.updateUidEnabled();
            this.canCreateConfig = this.canCreateConfiguration(e.selectedRowsData);
        };

        gridConfig.onEditorPreparing = (e) => {
            if (!e.row || e.row.rowType != 'data') {
                return;
            }
            if (e.dataField == "heatCode") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.row.data.heatCode = args.value;
                    this.valueChanged();
                };
            }
            if (e.dataField == "lotCode") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.row.data.lotCode = args.value;
                    this.valueChanged();
                };
            }
            if (e.dataField == "dateCode") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.row.data.dateCode = args.value;
                    this.valueChanged();
                };
            }
            if (e.dataField == "traceCode") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.row.data.traceCode = args.value;
                    this.valueChanged();
                };
            }
            if (e.dataField == "shelfLifeExpire") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.row.data.shelfLifeExpire = args.value;
                    this.valueChanged();
                };
            }
            if (e.dataField == 'custom1' || e.dataField == 'custom2' || e.dataField == 'custom3') {
                e.editorOptions.maxLength = 50;
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.row.data[e.dataField] = args.value;
                    this.valueChanged();
                };
            }
        };
        gridConfig.stateStoring = this.RITraceableResultGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.RITraceableResultGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    updateUidEnabled() {
        let rows = this.traceableResultDataGrid().getGridInstance().getSelectedRowsData();
        if (rows.length === 0) {
            this.uidEnabled = false;
            return;
        }
        for (let row of rows) {
            if (!row.beginningSn) {
                this.uidEnabled = false;
                return;
            }
        }
        this.uidEnabled = true;
    }

    navigateToLinkedDocument(rowIndex) {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
        let ncsn = getSnFromNumber(row.ncnumber);
        if (ncsn) {
            this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": ncsn, "stateToReturn": this.tipSharedService.stateInfoService.getCurrentState() });
        }
    }

    getFilteredCaLinkedDocumentData() {
        let dataGrid = this.traceableResultDataGrid().getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };
            let query = Query(this.domain.originalRiTraceableResultList);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    firstTraceRecord() {
        this.domain.currentRITraceableResultIndex = 0;
        this.domain.currentRiTraceableResultRecord = this.domain.currentRITraceableResultList[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }
    prevTraceRecord() {
        this.domain.currentRITraceableResultIndex--;
        this.domain.currentRiTraceableResultRecord = this.domain.currentRITraceableResultList[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }
    nextTraceRecord() {
        this.domain.currentRITraceableResultIndex++;
        this.domain.currentRiTraceableResultRecord = this.domain.currentRITraceableResultList[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }
    lastTraceRecord() {
        this.domain.currentRITraceableResultIndex = this.domain.currentRITraceableResultList.length - 1;
        this.domain.currentRiTraceableResultRecord = this.domain.currentRITraceableResultList[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }

    getUILayoutViewLocal() {
        return [ this.RIDrawerView(), this.criticalView(), this.quantityView() ];
    }

    defaultUiFieldsLocal() {
        this.RIDrawerView.set([]);
        this.quantityView.set([
            {
                "id":             "qtyOpen",
                "elementType":    "number",
                "displayLabelID": "OPEN",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":      "qtyOpen"},
            {
                "id":             "qtyAccepted",
                "elementType":    "number",
                "displayLabelID": "ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":      "qtyAccepted"},
            {
                "id":             "qtyRejected",
                "elementType":    "number",
                "displayLabelID": "RTV",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":      "qtyRejected"},
            {
                "id":             "qtyMrb",
                "elementType":    "number",
                "displayLabelID": "NCR",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":      "qtyMrb"},
            {
                "id":             "qtyScrap",
                "elementType":    "number",
                "displayLabelID": "SCRAPPED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":      "qtyScrap"},
            {
                "id":             "qtyDestroyed",
                "elementType":    "number",
                "displayLabelID": "DESTROYED_IN_TEST",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":      "qtyDestroyed"},
            {
                "id":             "qtyStocked",
                "elementType":    "number",
                "displayLabelID": "STOCKED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":      "qtyStocked",
                "defaultValue":   0
            }
        ]);

        this.criticalView.set([ {
            "id":                "additionalChanges",
            "elementType":       "input",
            "displayLabelID":    "ADDITIONAL_CHANGES",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly,
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "additionalChanges",
            "ngChangeEvent":     this.valueChanged.bind(this)}, {
            "id":                "country",
            "elementType":       "input",
            "displayLabelID":    "COUNTRY_OF_ORIGIN",
            "maxlength":         3,
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly || this.domain.riSetup.skipCoOfOrigin == 'T',
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "country",
            "ngChangeEvent":    this.valueChanged.bind(this)}, {
            "id":                "countryOfMelt",
            "elementType":       "input",
            "displayLabelID":    "COUNTRY_OF_MELT",
            "maxlength":         3,
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly || this.domain.riSetup.skipCoOfMelt == 'T',
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "countryOfMelt",
            "ngChangeEvent":    this.valueChanged.bind(this)},
        {
            "id":                "dateCompleted",
            "elementType":       "input",
            "displayLabelID":    "DATE_INSP_COMPLETE",
            "isVisible":         true,
            "isReadOnly":        true,
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "dateCompleted",
            "ngChangeEvent":     this.valueChanged.bind(this)},
        {
            "id":                      "inspBy",
            "elementType":             "input",
            "displayLabelID":          "INSPECTED_BY",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":               "inspBy",
            "isDrilldown":             true,
            "drilldownClickEvent":     this.drilldownInspectedBy.bind(this),
            "ngChangeEvent":            this.valueChanged.bind(this)}, {
            "id":                "dateInsp",
            "elementType":       "datetime",
            "displayLabelID":    "DATE_INSP_STARTED",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly || this.domain.riSetup.alwDtEntOnLot != 'T',
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "dateInsp",
            "ngChangeEvent":    this.valueChanged.bind(this)}, {
            "id":                  "acceptanceLocation",
            "elementType":         this.getInspStatus() == "C" ? "input" : "searchableinput",
            "displayLabelID":      "ACCEPTANCE_LOCATION",
            "isVisible":           true,
            "isReadOnly":          this.fieldReadOnly || this.getInspStatus() == "C",
            "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
            "isLookupIconVisible": this.getInspStatus() == "C" ? false : true,
            "bindValue":           "locationAccept",
            "ngChangeEvent":       this.valueChanged.bind(this),
            "ngClickEvent":        this.getInspStatus() == "C" ? null : this.openLocationCodeFindForm.bind(this)},
        ]);
        if (this.isFromRiUIConfig && this.riParametersDomain) {
            [ ...this.quantityView(), ...this.criticalView() ].forEach(element => {
                if (element) {
                    element.localizationService = this.riParametersDomain.localizationService;
                    element.labelEditEnabled = this.userData.isWebAdmin && !this.riParametersDomain.recordIsEdited;
                }
            });
            if (this.riParametersDomain.isScreenReadOnly) {
                this.disableValidationIcons(this.quantityView());
                this.disableValidationIcons(this.criticalView());
            }
        }

        this.inspectionRemarksLabelElement = this.createTipUiElementForNonUiConfigLabel("INSPECTORS_REMARKS");
        this.inspectionApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("INSPECTION_APPROVED");
        this.approvedByLabelElement = this.createTipUiElementForNonUiConfigLabel("APPROVED_BY");
        this.dateApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("DATE_APPROVED");
    }

    disableValidationIcons(elements: TipQaUiElement[]) {
        elements.forEach(element => {
            if (element) {
                element.isValidationIconDisabled = true;
            }
        });
    }

    createTipUiElementForNonUiConfigLabel(displayLabelID: string) {
        let element: TipQaUiElement = {
            displayLabelID
        };
        if (this.isFromRiUIConfig && this.riParametersDomain) {
            element.localizationService = this.riParametersDomain.localizationService;
            element.labelEditEnabled = this.userData.isWebAdmin && !this.riParametersDomain.recordIsEdited;
        }
        return element;
    }

    nonOpenAllowed() {
        let dataGrid = this.traceableResultDataGrid()?.getGridInstance();
        if (dataGrid) {
            for (let row of dataGrid.getSelectedRowsData()) {
                if (row.action != 'O') {
                    return false;
                }
            }
            return true;
        }
    }

    openAllowed() {
        let dataGrid = this.traceableResultDataGrid()?.getGridInstance();
        if (dataGrid) {
            for (let row of dataGrid.getSelectedRowsData()) {
                if (!row.action || (row.action == 'O') || (row.action == 'N' && row.riNcsn)) {
                    return false;
                }
            }
            return true;
        }
    }

    quantityDisabled() {
        return (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedQty == 'F');
    }

    validateQtyAccepted(rows) {
        let totQty = 0;
        for (let i = 0; i < rows.length; i++) {
            totQty = this.roundDecimal(totQty + rows[i].qtySn);
        }
        let qtyStocked = (this.domain.modifiedRiIdentRec.riRecord.qtyStocked == null) ? 0 : this.domain.modifiedRiIdentRec.riRecord.qtyStocked;
        if (qtyStocked > 0 && (this.domain.modifiedRiIdentRec.riRecord.qtyAccepted - totQty) < qtyStocked) {
            this.showWarningMessages("QUNATITY_ACCEPTED_MUST_BE_GREATER_THEN_OR_EQUAL_TO_STOCKED_QUANTITIES");
            return false;
        }
        return true;
    }

    openTraceable() {
        let dataGrid = this.traceableResultDataGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 0 && this.validateQtyAccepted(selectedRows)) {
            for (let selectedRow of selectedRows) {
                let qty = selectedRow.qtySn;
                this.decrementQtyBasedOnAction(selectedRow.action, qty);
                this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyOpen + qty);
            }
            setTimeout(() => {
                for (let selectedRow of selectedRows) {
                    selectedRow.action = 'O';
                }
                if (selectedRows.length > 1) {
                    dataGrid.selectRows(selectedRows, false);
                } else {
                    dataGrid.selectRows(selectedRows[0], false);
                    dataGrid.refresh();
                    dataGrid.repaint();
                }
            }, 0);
            this.domain.setFlagChange(true);
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        }
    }

    actionOnTraceable(action: any, varName: string | number) {
        let dataGrid = this.traceableResultDataGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 0) {
            for (let selectedRow of selectedRows) {
                let qty = selectedRow.qtySn;
                this.domain.modifiedRiIdentRec.riRecord[varName] = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord[varName] + qty);
                this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyOpen - qty);
            }
            setTimeout(() => {
                for (let selectedRow of selectedRows) {
                    selectedRow.action = action;
                }
                if (selectedRows.length > 1) {
                    dataGrid.selectRows(selectedRows, false);
                } else {
                    dataGrid.selectRows(selectedRows[0], false);
                    dataGrid.refresh();
                    dataGrid.repaint();
                }
            }, 0);
            this.domain.setFlagChange(true);
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        }
    }

    getMrbSerials() {
        let serials = [];
        for (let serial of this.domain.originalRiTraceableResultList) {
            if (serial.action == 'N' && !serial.riNcsn) {
                serials.push(serial);
            }
        }
        return serials;
    }

    decrementQtyBasedOnAction(action, qty) {
        switch (action) {
            case 'A':
                this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyAccepted - qty);
                break;
            case 'R':
                this.domain.modifiedRiIdentRec.riRecord.qtyRejected = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyRejected - qty);
                break;
            case 'N':
                this.domain.modifiedRiIdentRec.riRecord.qtyMrb = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyMrb - qty);
                break;
            case 'S':
                this.domain.modifiedRiIdentRec.riRecord.qtyScrap = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyScrap - qty);
                break;
            case 'D':
                this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed - qty);
                break;
            default:
                break;
        }
    }

    // FAI
    initializeFaiCompleteGridLocal() {
        this.riFaiCompleteGridConfig = this.getFAICompleteGridConfig();
    }

    getFAICompleteGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<RiFirstArticleTransact>(this.riFaiCompleteGridContainer);
        gridConfig.columns = this.traceableResultService.getFaiCompleteGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes([0]);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    // Assign traceability

    openAssignTraceability() {
        showModal(this.assignTraceabilityModal().nativeElement);
        this.traceGridData = [];
        this.assignGridData = lodash.cloneDeep(this.riFaTrans);
        this.domain.modifiedRiIdentRec.transactList.forEach((trace, i) => {
            let serialNum = trace.beginningSn;
            let flag = true;
            this.assignGridData.forEach(assign => {
                if (serialNum == assign.serialNum) {
                    flag = false;
                }
            });
            if (flag) {
                trace.serialNum = serialNum;
                this.traceGridData.push(lodash.cloneDeep(trace));
            }
        });
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignedGridConfig();
    }

    getTraceGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<RiFirstArticleTransact>(this.riFaiCompleteGridContainer);
        gridConfig.columns = this.traceableResultService.getTraceAssignedGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes([0]);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getAssignedGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<RiFirstArticleTransact>(this.riFaiCompleteGridContainer);
        gridConfig.columns = this.traceableResultService.getTraceAssignedGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes([0]);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    moveTraceToAssign() {
        let traceData = this.traceDataGrid().getGridInstance().getSelectedRowsData()[0];
        if (!traceData) return;
        let index = this.traceGridData.indexOf(traceData);
        if (index != -1) {
            this.traceGridData.splice(index, 1);
            this.assignGridData.push(traceData);
        }
    }

    moveAssignToTrace() {
        let assignedData = this.assignDataGrid().getGridInstance().getSelectedRowsData()[0];
        if (!assignedData) return;
        let index = this.assignGridData.indexOf(assignedData);
        if (index != -1) {
            this.assignGridData.splice(index, 1);
            this.traceGridData.push(assignedData);
        }
    }

    saveAssignedTraceability() {
        this.riFaTrans = lodash.cloneDeep(this.assignGridData);
    }

    acceptAllOpenComplete() {
        let openQtyToDecrement = 0;
        this.domain.currentRITraceableResultList.forEach(row => {
            if (row.action == 'O') {
                row.action = 'A';
                openQtyToDecrement = this.roundDecimal(openQtyToDecrement + row.qtySn);
                this.acceptingRiTransactPkList.push(row.riTransactPk);
            }
        });
        this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyAccepted + openQtyToDecrement);
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyOpen - openQtyToDecrement);
        this.inspectionComplete();
    }

    openRITraceabilityModal() {
        this.riTraceabilityModal.loadComponent().then(element => {
            element.openRITraceabilityModal(false, this.domain);
        });
        // openRITraceabilityModal(false, { "parentscope": this, "saveevent": 'updateTransactList' });
    }

    riTraceabilitySaveEvent(event: {data: RiTransact[], deleteMissing: boolean}) {
        this.updateTransactList(event.data, event.deleteMissing);
    }

    updateTransactList(data: RiTransactDTO[], deleteMissing?: boolean) {
        this.transactList = lodash.cloneDeep(data);
        this.transactList.forEach(item => {
            item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
        });
        this.saveRITransactList(false, deleteMissing).then((res: any) => {
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.originalRiTraceableResultList = res.transactList;
            this.domain.currentRITraceableResultList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (data.length) ? 'T' : 'F';
            this.valueChanged();
            this.loadGridDataLocal();
            this.saveChanges();
        });
    }

    // Old viewAuditTrail method - Commented out as new generic tip-audit-trail component is now used via history icon
    // viewAuditTrail() {
    //     if (this.domain.modifiedRiIdentRec.riRecord) {
    //         let params: RiAuditTrailModalParams = {
    //             "risn":         this.domain.modifiedRiIdentRec.riRecord.risn,
    //             "receiverNum":  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
    //             "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit,
    //             "isTraceControlled": this.isTraceControlled(),
    //             "riSetup": this.domain.riSetup
    //         };
    //         this.riAuditTrailModal.loadComponent().then(element => {
    //             element.openRiAuditTrailModal(params);
    //         });
    //     }
    // }

    // BEGIN CODE COPIED FROM IP INSPECTION RESULT

    //get SN PwAdmin Data
    getPwadmin() {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.traceableResultService.getSnPwAdmin(params)
            .subscribe(data => {
                $log.info('getSnPwAdmin: ', data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.snPwadmin = data.snPwadmin;
                }
            });
    }

    initGrids() {
        this.selectBOMPartRevContainer = GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION_CONTAINER;
        this.selectBOMPartRev = GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION;
        this.bomPartRevGridConfig = this.getBomPartRevisionGrid();
    }

    getBomPartRevisionGrid() {
        let gridConfig = GridComponent.getGridDefaultConfig<SnBomUpper>(this.selectBOMPartRevContainer);
        gridConfig.columns = this.traceableResultService.getBomPartRevListColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData()[0];
                if (this.multipleTCBom) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
                if (this.multipleTCBom) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        return gridConfig;
    }

    canCreateConfiguration(selectedRows: string | any[]) {
        let canUpdate = false;
        let canCreate = false;
        if (!(this.domain.riPwAdmin && this.domain.riSetup && this.snSetup)) {
            return false;
        }
        if (selectedRows.length >= 1) {
            canCreate = (!this.inspectionViewOnly && this.hasAllSerialsWithoutConfiguration(selectedRows) && this.domain.riPwAdmin.allowConfigCreate === 'T') ? true : false;
        }
        if (selectedRows.length == 1) {
            canUpdate = (selectedRows[0].configCreated === 'T' && this.domain.riPwAdmin.allowConfigUpdate === 'T' && this.domain.riSetup.enableConfigUpdate == 'T') ? true : false;
        }
        return canCreate || canUpdate;
    }

    hasAllSerialsWithoutConfiguration(selectedRows) {
        let createConfig = true;
        for (let i = 0; i < selectedRows.length && createConfig; i++) {
            createConfig = selectedRows[i].configCreated === 'T' ? false : true;
        }
        if (createConfig && selectedRows.length == 0) {
            createConfig = false;
        }
        return createConfig;
    }

    navigateToTc(selectedRow) {
        let params = {
            "serialNum":      selectedRow.beginningSn,
            "lotCode":        selectedRow.lotCode,
            "dateCode":       selectedRow.dateCode,
            "traceCode":      selectedRow.traceCode,
            "heatCode":       selectedRow.heatCode,
            "receiverNumber": this.domain.modifiedRiIdentRec.riRecord.receiverNum,
            "partNumber":     this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "snSetup":        this.snSetup,
            "snPwadmin":      this.snPwadmin,
            "accessType":     "E",
            "stateToReturn":  "/app/receivinginspection/traceableresult"
        };
        this.navigate(['/app/traceableconfiguration/tcdetail'], params);
    }

    clickConfiguration() {
        let selectedRows = this.traceableResultDataGrid().getGridInstance().getSelectedRowsData();
        if (selectedRows.length > 1) {
            this.createTc();
        } else if (selectedRows.length == 1) {
            if (selectedRows[0].configCreated === 'T') {
                this.navigateToTc(selectedRows[0]);
            } else {
                this.createTc();
            }
        }
    }

    createTc(): void {
        this.tccData = {};
        this.tccTopView.set(this.traceableResultService.getTccTop(this));
        this.tccMiddleView.set(this.traceableResultService.getTccMiddle(this));
        this.tccBottomView.set(this.traceableResultService.getTccBottom(this));
        let combinedArrayOfAllSection = [ this.tccTopView(), this.tccMiddleView(), this.tccBottomView() ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        let selectedRows = this.traceableResultDataGrid().getGridInstance().getSelectedRowsData();
        this.initCreateConfig(selectedRows);
        this.assignViewDataSourcesTc(this.tccTopView(), this.tccMiddleView(), this.tccBottomView());
        this.refreshDataSource.set(this.refreshDataSource() + 1);
        showModal(this.sfeSnCreateConfigModal().nativeElement);
    }

    override valueChanged() {
        super.valueChanged();
        this.refreshDataSource.set(this.refreshDataSource() + 1);
    }

    assignViewDataSourcesTc(tccTopView: TipQaUiElement[], tccMiddleView: TipQaUiElement[], tccBottomView: TipQaUiElement[]): void {
        this.assignUILayoutDataSources(tccTopView);
        this.assignUILayoutDataSources(tccMiddleView);
        this.assignUILayoutDataSources(tccBottomView);
    }

    initCreateConfig(selectedRows: RiTransactDTO[]): void {
        //check for Part Revision
        this.createConfigRowsData = selectedRows;
        this.startCreateConfig();
    }

    startCreateConfig(): void {
        let selectedRows = this.createConfigRowsData;
        this.tccData.workOrder = this.domain.modifiedRiIdentRec.riRecord.workOrder ? this.domain.modifiedRiIdentRec.riRecord.workOrder : (this.snSetup ? this.snSetup.substWorkOrder : 'N/A');
        this.tccData.partNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
        this.tccData.partRevision = this.domain.modifiedRiIdentRec.riRecord.partRevision ? this.domain.modifiedRiIdentRec.riRecord.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.serialNumberList = [];
        //When only one row is selected
        if (selectedRows.length == 1 && selectedRows[0].beginningSn) {
            this.tccData.serialNumber = selectedRows[0].beginningSn;
            this.tccData.serialNumberList.push(this.tccData.serialNumber);
            this.lookUpUIElementById.get("tccSerialNumber").isVisible = true;
            this.tccData.quantity = selectedRows[0].qtySn;
        } else if (selectedRows) {
            this.tccData.serialNumber = "";
            for (let key in selectedRows) {
                if (selectedRows[key].beginningSn) {
                    this.tccData.serialNumberList.push(selectedRows[key].beginningSn);
                }
                this.tccData.quantity = selectedRows[key].qtySn ? selectedRows[key].qtySn : 1;
            }
        }
        this.tccData.lotCode = lodash.toUpper(selectedRows[0].lotCode);
        this.tccData.serialListToSkipValidation = [];
        this.tccData.dateCode = lodash.toUpper(selectedRows[0].dateCode);
        this.tccData.heatCode = lodash.toUpper(selectedRows[0].heatCode);
        this.tccData.traceCode = lodash.toUpper(selectedRows[0].traceCode);
        this.lookUpUIElementById.get("tccOperationCode").isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        this.tccData.receiverNum = this.domain.modifiedRiIdentRec.riRecord.receiverNum;
        if (this.snSetup && this.snSetup.activateTraceItemConfig == 'T') {
            //TODO enable this in future sprint as per req WR-III-35482-0107.15
        } else {
            this.lookUpUIElementById.get("tccLotCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccDateCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccHeatCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccTraceCode").isReadOnly = false;
        }
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        this.defaultOperationWarningMessage = this.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC;
        this.assignViewDataSourcesTc(this.tccTopView(), this.tccMiddleView(), this.tccBottomView());
        this.refreshDataSource.set(this.refreshDataSource() + 1);
        this.getUserPreference().then(() => {
            if (this.enableDefaultOperationCodeForNewTC && this.promptWhenSNAssignTCCreateIsInited) {
                this.tipSharedService.messageDialogBoxService.show(this.defaultOperationWarningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.useDefaultOpCode(true);
                    } else{
                        this.useDefaultOpCode(false);
                    }
                });
                this.defaultOperationWarningMessage = this.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC;
            } else if (this.enableDefaultOperationCodeForNewTC) {
                this.useDefaultOpCode(true);
            } else if (!this.enableDefaultOperationCodeForNewTC) {
                this.useDefaultOpCode(false);
            }
        });
    }

    retrivePartRev(): void {
        let params: UpperLowerPartRevRequestDTO = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.domain.modifiedRiIdentRec.riRecord.workOrder,
            "partNumber":   this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "businessUnit": this.userData.businessUnit,
            "partRevision": this.domain.modifiedRiIdentRec.riRecord.partRevision
        };
        this.traceableResultService.getConfigurationPartRev(params).subscribe(data => {
            this.configurationPartRev = data.partRev ? data.partRev : this.domain.modifiedRiIdentRec.riRecord.partRevision ? this.domain.modifiedRiIdentRec.riRecord.partRevision : this.snSetup.substPartRev;
            if (data.message) {
                if (data.message == "NO_TC_BOM_FOUND") {
                    this.tipSharedService.messageDialogBoxService.show("NO_TC_BOM_FIND_WANT_TO_YES_NO", this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                        if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.noTcBomModalResponseYes();
                        }
                    });
                } else if (data.message == "SINGLE_TC_BOM_FOUND") {
                    let warningMessage = this.getVariMessage('SINGLE_TC_BOM_FIND_WANT_TO_YES_NO');
                    warningMessage = warningMessage.replace("%1%", this.configurationPartRev);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                        if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.singleTcBomModalResponseYes();
                        }
                    });
                } else if (data.message == "MULTIPLE_TC_BOM_FOUND") {
                    this.snBOMUpperList = data.snBOMUpperList;
                    this.multipleTCBom = true;
                    if (this.snBOMUpperList.length > 0) {
                        this.bomPartRevDataGrid().getGridInstance().selectRows(this.snBOMUpperList, false);
                    }
                    showModal(this.bomPartRevisionModal().nativeElement);
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.createTCConfig();
            }
        });
    }

    noTcBomModalResponseYes(): void {
        this.onlyCreateSNUpper = true;
        this.createTCConfig();
    }

    singleTcBomModalResponseYes(): void {
        this.createTCConfig();
    }

    getUserPreference(): Promise<void> {
        let params: UserSettingsRequestDTO = {
            "loginId": this.userData.loginId};
        return firstValueFrom(this.traceableResultService.getUserPref(params)).then(result => {
            if (result.ldata) {
                let userPrefdata = JSON.parse(result.ldata);
                this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
            } else {
                this.enableDefaultOperationCodeForNewTC = false;
                this.defaultOperationCode = '';
                this.promptWhenSNAssignTCCreateIsInited = false;
            }
        });
    }

    useTraceableBOM(confirmUse) {
        if (!confirmUse) {
            this.tccData.useTraceBom = "F";
        } else {
            this.tccData.useTraceBom = "T";
        }
        this.createConfig(true);
    }

    useDefaultOpCode(confirmUse) {
        if (!confirmUse) {
            this.tccData.operationCode = this.snSetup.defaultOpcodeConfig;
        } else {
            this.tccData.operationCode = this.defaultOperationCode;
        }
        this.assignViewDataSourcesTc(this.tccTopView(), this.tccMiddleView(), this.tccBottomView());
        this.refreshDataSource.set(this.refreshDataSource() + 1);
        // this.tipSharedService.messageDialogBoxService.show(this.defaultOperationWarningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
        //     if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
        //         this.useDefaultOpCode(true);
        //     } else{
        //         this.useDefaultOpCode(false);
        //     }
        // });
    }

    createTCConfig(): void {
        this.createConfig();
    }

    createConfig(useTraceableBomConfirmed?: boolean) {
        $log.info("createConfig");
        //Ask user to use traceable config BOM
        if (!useTraceableBomConfirmed) {
            if (this.tccData.useTraceBom === 'F' && this.snPwadmin.promptUserForBom === 'T') {
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.useTraceableBOM(true);
                    } else{
                        this.useTraceableBOM(false);
                    }
                });
                this.warningMessage = this.lang().DO_YOU_WANT_TO_USE_BOM;
                return;
            }
        }
        let params: TcCreateRequestDTO = lodash.cloneDeep(this.tccData);
        if (this.bomPartRevExits) {
            params.partRevision = this.BOMPartRevRowSelectedData.ulPartRev;
            this.bomPartRevExits = false;
        } else {
            params.partRevision = this.configurationPartRev ? this.configurationPartRev : (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        }
        params.skipOperationCodeValidation = this.skipOperationCodeValidation ? this.skipOperationCodeValidation : false;
        params.skipBomUpperLevelValidation = this.skipBomUpperLevelValidation ? this.skipBomUpperLevelValidation : false;
        params.onlyCreateSNUpper = this.onlyCreateSNUpper ? this.onlyCreateSNUpper : false;
        params.loginId = this.userData.loginId;
        params.businessUnit = this.userData.businessUnit;
        this.traceableResultService.createTc(params).subscribe((data) => {
            this.failedSerialList = [];
            if (data.message) {
                if (data.message == "INVALID_OPERATION_CODE") {
                    if (this.snSetup.operationValidate === 'V' || this.snSetup.operationValidate === 'N') {
                        let warningMessage = this.lang().WARNING_ENTER_VALID_OPERATION_CODE;
                        this.tccData.operationCode = "";
                        this.operationCodeField = true;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                            this.warningResponse();
                        });
                    }
                    if (this.snSetup.operationValidate === 'L') {
                        let warningMessage = this.lang().SOFT_OPERATION_CODE_YES_NO;
                        this.operationCodeField = true;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.modalResponseYes();
                            } else {
                                this.warningResponse();
                            }
                        });
                    }
                } else if (data.message == "NO_TRACEABLE_BOM_FOR_PN") {
                    this.NO_TRACEABLE_BOM_FOR_PN = true;
                    this.tipSharedService.messageDialogBoxService.show("NO_TC_BOM_FIND_WANT_TO_YES_NO", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.modalResponseYes();
                        } else {
                            this.warningResponse();
                        }
                    });
                } else if (data.message == "INVALID_SERIAL_NUM") {
                    this.failedSerialList = data.invalidSerialList;
                    let serial = null;
                    if (this.failedSerialList.length > 0) {
                        serial = this.failedSerialList[0]; //Always display error for first failed serial in list
                    }
                    if (this.snSetup.cnfgUSnValidate === 'V') {
                        let warningMessage = this.lang().PREVENT_INVALID_SERIAL_NUM;
                        this.serialNumberValidationFailed = true;
                        warningMessage = warningMessage.replace("%1%", this.tccData.partNumber);
                        warningMessage = warningMessage.replace("%2%", serial);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                            this.warningResponse();
                        });
                    }
                    if (this.snSetup.cnfgUSnValidate === 'L') {
                        let warningMessage = this.lang().WARN_INVALID_SERIAL_NUM;
                        this.serialNumberValidationFailed = true;
                        warningMessage = warningMessage.replace("%1%", this.tccData.partNumber);
                        warningMessage = warningMessage.replace("%2%", serial);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.modalResponseYes();
                            } else {
                                this.warningResponse();
                            }
                        });
                    }
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                for (let responseRows in data.receiverSerialNumberList) {
                    for (let rows in this.domain.originalRiTraceableResultList) {
                        if (this.domain.originalRiTraceableResultList[rows].beginningSn == data.receiverSerialNumberList[responseRows].beginningSn &&
                            this.domain.originalRiTraceableResultList[rows].lotCode == data.receiverSerialNumberList[responseRows].lotCode &&
                            this.domain.originalRiTraceableResultList[rows].heatCode == data.receiverSerialNumberList[responseRows].heatCode &&
                            this.domain.originalRiTraceableResultList[rows].dateCode == data.receiverSerialNumberList[responseRows].dateCode &&
                            this.domain.originalRiTraceableResultList[rows].traceCode == data.receiverSerialNumberList[responseRows].traceCode) {
                            this.domain.originalRiTraceableResultList[rows].configCreated = data.receiverSerialNumberList[responseRows].configCreated;
                        }
                    }
                }
                this.domain.currentRITraceableResultList = lodash.cloneDeep(this.domain.originalRiTraceableResultList ? this.domain.originalRiTraceableResultList : []);
                this.canCreateConfig = this.canCreateConfiguration(this.traceableResultDataGrid().getGridInstance().getSelectedRowsData());
            }
        });
    }

    cancelPartRevSelect(): void {
        hideModal(this.bomPartRevisionModal().nativeElement);
        hideModal(this.sfeSnCreateConfigModal().nativeElement);
    }

    partRevFromModal(): void {
        this.createConfig(true);
    }

    warningResponse(): void {
        if (this.operationCodeField) {
            this.tccData.operationCode = "";
            this.skipOperationCodeValidation = false;
            this.operationCodeField = false;
        }
        if (this.serialNumberValidationFailed) {
            //Auto select first row with invalid serial number
            let dataGrid = this.traceableResultDataGrid().getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if (this.failedSerialList.length > 0) {
                for (let i = 0; i < selectedRows.length; i++) {
                    if (selectedRows[i].beginningSn == this.failedSerialList[0]) {
                        dataGrid.selectRows(selectedRows[i], false);
                    }
                }
            }
            this.tccData.skipSerialPartValidation = false;
            this.serialNumberValidationFailed = false;
        }
        if (this.NO_TRACEABLE_BOM_FOR_PN) {
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = false;
        }
    }

    modalResponseYes() {
        if (this.operationCodeField) {
            this.skipOperationCodeValidation = true;
            this.operationCodeField = false;
        }
        if (this.serialNumberValidationFailed) {
            if (this.failedSerialList.length > 0) {
                this.tccData.serialListToSkipValidation.push(this.failedSerialList[0]);
            }
            // this.tccData.skipSerialPartValidation = true;
            this.serialNumberValidationFailed = false;
            this.createConfig(true);
        }
        if (this.NO_TRACEABLE_BOM_FOR_PN) {
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = true;
            this.createConfig(true);
        }
    }

    getSnSetup() {
        return this.traceableResultService.getSnSetup().subscribe(data => {
            $log.info('getSnSetup: ', data);
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.snSetup = data.snSetup;
            }
        });
    }

    openOperationFind() {
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    selectOperationFind(selectedRow: OperationFindFormEvent) {
        if (selectedRow) {
            this.tccData.operationCode = selectedRow[0].operationCode;
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        }
    }

    getEditorConfigForResult() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.valueChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.bindingOptions = {
            "value":    this.domain.modifiedRiIdentRec.riRecord.resultText,
            "readOnly": this.fieldReadOnly,
            "disabled": false};
        setHtmlConfigToComponent(this.resultsCommentsTextEditor(), editorConfig);
    }

    getEditorConfigForScopeFai() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.bindingOptions = {
            "value":    this.scopeMemoText,
            "readOnly": this.fieldReadOnly,
            "disabled": false};
        setHtmlConfigToComponent(this.scopeFaiCommentsTextEditor(), editorConfig);
    }

    setScreenViewOnly() {
        this.fieldReadOnly = true;
        let uiView = this.getUILayoutViewLocal();
        super.setScreenViewOnly(uiView);
        this.inspectorsRemarksSettings.isViewOnly = true;
        this.faiScopeSettings.isViewOnly = true;
    }

    getSelectedMrbSerialsLocal() {
        let serials = [];
        let dataGrid = this.traceableResultDataGrid ? this.traceableResultDataGrid().getGridInstance() : null;
        if (dataGrid) {
            let selectedSerials = dataGrid.getSelectedRowsData();
            for (let serial of selectedSerials) {
                if (serial.action == 'N' && !serial.riNcsn) {
                    serials.push(serial);
                }
            }
        }
        return serials;
    }

    allowGenerateNc() {
        return !this.fieldReadOnly && !this.domain.recordIsEdited && this.domain.riSetup.usingNcTrace === 'T'
            && this.domain.riIdentRec && this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.qtyMrb > 0
            && this.getInspStatus() == 'S' && this.getSelectedMrbSerialsLocal().length > 0;
    }

    openUidForm() {
        let rows: any[] = this.traceableResultDataGrid().getGridInstance().getSelectedRowsData();
        for (let row of rows) {
            if (!row.beginningSn) {
                return;
            }
        }
        rows = rows.map(row => lodash.cloneDeep(row));
        for (let row of rows) {
            row.partNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
            row.serialNumber = row.beginningSn;
            row.dateUidConfirmed = row.dateConfirmed;
            row.whoUidConfirmed = row.whoConfirmed;
        }
        this.uidForm.loadComponent().then(element=>{
            element.openUidForm(this, rows, true, "RI", this.domain.modifiedRiIdentRec.riRecord.supplier, this.domain.modifiedRiIdentRec.riRecord.siteCode);
        })

    }

    saveUidRow(row: any) {
        this.updateUidRows([ row ]);
    }

    uidFormGridClickOK() {
      try {
          this.traceableResultDataGrid().getGridInstance().refresh();
          this.valueChanged();
      } catch (error) {
          $log.error('Error in uidFormGridClickOK:', error);
      }
  }

    updateUidRows(rows: any[]) {
        let serialMap = new Map();
        for (let row of this.domain.originalRiTraceableResultList) {
            serialMap.set(row.beginningSn, row);
        }
        for (let row of rows) {
            let rowPart = {
                "storedUid":       row.storedUid,
                "rawUid":          row.rawUid,
                "concatenatedUid": row.concatenatedUid,
                "uidConfirmed":    row.uidConfirmed,
                "whoConfirmed":    row.whoUidConfirmed,
                "dateConfirmed":   row.dateUidConfirmed
            };
            let foundRow = serialMap.get(row.beginningSn);
            if (foundRow) {
                lodash.merge(foundRow, rowPart);
            }
        }
        this.updateTransactList(this.domain.originalRiTraceableResultList);
    }

    printLabel() {
        let serialList = this.domain.originalRiTraceableResultList.map(entry => {
            return {
                "serialNumber": entry.beginningSn,
                "dispCode":     entry.action
            };
        });
        this.RiLabelModal.loadComponent().then(element => {
            element.openRiLabelModal(serialList);
        });
    }

    openLocationCodeFindForm() {
        this.locationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].locateCode) {
            this.domain.modifiedRiIdentRec.riRecord.locationAccept = selectedRows[0].locateCode;
            this.valueChanged();
        }
    }

    updateRITraceResult() {
        console.log('updateRITraceResult');
        let uiLayout = this.getUILayoutViewLocal();
        let uiLayoutString = JSON.stringify(uiLayout, getCircularReplacer());
        this.riParametersDomain.traceableResultUILayout = uiLayoutString;
        this.riParametersDomain.traceableResultUILayoutChanged = true;
        this.riParametersDomain.recordIsEdited = true;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "riParametersDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }

        GridHelper.updateGridColumns(this.traceableResultDataGrid(), this.traceableResultService.getListGridColumns(this.lang(), this.enableTraceFieldsToEdit(), this.domain.riSetup));
    }

    updateTraceablityDisabled() {
        let traceFromHost: string[] = isNullOrEmpty(lodash.get(this.domain, 'modifiedRiIdentRec.riRecord.traceFromHost', '')) ? [] : this.domain.modifiedRiIdentRec.riRecord.traceFromHost.split(',');
        return this.fieldReadOnly || this.domain.lockedByOther ||
            ((this.getInspStatus() != 'S') && !this.allowEditSerialNumberForClosedRecord() && ( !traceFromHost.find(item => item.trim() == "LOT") || this.domain.riIdentRec.traceByInventoryItemNumber != 'T'));
    }

    allowEditSerialNumberForClosedRecord() {
        return this.getInspStatus() == 'C' && this.domain.riPwAdmin.editClosedSerial == 'T';
    }

    viewSpcPastResults() {
        if (this.getInspStatus() == 'C') {
            this.actuallyViewSpcPastResults();
        } else {
            this.messageDialogBoxService.show(this.lang().INSPECTION_NOT_COMPLETE_SPC_WILL_NOT_INCLUDE_DATA, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
                if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.actuallyViewSpcPastResults();
                }
            });
        }
    }

    actuallyViewSpcPastResults() {
        let params: StandaloneSpcPastResultDetailParams = {
            "partNumber":   this.domain.riIdentRec.riRecord.partNumber,
            "machine":      'FROMRI',
            "businessUnit": this.domain.riIdentRec.riRecord.businessUnit
        };

        this.spcResultDetailsComponent.loadComponent().then(element => {
            element.openStandaloneSpcPastResultsDetails(params);
        })
    }

    initUISortingOptionsLocal() {
        let receiving = false;
        let updating = false;
        this.sortableOptionsRIDrawer = {
            "connectWith": '#RIInspectResultTraceable .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                receiving = true;
            },
            "update": () => {
                if (receiving) {
                    this.RIDrawerView().map(i => {
                        return i.id;
                    });
                    receiving = false;
                }
                updating = true;
            },
            "stop": () => {
                if (updating) {
                    this.updateRITraceResult();
                }
                updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#RIInspectResultTraceable .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                receiving = true;
            },
            "update": () => {
                if (receiving) {
                    this.criticalView().map(i => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    receiving = false;
                }
                updating = true;
            },
            "stop": () => {
                if (updating) {
                    this.updateRITraceResult();
                }
                updating = false;
            }
        };
        this.sortableOptionsQualityView = {
            "connectWith": '#RIInspectResultTraceable .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                receiving = true;
            },
            "update": () => {
                if (receiving) {
                    this.quantityView().map( i => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    receiving = false;
                }
                updating = true;
            },
            "stop": () => {
                if (updating) {
                    this.updateRITraceResult();
                }
                updating = false;
            }
        };
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig || this.riParametersDomain.recordIsEdited || (this.isFromRiUIConfig && this.riParametersDomain.isScreenReadOnly)) {
            this.sortableOptionsRIDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
            this.sortableOptionsQualityView = {
                "disabled": true};
        }


    }
}

