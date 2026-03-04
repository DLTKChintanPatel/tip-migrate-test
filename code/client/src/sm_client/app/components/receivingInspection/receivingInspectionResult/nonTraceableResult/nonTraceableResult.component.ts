import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, QueryList, signal, viewChild, effect, ViewChildren } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RIResultController } from '../RIResultController';
import { NonTraceableResultService } from './nonTraceableResult.service';
import { ExtendedLinkedNcDTO, ReceivingInspectionProcessDomain } from '../../receivingInspectionProcess.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { RiParametersDomain } from '../../../riAdministration/riParameters/riParameters.domain';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataSource from 'devextreme/data/data_source';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { getSnFromNumber } from 'src/sm_client/app/utils/stringUtils';
import Query from "devextreme/data/query";
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { SaveRiSubTierAssociationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveRiSubTierAssociationRequestDTO.model';
import { RiSubTierAssociation } from 'src/sm_client/app/common/dataservice/domain/riSubTierAssociation.model';
import { RiAuditTrail, RiAuditTrailModalParams } from '../../receivingInspectionModals/RiAuditTrail/RiAuditTrail.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { SnBomUpper } from 'src/sm_client/app/common/dataservice/domain/snBomUpper.model';
import { SnSetupDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupDTO.model';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { RiAssociatedSubTierSuppliersListing } from '../../receivingInspectionModals/riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.component';
import { RiLabel } from '../../receivingInspectionModals/riLabel/riLabel.component';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { getCircularReplacer } from 'src/sm_client/app/utils/tipUtils';
import { SpcPastResultsDetailsStandaloneComponent, StandaloneSpcPastResultDetailParams } from '../../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipLinkedNcCreationPromptComponent } from '../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component';
import { map } from 'rxjs/operators';
import { RiNcHistory } from '../../receivingInspectionModals/RiNcHistory/RiNcHistory.component';
import { MemoTextFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.component';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { TipQaUiLabelComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.component';
import { isNullOrEmptyString, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { TipValidationTypeInfoComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';

@Component({
    selector: 'non-traceable-result',
    templateUrl: './nonTraceableResult.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        GridComponent,
        TipAttachmentBarComponent,
        TipZoomMemoFormComponent,
        LocationFindFormComponent,
        OperationFindFormComponent,
        DataSegmentFindFormComponent,
        TipQaUiSignalComponent,
        SpcPastResultsDetailsStandaloneComponent,
        TipInfoDrilldownComponent,
        TipLinkedNcCreationPromptComponent,
        MemoTextFindFormComponent,
        TipUiSortableComponent,
        TipQaUiLabelComponent,
        TipAdminUiDrawerComponent,
        TipValidationTypeInfoComponent,
        RiNcHistory,
        RiLabel,
        RiAssociatedSubTierSuppliersListing
    ]
})
export class NonTraceableResult extends RIResultController implements OnInit, OnDestroy, AfterViewInit {
    refreshDataSource = signal<number>(0);
    previousState: string;
    canCreateConfig: boolean;
    RINonTraceableResultGridContainer: string;
    RINonTraceableResultGenericName: string;
    mapSource: DataSource;
    RINonTraceableResultGridConfig: TipGridConfig<ExtendedLinkedNcDTO>;
    RINonTraceableResultGrid = viewChild.required<GridComponent>("RINonTraceableResultGrid");
    RINonTraceableResultGridHelper: GridHelper;
    inspectionRemarksLabelElement: TipQaUiElement = {};
    inspectionApprovedLabelElement: TipQaUiElement = {};
    approvedByLabelElement: TipQaUiElement = {};
    dateApprovedLabelElement: TipQaUiElement = {};
    warningModalOpened: boolean;
    tccTopView = signal<TipQaUiElement[]>([]);
    tccMiddleView = signal<TipQaUiElement[]>([]);
    tccBottomView = signal<TipQaUiElement[]>([]);
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    sfeSnCreateConfigModal = viewChild.required<ElementRef>('sfeSnCreateConfigModal');
    warningMess = viewChild.required<ElementRef>('warningMess');
    warningMessYesNoUseDefaultOperation = viewChild.required<ElementRef>('warningMessYesNoUseDefaultOperation');
    noTcBomWarningMessYesNo = viewChild.required<ElementRef>('noTcBomWarningMessYesNo');
    singleTcBomWarningMessYesNo = viewChild.required<ElementRef>('singleTcBomWarningMessYesNo');
    bomPartRevisionModal = viewChild.required<ElementRef>('bomPartRevisionModal');
    warningMessYesNoUseTraceableBom = viewChild.required<ElementRef>('warningMessYesNoUseTraceableBom');
    validationWarningMess = viewChild.required<ElementRef>('validationWarningMess');
    validationWarningMessYesNo = viewChild.required<ElementRef>('validationWarningMessYesNo');
    lotResultEditor = viewChild.required<DxHtmlEditorComponent>('lotResultEditor');
    riAuditTrail = new LazyLoadedChildHelper<RiAuditTrail>();
    riAuditTrailSignal = viewChild(RiAuditTrail);
    riLabel = new LazyLoadedChildHelper<RiLabel>();
    riLabelSignal = viewChild(RiLabel);
    riAssociatedSubTierSuppliersListing = new LazyLoadedChildHelper<RiAssociatedSubTierSuppliersListing>();
    riAssociatedSubTierSuppliersListingSignal = viewChild(RiAssociatedSubTierSuppliersListing);
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormSignal = viewChild(LocationFindFormComponent);
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormSignal = viewChild(OperationFindFormComponent);
    memoTextFindFormSignal = viewChild(MemoTextFindFormComponent);
    sortableOptionsRIDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsInspQualityView: TipUiSortableOptions;
    sortableOptionsQualityView: TipUiSortableOptions;
    receiving: boolean;
    updating: boolean;
    snSetup: SnSetupDTO;
    defaultOperationWarningMessage: string;
    enableDefaultOperationCodeForNewTC: boolean;
    promptWhenSNAssignTCCreateIsInited: boolean;
    configurationPartRev: string;
    partRevWarningMessage = signal<string>('');
    snBOMUpperList: SnBomUpper[];
    multipleTCBom: boolean;
    selectBOMPartRevContainer: string;
    selectBOMPartRevGrid = viewChild.required<GridComponent>("selectBOMPartRevGrid");
    zoomMemo = new LazyLoadedChildHelper<TipZoomMemoFormComponent>();
    zoomMemoSignal = viewChild(TipZoomMemoFormComponent);
    failedCriteriaListGrid = viewChild.required<GridComponent>("failedCriteriaListGrid");
    onlyCreateSNUpper: boolean;
    defaultOperationCode: string;
    bomPartRevExits: boolean;
    skipOperationCodeValidation: boolean;
    skipBomUpperLevelValidation: boolean;
    operationCodeField: boolean;
    bomPartRevGridConfig: TipGridConfig<SnBomUpper>;
    BOMPartRevRowSelectedData: SnBomUpper;
    failedSerialList: string[];
    validationWarningMessage: string;
    NO_TRACEABLE_BOM_FOR_PN: boolean;
    opFindParams: any;
    snPwadmin: any;
    tccData: any;
    isConfigurationCreated: boolean;
    dataSegmentFindFormSignal = viewChild(DataSegmentFindFormComponent);
    spcResultDetailsComponent = new LazyLoadedChildHelper<SpcPastResultsDetailsStandaloneComponent>();
    spcResultDetailsComponentSignal = viewChild(SpcPastResultsDetailsStandaloneComponent);
    infoDrillDownSignal = viewChild(TipInfoDrilldownComponent);
    linkedNcCreationPromptSignal = viewChild(TipLinkedNcCreationPromptComponent);
    riNcHistoryModalSignal = viewChild(RiNcHistory);

    constructor(public nonTraceableResultService: NonTraceableResultService, public domain: ReceivingInspectionProcessDomain, public receivingInspectionService: ReceivingInspectionService, public riParametersDomain: RiParametersDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef) {
        super(receivingInspectionService, domain, riParametersDomain, notificationService, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.name = 'nonTraceableResultRI';
        this.domain.updateRiSetup = this.updateRINonTraceResult.bind(this);

        // Setup effect() blocks for LazyLoadedChildHelper components
        effect(() => {
            const element = this.riAuditTrailSignal();
            if (element) {
                this.riAuditTrail.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riLabelSignal();
            if (element) {
                this.riLabel.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riAssociatedSubTierSuppliersListingSignal();
            if (element) {
                this.riAssociatedSubTierSuppliersListing.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.locationFindFormSignal();
            if (element) {
                this.locationFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.operationFindFormSignal();
            if (element) {
                this.operationFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.memoTextFindFormSignal();
            if (element) {
                this.memoTextFindForm.componentSetter(element);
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
            const element = this.riNcHistoryModalSignal();
            if (element) {
                this.riNcHistoryModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.ngOnInit();
        this.previousState = this.tipSharedService.stateInfoService.getPreviousState();
        this.name = 'nonTraceableResultRI';
        this.canCreateConfig = false;
        this.RINonTraceableResultGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_NON_TRACEABLE_RESULT_LIST_GRID_CONTAINER;
        this.RINonTraceableResultGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_NON_TRACEABLE_RESULT_LIST_GENERIC_NAME;
        let self = this;
        this.selectBOMPartRevContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION_CONTAINER;

        if (!this.domain.modifiedRiIdentRec) {
            this.domain.modifiedRiIdentRec = {};
        }
        if (!this.domain.modifiedRiIdentRec.riRecord) {
            this.domain.modifiedRiIdentRec.riRecord = {};
        }

        this.loadGridData = this.loadNonTraceableResultGridData.bind(this);
        this.cancelChanges = this.cancelNonTraceableResultChanges.bind(this);
        this.updateGrid = this.updateNonTraceableResultGrid.bind(this);
        this.getUILayoutView = this.getNonTraceableResultUILayoutView.bind(this);
        this.clearQuantities = this.clearNonTraceableResultQuantities.bind(this);
        this.defaultUiFields = this.defaultNonTraceableResultUiFields.bind(this);
        this.getSelectedMrbSerials = this.getNonTraceableResultSelectedMrbSerials.bind(this);
        this.initUISortingOptions = this.initNonTraceableResultUISortingOptions.bind(this);
        this.fieldReadOnly = !this.isEditAllowedBasedOnInspectionOrigin();
        this.isConfigurationCreatedForCurrentRecord();

        this.getSnSetup().then(() => {
            this.canCreateConfig = this.canCreateConfiguration();
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });

        if (this.tipSharedService.stateInfoService.getCurrentState().includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        }

        this.subscribeToEventQueueService(this.riParametersDomain, 'RI_SETUP_LOADED', (saved) => {
            self.domain.setRiSetup(self.riParametersDomain.currentSelectedRevision);
            if (saved) {
                self.saveConfiguration();
            } else {
                self.loadRIResultUILayout();
            }
        });

        this.subscribeToEventQueueService(this.riParametersDomain, 'CANCEL_RI_PARAMETERS_CHANGES', () => {
            self.domain.clear();
            self.domain.setRiSetup(self.riParametersDomain.currentSelectedRevision);
            self.loadRIResultUILayout();
        });

        this.subscribeToEventQueueService(this.riParametersDomain, 'CREATE_RI_PARAMETER_REVISION', () => {
            self.domain.setRiSetup(self.riParametersDomain.currentSelectedRevision);
            self.loadRIResultUILayout();
        });

        this.subscribeToEventQueueService(this.riParametersDomain, 'UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, 'ADD_RI_DATA_SEGMENT', () => {
            this.updateRINonTraceResult(this);
        });

        this.subscribeToEventQueueService(this.domain, 'RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            this.isConfigurationCreatedForCurrentRecord();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.loadNonTraceableResultGridData();
            this.loadData();
        });
    }

    ngAfterViewInit(): void {
        this.getRIResultAttachmentSettings();
        this.RINonTraceableResultGridHelper = new GridHelper(this.angularDataService, this.RINonTraceableResultGridContainer,
            this.RINonTraceableResultGenericName, this.RINonTraceableResultGrid().getGridInstance());

        this.failedCriteriaListGridHelper = new GridHelper(this.angularDataService, this.failedCriteriaListGridContainer,
            this.failedCriteriaGenericName, this.failedCriteriaListGrid().getGridInstance());

        if (this.navigationService.getCurrentParams() && this.navigationService.getCurrentParams().ncsn > 0
        && this.tipSharedService.stateInfoService.getPreviousState().includes("/app/nonconformance")) {
            this.initializeRiIdentificationFields().then(() => {
                this.loadNonTraceableResultGridData();
                this.loadData();
            });
        } else if(this.tipSharedService.navigationService.getCurrentParams().reload) {
            this.loadNonTraceableResultGridData();
            this.loadData();
        } else if(!objectIsEmpty(this.domain.currentSelectedRI)) {
            this.loadNonTraceableResultGridData();
            this.loadData();
        } else {
            this.loadNonTraceableResultGridData();
        }
        this.loadRIResultUILayout();
        this.setEditorConfigForLotRes();
        this.setEditorConfigForScopeFai();
        this.bomPartRevGridConfig = this.getBomPartRevisionGrid(this.lang());
        this.failedCriteriaListGridConfig = this.getFailedCriteriaListGridConfigs();

        this.RiResultControllerFunctionalities();

        if (this.tipSharedService.stateInfoService.getCurrentState().includes('uiconfiguration')) {
            this.setLanguageFromUiConfiguration();
            this.domain.clear();
        }

        if (this.tipSharedService.navigationService.getCurrentParams().ncsn > 0
            && this.tipSharedService.stateInfoService.getPreviousState().includes("/app/nonconformance")
            && this.tipSharedService.navigationService.getCurrentParams().isHistoryModalOpen) {
            this.openRiNcHistoryModal();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getBomPartRevisionGrid(lang) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectBOMPartRevContainer); //Load default config from Grid Component
        gridConfig.columns = this.nonTraceableResultService.getBomPartRevListColumns(lang);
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

    cancelNonTraceableResultChanges() {

    }

    loadNonTraceableResultGridData() {
        this.domain.RINonTraceableResultData = this.domain.modifiedRiIdentRec ? (this.domain.modifiedRiIdentRec.linkedNcRecords ? this.domain.modifiedRiIdentRec.linkedNcRecords : []) : [];
        this.mapSource = new DataSource({
            "store":    this.domain.RINonTraceableResultData,
            "paginate": false
        });
        this.RINonTraceableResultGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = this.RINonTraceableResultGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentRINonTraceableResultRecord], false);
    }

    updateNonTraceableResultGrid() {
        // Do nothing here
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.RINonTraceableResultGridContainer);
        gridConfig.columns = self.nonTraceableResultService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;

            if (this.domain.RINonTraceableResultData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentRINonTraceableResultRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    self.receivingInspectionNonTraceableResultRowData = e.component.getSelectedRowsData()[0];
                    if (self.receivingInspectionNonTraceableResultRowData) {
                        this.domain.currentRINonTraceableResultRecord = self.receivingInspectionNonTraceableResultRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRINonTraceableResultResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRINonTraceableResultResults = items;
                            if (!self.domain.firstRINonTraceableResultLoad) {
                                self.domain.currentRINonTraceableResultIndex = 0;
                                self.setRecord(self.domain.currentRINonTraceableResultResults[self.domain.currentRINonTraceableResultIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstRINonTraceableResultLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.stateStoring = this.RINonTraceableResultGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.RINonTraceableResultGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    let rowData = e.data;
                    if (rowData && rowData.ncsn) {
                        this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": rowData.ncsn, "stateToReturn": this.navigationService.getCurrentState().name  });
                    }
                } else {
                    this.domain.currentRINonTraceableResultRecord = e.data;
                    this.domain.currentRINonTraceableResultIndex = this.domain.RINonTraceableResultData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    navigateToLinkedDocument(rowIndex) {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
        if (row.ncnumber) {
            let ncsn = getSnFromNumber(row.ncnumber);
            if (ncsn) {
                this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": ncsn, "stateToReturn": this.navigationService.getCurrentState().name });
            }
        }
    }

    getFilteredCaLinkedDocumentData() {
        let dataGrid = this.RINonTraceableResultGrid().getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = Query(this.domain.RINonTraceableResultData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getNonTraceableResultUILayoutView() {
        return [ this.RIDrawerView(), this.inspectedQuantityView, this.quantityView, this.criticalView() ];
    }

    clearNonTraceableResultQuantities() {
        this.loading = true;

        this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted ? this.domain.modifiedRiIdentRec.riRecord.qtyAccepted : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyRejected = this.domain.modifiedRiIdentRec.riRecord.qtyRejected ? this.domain.modifiedRiIdentRec.riRecord.qtyRejected : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyMrb = this.domain.modifiedRiIdentRec.riRecord.qtyMrb ? this.domain.modifiedRiIdentRec.riRecord.qtyMrb : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyScrap = this.domain.modifiedRiIdentRec.riRecord.qtyScrap ? this.domain.modifiedRiIdentRec.riRecord.qtyScrap : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed = this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed ? this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.domain.modifiedRiIdentRec.riRecord.qtyOpen ? this.domain.modifiedRiIdentRec.riRecord.qtyOpen : 0;
        this.quantities.qtyAcceptedChanged = 0;
        this.quantities.qtyRejectedChanged = 0;
        this.quantities.qtyMrbChanged = 0;
        this.quantities.qtyScrapChanged = 0;
        this.quantities.qtyDestroyedChanged = 0;
        this.quantities.qtyOpenChanged = 0;
        this.quantities.qtyAcceptedNew = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted;
        this.quantities.qtyRejectedNew = this.domain.modifiedRiIdentRec.riRecord.qtyRejected;
        this.quantities.qtyMrbNew = this.domain.modifiedRiIdentRec.riRecord.qtyMrb;
        this.quantities.qtyScrapNew = this.domain.modifiedRiIdentRec.riRecord.qtyScrap;
        this.quantities.qtyDestroyedNew = this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed;
        this.quantities.qtyOpenNew = this.domain.modifiedRiIdentRec.riRecord.qtyOpen;

        this.previousQuantity.qtyAcceptedChanged = 0;
        this.previousQuantity.qtyRejectedChanged = 0;
        this.previousQuantity.qtyMrbChanged = 0;
        this.previousQuantity.qtyScrapChanged = 0;
        this.previousQuantity.qtyDestroyedChanged = 0;

        this.loading = false;
    }

    defaultNonTraceableResultUiFields() {
        this.RIDrawerView.set([]);
        this.inspectedQuantityView = [ {
            "id":             "lotQty",
            "elementType":    "number",
            "displayLabelID": "INSPECTED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":      "lotQty",
            "helpdoc_key":    "INSPECTED"
        }
    ];
        this.quantityView = [ {
            "id":             "qtyOpen",
            "elementType":    "number",
            "displayLabelID": "OPEN",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":      "qtyOpen",
            "helpdoc_key":    "QUANTITY_OPEN_GLOBAL"
        },
        {
            "id":             "qtyOpenChanged",
            "elementType":    "number",
            "displayLabelID": "OPEN_QUANTITY_CHANGED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.quantities,
            "bindValue":      "qtyOpenChanged",
            "defaultValue":   0,
            "helpdoc_key":    "CHANGED_OPEN_QTY"
        },
        {
            "id":             "qtyOpenNew",
            "elementType":    "number",
            "displayLabelID": "OPEN_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.quantities,
            "bindValue":      "qtyOpenNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_OPEN_QTY"
        },
        {
            "id":             "qtyAccepted",
            "elementType":    "number",
            "displayLabelID": "ACCEPTED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":      "qtyAccepted",
            "helpdoc_key":    "QUANTITY_ACCEPTED"
        },
        {
            "id":              "qtyAcceptedChanged",
            "elementType":     "number",
            "displayLabelID":  "ACCEPTED_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSource":      this.quantities,
            "bindValue":       "qtyAcceptedChanged",
            "ngBlurEvent":     this.updateNewAcceptedQuantity.bind(this),
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_OPEN_QTY"
        },
        {
            "id":             "qtyAcceptedNew",
            "elementType":    "number",
            "displayLabelID": "ACCEPTED_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.quantities,
            "bindValue":      "qtyAcceptedNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_ACCEPTED_QTY"
        },
        {
            "id":             "qtyRejected",
            "elementType":    "number",
            "displayLabelID": "RTV",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":      "qtyRejected",
            "helpdoc_key":    "QUANTITY_RTV"
        },
        {
            "id":              "qtyRejectedChanged",
            "elementType":     "number",
            "displayLabelID":  "RTV_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowRtv != 'T' || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSource":      this.quantities,
            "bindValue":       "qtyRejectedChanged",
            "ngBlurEvent":     this.updateNewRejectedQuantity.bind(this),
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_RTV_QTY"
        },
        {
            "id":             "qtyRejectedNew",
            "elementType":    "number",
            "displayLabelID": "RTV_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.quantities,
            "bindValue":      "qtyRejectedNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_RTV_QTY"
        },
        {
            "id":             "qtyMrb",
            "elementType":    "number",
            "displayLabelID": "NCR",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":      "qtyMrb",
            "helpdoc_key":    "QUANTITY_NCR"
        },
        {
            "id":              "qtyMrbChanged",
            "elementType":     "number",
            "displayLabelID":  "NCR_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowNcr != 'T' || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSource":      this.quantities,
            "bindValue":       "qtyMrbChanged",
            "ngBlurEvent":     this.updateNewMrbQuantity.bind(this),
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_NCR_QTY"
        },
        {
            "id":             "qtyMrbNew",
            "elementType":    "number",
            "displayLabelID": "NCR_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.quantities,
            "bindValue":      "qtyMrbNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_NCR_QTY"
        },
        {
            "id":             "qtyScrap",
            "elementType":    "number",
            "displayLabelID": "SCRAPPED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":      "qtyScrap",
            "helpdoc_key":    "QUANTITY_SCRAPPED"
        },
        {
            "id":              "qtyScrapChanged",
            "elementType":     "number",
            "displayLabelID":  "SCRAPPED_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowScrap != 'T' || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSource":      this.quantities,
            "bindValue":       "qtyScrapChanged",
            "ngBlurEvent":     this.updateNewScrapQuantity.bind(this),
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_SCRAPPED_QTY"
        },
        {
            "id":             "qtyScrapNew",
            "elementType":    "number",
            "displayLabelID": "SCRAPPED_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.quantities,
            "bindValue":      "qtyScrapNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_SCRAPPED_QTY"
        },
        {
            "id":             "qtyDestroyed",
            "elementType":    "number",
            "displayLabelID": "DESTROYED_IN_TEST",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":      "qtyDestroyed",
            "helpdoc_key":    "QUANTITY_DESTROYED"
        },
        {
            "id":              "qtyDestroyedChanged",
            "elementType":     "number",
            "displayLabelID":  "DESTROYED_IN_TEST_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowDestroy != 'T' || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSource":      this.quantities,
            "bindValue":       "qtyDestroyedChanged",
            "ngBlurEvent":     this.updateNewDestroyedQuantity.bind(this),
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_DESTROYED_QTY"
        },
        {
            "id":             "qtyDestroyedNew",
            "elementType":    "number",
            "displayLabelID": "DESTROYED_IN_TEST_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.quantities,
            "bindValue":      "qtyDestroyedNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_DESTROYED_QTY"
        },
        {
            "id":             "qtyStocked",
            "elementType":    "number",
            "displayLabelID": "STOCKED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":      "qtyStocked",
            "defaultValue":   0,
            "helpdoc_key":    "QUANTITY_STOCKED"
        }
    ];
        this.criticalView.set([ {
            "id":                "dateInsp",
            "elementType":       "datetime",
            "displayLabelID":    "DATE_INSP_STARTED",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly || this.domain.riSetup.alwDtEntOnLot != 'T',
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "dateInsp",
            "ngChangeEvent":     this.valueChanged.bind(this),
            "helpdoc_key":       "DATE_STARTED"
        }, {
            "id":                "dateCompleted",
            "elementType":       "input",
            "displayLabelID":    "DATE_INSP_COMPLETE",
            "isVisible":         true,
            "isReadOnly":        true,
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "dateCompleted",
            "ngChangeEvent":     this.valueChanged.bind(this),
            "helpdoc_key":       "DATE_COMPLETED"
        }, {
            "id":                      "inspBy",
            "elementType":             "input",
            "displayLabelID":          "INSPECTED_BY",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":               "inspBy",
            "isDrilldown":             true,
            "drilldownClickEvent":     this.drilldownInspectedBy.bind(this),
            "ngChangeEvent":           this.valueChanged.bind(this),
            "helpdoc_key":             "INSPECTED_BY"
        }, {
            "id":                "country",
            "elementType":       "input",
            "displayLabelID":    "COUNTRY_OF_ORIGIN",
            "maxlength":         3,
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly || this.domain.riSetup.skipCoOfOrigin == 'T',
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "country",
            "ngChangeEvent":     this.valueChanged.bind(this),
            "helpdoc_key":       "COUNTRY_OF_ORIGIN"
        }, {
            "id":                "countryOfMelt",
            "elementType":       "input",
            "displayLabelID":    "COUNTRY_OF_MELT",
            "maxlength":         3,
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly || this.domain.riSetup.skipCoOfMelt == 'T',
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "countryOfMelt",
            "ngChangeEvent":     this.valueChanged.bind(this),
            "helpdoc_key":       "COUNTRY_OF_MELT"
        }, {
            "id":                "additionalChanges",
            "elementType":       "input",
            "displayLabelID":    "ADDITIONAL_CHANGES",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly,
            "dataSource":        this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":         "additionalChanges",
            "ngChangeEvent":     this.valueChanged.bind(this),
            "helpdoc_key":       "ADDITIONAL_CHANGES"
        }, {
            "id":                  "acceptanceLocation",
            "elementType":         this.getInspStatus() == "C" ? "input" : "searchableinput",
            "displayLabelID":      "ACCEPTANCE_LOCATION",
            "isVisible":           true,
            "isReadOnly":          this.fieldReadOnly || this.getInspStatus() == "C",
            "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
            "isLookupIconVisible": this.getInspStatus() == "C" ? false : true,
            "bindValue":           "locationAccept",
            "ngChangeEvent":       this.valueChanged.bind(this),
            "ngClickEvent":        this.getInspStatus() == "C" ? null : this.openLocationCodeFindForm.bind(this)}
    ]);
        if (this.isFromRiUIConfig && this.riParametersDomain) {
            [ ...this.inspectedQuantityView, ...this.quantityView, ...this.criticalView() ].forEach(element => {
                if (element) {
                    element.localizationService = this.riParametersDomain.localizationService;
                    element.labelEditEnabled = this.userData.isWebAdmin && !this.riParametersDomain.recordIsEdited;
                }
            });
            if (this.riParametersDomain.isScreenReadOnly) {
                uiLayoutUtils.disableValidationIcons(this.inspectedQuantityView);
                uiLayoutUtils.disableValidationIcons(this.quantityView);
                uiLayoutUtils.disableValidationIcons(this.criticalView());
            }
        }
        this.inspectionRemarksLabelElement = this.createTipUiElementForNonUiConfigLabel("INSPECTORS_REMARKS");
        this.inspectionApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("INSPECTION_APPROVED");
        this.approvedByLabelElement = this.createTipUiElementForNonUiConfigLabel("APPROVED_BY");
        this.dateApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("DATE_APPROVED");
    }

    createTipUiElementForNonUiConfigLabel(displayLabelID) {
        let element: TipQaUiElement =  {
            displayLabelID,
            localizationService: null,
            labelEditEnabled: null
        };
        if (this.isFromRiUIConfig && this.riParametersDomain) {
            element.localizationService = this.riParametersDomain.localizationService;
            element.labelEditEnabled = this.userData.isWebAdmin && !this.riParametersDomain.recordIsEdited;
        }
        return element;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "riParametersDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }

        GridHelper.updateGridColumns(this.RINonTraceableResultGrid(), this.nonTraceableResultService.getListGridColumns(this.lang()));
    }

    // change events for quantity view

    updateNewAcceptedQuantity() {
        if ((document.getElementById('qtyAcceptedChanged') as HTMLElement)["readOnly"] == false) {
            this.updateNewQuantity('qtyAccepted', 'qtyAcceptedChanged', 'qtyAcceptedNew');
        }
    }

    updateNewRejectedQuantity() {
        if ((document.getElementById('qtyRejectedChanged') as HTMLElement)["readOnly"] == false) {
            this.updateNewQuantity('qtyRejected', 'qtyRejectedChanged', 'qtyRejectedNew');
        }
    }

    updateNewMrbQuantity() {
        if ((document.getElementById('qtyMrbChanged') as HTMLElement)["readOnly"] == false) {
            this.updateNewQuantity('qtyMrb', 'qtyMrbChanged', 'qtyMrbNew');
        }
    }

    updateNewScrapQuantity() {
        if ((document.getElementById('qtyScrapChanged') as HTMLElement)["readOnly"] == false) {
            this.updateNewQuantity('qtyScrap', 'qtyScrapChanged', 'qtyScrapNew');
        }
    }

    updateNewDestroyedQuantity() {
        if ((document.getElementById('qtyDestroyedChanged') as HTMLElement)["readOnly"] == false) {
            this.updateNewQuantity('qtyDestroyed', 'qtyDestroyedChanged', 'qtyDestroyedNew');
        }
    }

    getMrbSerials() {
        return [];
    }

    getNonTraceableResultSelectedMrbSerials() {
        return [];
    }

    updateNewQuantity(current, change, newQty) {
        if (this.warningModalOpened) {
            return;
        }

        var currentQty : any = parseFloat(this.domain.modifiedRiIdentRec.riRecord[current]);
        var changeQty : any = parseFloat(this.quantities[change]);

        if ((currentQty + changeQty) < 0) {
            this.warningModalOpened = true;
            this.showWarningMessages("NEW_LESS_THEN_ZERO").then(() => {
                this.warningModalOpened = false;
            });
            this.quantities[change] = this.previousQuantity[change];
        } else if (current === 'qtyAccepted' && (currentQty + changeQty) < this.domain.modifiedRiIdentRec.riRecord.qtyStocked) {
            this.warningModalOpened = true;
            this.showWarningMessages("QUNATITY_ACCEPTED_MUST_BE_GREATER_THEN_OR_EQUAL_TO_STOCKED_QUANTITIES").then(() => {
                this.warningModalOpened = false;
            });
            this.quantities[change] = this.previousQuantity[change];
        } else if (this.currentSetQuantity() <= this.domain.modifiedRiIdentRec.riRecord.qtyOpen) {
            this.quantities[newQty] = changeQty + currentQty;
            this.previousQuantity[change] = changeQty;
        } else {
            this.warningModalOpened = true;
            this.showWarningMessages("NEW_GREATER_THAN_OPEN").then(() => {
                this.warningModalOpened = false;
            });
            this.quantities[change] = this.previousQuantity[change];
        }
        this.calculateOpenQuantity();
        this.domain.setFlagChange(true);
    }

    currentSetQuantity() {
        return (parseFloat(this.quantities.qtyAcceptedChanged)
            + parseFloat(this.quantities.qtyRejectedChanged)
            + parseFloat(this.quantities.qtyMrbChanged)
            + parseFloat(this.quantities.qtyScrapChanged)
            + parseFloat(this.quantities.qtyDestroyedChanged));
    }

    calculateOpenQuantity() {
        let totRem = this.currentSetQuantity();
        this.quantities.qtyOpenNew = this.domain.modifiedRiIdentRec.riRecord.qtyOpen - totRem;
        this.quantities.qtyOpenChanged = this.quantities.qtyOpenNew - this.domain.modifiedRiIdentRec.riRecord.qtyOpen;
    }

    acceptAllOpenComplete() {
        this.changedNonTraceableOpenQuantity = this.quantities.qtyOpenNew;
        this.quantities.qtyAcceptedNew += this.quantities.qtyOpenNew;
        this.quantities.qtyAcceptedChanged += this.quantities.qtyOpenNew;
        this.quantities.qtyOpenNew = 0;
        this.applyAndComplete();
    }

    applyAndComplete() {
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.quantities.qtyOpenNew;
        if (this.quantities.qtyAcceptedChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = this.quantities.qtyAcceptedNew;
        }
        if (this.quantities.qtyRejectedChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyRejected = this.quantities.qtyRejectedNew;
        }
        if (this.quantities.qtyMrbChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyMrb = this.quantities.qtyMrbNew;
        }
        if (this.quantities.qtyScrapChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyScrap = this.quantities.qtyScrapNew;
        }
        if (this.quantities.qtyDestroyedChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed = this.quantities.qtyDestroyedNew;
        }
        this.inspectionComplete();
    }

    // Old viewAuditTrail method - Commented out as new generic tip-audit-trail component is now used via history icon
    // viewAuditTrail() {
    //     if (this.domain.modifiedRiIdentRec.riRecord) {
    //         let params: RiAuditTrailModalParams = {
    //             "risn":         this.domain.modifiedRiIdentRec.riRecord.risn,
    //             "receiverNum":  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
    //             "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit
    //         };
    //         this.riAuditTrail.loadComponent().then(element => {
    //             element.openRiAuditTrailModal(params);
    //         })
    //     }
    // }

    openRIAssociatedSubTierModal() {
        let prevAssociatedSubtiersRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "riRecordPk":   this.domain.currentSelectedRI.riRecordPk
        };
        this.angularDataService.getAssociatedSupplierSubtiersList(prevAssociatedSubtiersRequestDTO).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    const subtiers = data.subtiers ? data.subtiers : [];
                    this.domain.associatedSubtiersIndices = [];
                    for (var i = 0; i < subtiers.length; i++) {
                        this.domain.associatedSubtiersIndices.push(i);
                        subtiers[i].associatedToReceipt = true;
                        subtiers[i].supplierNumber = subtiers[i].subTierNumber;
                        subtiers[i].supplierName = subtiers[i].subTierName;
                    }
                    this.domain.riAssociatedSubTierSuppliersGridData.set(subtiers);
                }
                this.riAssociatedSubTierSuppliersListing.loadComponent().then(element => {
                    element.openRIAssociatedSubTierSuppliersListingModal();
                })
            });
    }

    RIAssocaitedSubTierSuppliersCLickOk() {
        this.validateAssociatedSubTierSuppliers().then(response => {
            if (response) {
                let riSubTierAssociations: RiSubTierAssociation[] = [];
                var i = 0;
                for (; i < this.domain.currentSelectedAssociatedSubTierSuppliers.length; i++) {
                    let associatedSubTier: RiSubTierAssociation = {};
                    let index = riSubTierAssociations.findIndex(row => row.subTierNumber === this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierNumber);
                    if (index != -1) {
                        continue;
                    }
                    associatedSubTier.riRecordPk = this.domain.currentSelectedRI.riRecordPk;
                    associatedSubTier.businessUnit = this.userData.businessUnit;
                    associatedSubTier.subTierName = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierName;
                    associatedSubTier.subTierNumber = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierNumber;
                    riSubTierAssociations.push(associatedSubTier);
                }
                let params: SaveRiSubTierAssociationRequestDTO = {
                    "riRecordPk":            this.domain.currentSelectedRI.riRecordPk,
                    "riSubTierAssociations": riSubTierAssociations,
                    "businessUnit":          this.userData.businessUnit
                };
                this.nonTraceableResultService.saveRiSubTierAssociation(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
        });
    }

    RIAssociatedSubTierSuppliersClickCancel() {
        // do nothing here
    }

    disableAddToSupplier() {
        return (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedInsp == 'F');
    }

    allowGenerateNc() {
        return !this.fieldReadOnly && !this.domain.recordIsEdited && this.domain.riSetup.usingNcTrace === 'T'
            && this.domain.riIdentRec && this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.qtyMrb > 0
            && this.getInspStatus() == 'S';
    }

    quantityDisabled() {
        return (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedQty == 'F');
    }

    setEditorConfigForLotRes() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.valueChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };

        setHtmlConfigToComponent(this.lotResultEditor(), editorConfig);
    }

    setEditorConfigForScopeFai() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 400
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.scopeMemoTextEditor(), editorConfig);
    }

    setScreenViewOnly() {
        this.fieldReadOnly = true;
        let uiView = this.getNonTraceableResultUILayoutView();
        super.setScreenViewOnly(uiView);
        this.inspectorsRemarksSettings.isViewOnly = true;
        this.faiScopeSettings.isViewOnly = true;
    }

    printLabel() {
        this.riLabel.loadComponent().then(element => {
            element.openRiLabelModal();
        })
    }

    openLocationCodeFindForm() {
        this.locationFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].locateCode) {
            this.domain.modifiedRiIdentRec.riRecord.locationAccept = selectedRows[0].locateCode;
            this.valueChanged();
        }
    }

    initNonTraceableResultUISortingOptions() {
        let self = this;
        this.sortableOptionsRIDrawer = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.RIDrawerView().map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRINonTraceResult(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView().map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRINonTraceResult(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsInspQualityView = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.inspectedQuantityView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRINonTraceResult(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsQualityView = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.quantityView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRINonTraceResult(self);
                }
                this.updating = false;
            }
        };
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig || this.riParametersDomain.recordIsEdited || (this.isFromRiUIConfig && this.riParametersDomain.isScreenReadOnly)) {
            this.sortableOptionsRIDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
            this.sortableOptionsInspQualityView = {
                "disabled": true};
            this.sortableOptionsQualityView = {
                "disabled": true};
        }
    }

    updateRINonTraceResult(self) {
        console.log('updateRiIdentifciation');

        let uiLayout = this.getNonTraceableResultUILayoutView();
        let uiLayoutString = JSON.stringify(uiLayout, getCircularReplacer());
        self.riParametersDomain.nontraceableResultUILayout = uiLayoutString;
        self.riParametersDomain.nontraceableResultUILayoutChanged = true;
        self.riParametersDomain.recordIsEdited = true;
    }

    clickConfiguration() {
        let params = {
            "receiverNumber": this.domain.modifiedRiIdentRec.riRecord.receiverNum,
            "businessUnit":   this.userData.businessUnit};
        return firstValueFrom(this.nonTraceableResultService.getConfigurationForNonTraceableRI( params )).then( data =>{
            if ( data.message ) {
                if ( data.message == "NO_RECORD_FOUND" ) {
                    this.createTc();
                } else {
                    this.warningMessage = data.message;
                    showModal(this.warningMess().nativeElement);
                }
            } else {
                if ( data.snUpperLevel) {
                    let params = {
                        "receiverNumber": this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                        "snSetup":        this.snSetup,
                        "snPwadmin":      this.snPwadmin,
                        "accessType":     "E",
                        "stateToReturn":  "/app/receivinginspection/nontraceableresult"
                    };
                    if ( this.previousState.indexOf( 'shopfloorexecution' ) !== -1 ) {
                        this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail'], params);
                    } else {
                        this.navigate(['/app/traceableconfiguration/tcdetail'], params);
                    }
                } else {
                    this.createTc();
                }
            }
        } );
    }

    createTc() {
        this.tccData = {};
        this.tccTopView.set(this.nonTraceableResultService.getTccTop(this));
        this.tccMiddleView.set(this.nonTraceableResultService.getTccMiddle(this));
        this.tccBottomView.set(this.nonTraceableResultService.getTccBottom(this));
        let combinedArrayOfAllSection = [ this.tccTopView(), this.tccMiddleView(), this.tccBottomView() ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.startCreateConfig();
        this.assignViewDataSourcesTc(this.tccTopView(), this.tccMiddleView(), this.tccBottomView());
        this.refreshDataSource.set(this.refreshDataSource() + 1);
        showModal(this.sfeSnCreateConfigModal().nativeElement);
    }

    override valueChanged() {
        super.valueChanged();
        this.refreshDataSource.set(this.refreshDataSource() + 1);
    }

    assignViewDataSourcesTc(tccTopView, tccMiddleView, tccBottomView) {
        this.assignUILayoutDataSources(tccTopView);
        this.assignUILayoutDataSources(tccMiddleView);
        this.assignUILayoutDataSources(tccBottomView);
    }

    startCreateConfig() {
        this.tccData.workOrder = this.domain.modifiedRiIdentRec.riRecord.workOrder ? this.domain.modifiedRiIdentRec.riRecord.workOrder : (this.snSetup ? this.snSetup.substWorkOrder : 'N/A');
        this.tccData.partNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
        this.tccData.partRevision = this.domain.modifiedRiIdentRec.riRecord.partRevision ? this.domain.modifiedRiIdentRec.riRecord.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.quantity = this.domain.modifiedRiIdentRec.riRecord.lotQty ? this.domain.modifiedRiIdentRec.riRecord.lotQty : 1;
        this.tccData.lotCode = '';
        this.tccData.dateCode = '';
        this.tccData.heatCode = '';
        this.tccData.traceCode = '';
        this.lookUpUIElementById.get("tccOperationCode").isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        this.tccData.receiverNum = this.domain.modifiedRiIdentRec.riRecord.receiverNum;
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        let self = this;
        this.defaultOperationWarningMessage = self.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC;
        this.assignViewDataSourcesTc(this.tccTopView(), this.tccMiddleView(), this.tccBottomView());
        this.refreshDataSource.set(this.refreshDataSource() + 1);
        this.getUserPreference().then(() => {
            if (self.enableDefaultOperationCodeForNewTC && self.promptWhenSNAssignTCCreateIsInited) {
                showModal(this.warningMessYesNoUseDefaultOperation().nativeElement);
                self.defaultOperationWarningMessage = self.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC;
            } else if (self.enableDefaultOperationCodeForNewTC) {
                self.useDefaultOpCode(true);
            } else if (!self.enableDefaultOperationCodeForNewTC) {
                self.useDefaultOpCode(false);
            }
        });
    }

    validateData() {
        if (!this.tccData.partNumber || !this.tccData.workOrder) {
            let warningMessage = this.getVariMessage('PLEASE_ENTER_A_WORK_ORDER_AND_PART_NUMBER_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (!this.tccData.operationCode) {
            let warningMessage = this.getVariMessage('PLEASE_ENTER_AN_OPERATION_CODE_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                setTimeout(() => {
                    $('#tccOperationCode').focus();
                }, 100);
            });
            return false;
        }
        return true;
    }

    retrivePartRev() {
        if (!this.validateData()) {
            return;
        }
        hideModal(this.sfeSnCreateConfigModal().nativeElement);

        let params = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.domain.modifiedRiIdentRec.riRecord.workOrder,
            "partNumber":   this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "businessUnit": this.userData.businessUnit,
            "partRevision": this.domain.modifiedRiIdentRec.riRecord.partRevision
        };
        return firstValueFrom(this.nonTraceableResultService.getConfigurationPartRev(params)).then(data => {
            this.configurationPartRev = data.partRev ? data.partRev : this.domain.modifiedRiIdentRec.riRecord.partRevision ?
            this.domain.modifiedRiIdentRec.riRecord.partRevision : this.snSetup.substPartRev;
            if (data.message) {
                if (data.message == "NO_TC_BOM_FOUND") {
                    this.partRevWarningMessage.set(this.getVariMessage('NO_TC_BOM_FIND_WANT_TO_YES_NO'));
                    showModal(this.noTcBomWarningMessYesNo().nativeElement);
                } else if (data.message == "SINGLE_TC_BOM_FOUND") {
                    let warningMessage = this.getVariMessage('SINGLE_TC_BOM_FIND_WANT_TO_YES_NO');
                    warningMessage = warningMessage.replace("%1%", this.configurationPartRev);
                    this.partRevWarningMessage.set(warningMessage);
                    showModal(this.singleTcBomWarningMessYesNo().nativeElement);
                } else if (data.message == "MULTIPLE_TC_BOM_FOUND") {
                    this.snBOMUpperList = data.snBOMUpperList;
                    this.multipleTCBom = true;
                    if (this.snBOMUpperList.length > 0) {
                        this.selectBOMPartRevGrid().getGridInstance().selectRows([this.snBOMUpperList[0]], false);
                    }
                    showModal(this.bomPartRevisionModal().nativeElement);
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.createTCConfig();
            }
        });
    }

    noTcBomModalResponseYes() {
        this.onlyCreateSNUpper = true;
        this.createTCConfig();
    }

    noTcBomWarningResponse() {
        hideModal(this.noTcBomWarningMessYesNo().nativeElement);
        hideModal(this.sfeSnCreateConfigModal().nativeElement);
    }

    singleTcBomWarningResponse() {
        hideModal(this.singleTcBomWarningMessYesNo().nativeElement);
        hideModal(this.sfeSnCreateConfigModal().nativeElement);
    }

    singleTcBomModalResponseYes() {
        this.createTCConfig();
    }

    getUserPreference() {
        let params = {
            "loginId": this.userData.loginId};
        return  firstValueFrom(this.nonTraceableResultService.getUserPref(params)).then(result => {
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
        hideModal(this.warningMessYesNoUseTraceableBom().nativeElement);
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
        hideModal(this.warningMessYesNoUseDefaultOperation().nativeElement);
    }

    createTCConfig() {
        this.createConfig();
    }

    createConfig(useTraceableBomConfirmed?) {
        $log.info("createConfig");
        //Ask user to use traceable config BOM
        if (!useTraceableBomConfirmed) {
            if (this.tccData.useTraceBom === 'F' && this.snPwadmin.promptUserForBom === 'T') {
                showModal(this.warningMessYesNoUseTraceableBom().nativeElement);
                this.warningMessage = this.lang().DO_YOU_WANT_TO_USE_BOM;
                return;
            }
        }
        let self = this;
        let params = lodash.cloneDeep(this.tccData);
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
        this.nonTraceableResultService.createTc(params).subscribe((data) => {
            self.failedSerialList = [];
            if (data.message) {
                if (data.message == "INVALID_OPERATION_CODE") {
                    if (self.snSetup.operationValidate === 'V' || self.snSetup.operationValidate === 'N') {
                        self.validationWarningMessage = self.lang().WARNING_ENTER_VALID_OPERATION_CODE;
                        self.tccData.operationCode = "";
                        self.operationCodeField = true;
                        showModal(this.validationWarningMess().nativeElement);
                    }
                    if (self.snSetup.operationValidate === 'L') {
                        self.validationWarningMessage = self.lang().SOFT_OPERATION_CODE_YES_NO;
                        self.operationCodeField = true;
                        showModal(this.validationWarningMessYesNo().nativeElement);
                    }
                } else if (data.message == "NO_TRACEABLE_BOM_FOR_PN") {
                    self.validationWarningMessage = self.lang().NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    self.NO_TRACEABLE_BOM_FOR_PN = true;
                    showModal(this.validationWarningMessYesNo().nativeElement);
                } else {
                    self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                for (let responseRows in data.receiverSerialNumberList) {
                    for (let rows in self.domain.RINonTraceableResultData) {
                        if (self.domain.RINonTraceableResultData[rows].beginningSn === data.receiverSerialNumberList[responseRows].beginningSn) {
                            self.domain.RINonTraceableResultData[rows].configCreated = data.receiverSerialNumberList[responseRows].configCreated;
                        }
                    }
                }
                this.isConfigurationCreated = true;
                self.canCreateConfig = self.canCreateConfiguration();
                this.refreshDataSource.set(this.refreshDataSource() + 1);
            }
        });
    }

    cancelPartRevSelect() {
        hideModal(this.bomPartRevisionModal().nativeElement);
        hideModal(this.sfeSnCreateConfigModal().nativeElement);
    }

    partRevFromModal() {
        this.createConfig(true);
    }

    getSnSetup() {
        let self = this;
        return firstValueFrom(this.receivingInspectionService.getSnSetup()).then(data => {
            $log.info('getSnSetup: ', data);
            let message = data.message;
            if (message) {
                self.messageDialogBoxService.show(self.getVariMessage(message), self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.snSetup = data.snSetup;
            }
        });
    }

    canCreateConfiguration() {
        let enableConfigButton = false;
        if (!(this.domain.riPwAdmin && this.domain.riSetup && this.snSetup)) {
            return false;
        }

        if(this.isConfigurationCreated) {
            enableConfigButton = (this.domain.riPwAdmin.allowConfigUpdate === 'T' && this.domain.riSetup.enableConfigUpdate == 'T') ? true : false;
        } else {
            enableConfigButton = (this.domain.riPwAdmin.allowConfigCreate === 'T');
        }

        return enableConfigButton;
    }

    openOperationFind () {
        this.opFindParams = {};
        this.opFindParams["appliesTo"] = [ "APPLIES_TO_ROUTING" ];
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm()
        })
    }

    selectOperationFind ( selectedRow: OperationFindFormEvent ) {
        if ( selectedRow ) {
            this.tccData.operationCode = selectedRow[0].operationCode;
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        }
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

    isConfigurationCreatedForCurrentRecord() {
        if(!this.domain.currentSelectedRI || isNullOrEmptyString(this.domain.currentSelectedRI.receiverNum)) {
            this.canCreateConfig = false;
            this.refreshDataSource.set(this.refreshDataSource() + 1);
            return;
        }

        this.isConfigurationCreated = false;
        let params = {
            "receiverNumber": this.domain.currentSelectedRI.receiverNum,
            "businessUnit":   this.userData.businessUnit};

        firstValueFrom(this.nonTraceableResultService.getConfigurationForNonTraceableRI( params )).then( data =>{
            if ( data.message ) {
                this.isConfigurationCreated = false;
            } else {
                this.isConfigurationCreated = data.snUpperLevel ? true : false;
            }

            this.canCreateConfig = this.canCreateConfiguration();
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });
    }
}
