'use strict';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, ViewChild, signal, computed, effect, viewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtResultsCommonController } from '../gtResultsCommon.controller';
import { GtProcessPmResultsService } from './gtProcessPmResults.service';
import { GtResultsService } from '../gtResults.service';
import { GtProcessService } from '../../gtProcess.service';
import { GtProcessDomain } from '../../gtProcess.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import * as lodash from 'lodash';
import { GtProcCalibPmResultsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LinkedNcCreationParams, LinkedNcCreationParentRecordType, LinkedNcEmittedEventsType, TipLinkedNcCreationPromptComponent } from '../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component';
import { dateToFrmtDate, dateToFrmtDateDetailed, formatDateWithCurrentTime, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { GtUpdateCaliResultsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtUpdateCaliResultsRequestDTO.model';
import { GtUpdateCaliResultsRequestObj } from 'src/sm_client/app/common/dataservice/dto/gtUpdateCaliResultsRequestObj.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { StandardTextFindFormComponent, StandardTextFindFormOkClickEvent } from 'src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.component';
import dxDataGrid from 'devextreme/ui/data_grid';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { StandardToolUsedObj } from 'src/sm_client/app/common/dataservice/dto/standardToolUsedObj.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GtCalibStdToolSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalibStdToolSaveUpdateRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import dxHtmlEditor, { ValueChangedEvent } from 'devextreme/ui/html_editor';
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { MaintenanceDetailsComponent } from '../../../gageAndTool/common/maintenanceDetails-angular/maintenanceDetails.component';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { GtPreventMaintenance } from 'src/sm_client/app/common/dataservice/domain/gtPreventMaintenance.model';
import { StandardToolUsedHistoryObj } from 'src/sm_client/app/common/dataservice/dto/standardToolUsedHistoryObj.model';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TipQaUiSignalComponent } from '../../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';

@Component({
    selector: 'gt-process-pm-results',
    templateUrl: './gtProcessPmResults.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipQaUiSignalComponent,
        StandardTextFindFormComponent,
        AssetNumberFindFormComponent,
        LocationFindFormComponent,
        SupplierFindFormComponent,
        TipLinkedNcCreationPromptComponent,
        TipInfoDrilldownComponent,
        ReassigneeFindFormComponent,
        MaintenanceDetailsComponent
    ],})

export class GtProcessPmResultsComponent extends GtResultsCommonController implements OnInit, OnDestroy, AfterViewInit {

    // Signal properties
    maintSchedulingGridData = signal<GtPreventMaintenance[]>([]);
    historyList = signal<StandardToolUsedHistoryObj[]>([]);
    maintSchedulingGridConfig = signal<TipGridConfig<any> | undefined>(undefined);
    generalFields = signal<TipQaUiElement[]>([]);
    remarkText = signal<string>(''); // Signal for DxHtmlEditor binding
    stdToolNumDataGrid = viewChild<GridComponent>('stdToolNum');
    maintSchedulingDataGrid = viewChild<GridComponent>('maintScheduling');

    // GRID_CONTAINERS_GENERIC_NAMES properties
    maintSchedulingContainer: GRID_CONTAINERS_GENERIC_NAMES;
    maintSchedulingGenericName: GRID_CONTAINERS_GENERIC_NAMES;

    // Boolean flags
    loadDataFlag: boolean;
    userAcceptedAllWarnings: boolean;
    skipPassFailValidation: boolean;
    toolValidWarningAccepted: boolean;
    pmResultDataModified: boolean;
    isLoadingMemoData: boolean = false; // Flag to prevent false change detection during data loading
    validData: boolean;
    isContentLoaded: boolean;

    // Object properties
    orignalPrevMaintRec: GtUpdateCaliResultsRequestObj;
    gtMaster: GtMaster;
    inspectorsRemarksSettings: TipAttachmentSettings;
    lookUpUIElementById: any;

    // String array properties
    savedDataWarningMsgs: string[];

    // String properties
    warningYesNoMessage: string;
    critCodeString: string;
    focusId: string;
    warningYesNoMessage2: string;

    // Number properties
    gridKey: any;
    selectedRelationIndex: number;
    prevAttachGrp: number;

    // ViewChild decorators
    @ViewChild("inspectorsRemarks") inspectorsRemarksAttachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild('inspRemarkContainer') inspRemarkContainerEditorComponent: DxHtmlEditorComponent;
    @ViewChild('historyDataGrid') historyDataGrid: GridComponent;

    // LazyLoadedChildHelper properties
    supplierFindFormComponent = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    locationFindFormComponent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    standardTextFindFormComponent = new LazyLoadedChildHelper<StandardTextFindFormComponent>();
    linkedNcCreationPrompt = new LazyLoadedChildHelper<TipLinkedNcCreationPromptComponent>();
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    reassigneeFindFormComponent = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    maintenanceDetails = new LazyLoadedChildHelper<MaintenanceDetailsComponent>();

    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindFormComponent.componentSetter(element);
    }
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindFormComponent.componentSetter(element);
    }
    @ViewChild(StandardTextFindFormComponent) set standardTextFindFormInit(element: StandardTextFindFormComponent) {
        this.standardTextFindFormComponent.componentSetter(element);
    }
    @ViewChild(TipLinkedNcCreationPromptComponent) set linkedNcCreationPromptInit(element: TipLinkedNcCreationPromptComponent) {
        this.linkedNcCreationPrompt.componentSetter(element);
    }
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownFormInit(component: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(component);
    }
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(component: ReassigneeFindFormComponent) {
        this.reassigneeFindFormComponent.componentSetter(component);
    }
    @ViewChild(MaintenanceDetailsComponent) set maintenanceDetailsInit(element: MaintenanceDetailsComponent) {
        this.maintenanceDetails.componentSetter(element);
    }

    constructor(public gtProcessPmResultsService: GtProcessPmResultsService, public gtResultsService: GtResultsService, public gtProcessService: GtProcessService, public domain: GtProcessDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router, public navigationService: NavigationService, public angularDataService: AngularDataService) {
        super("gtProcessPmResults", domain, gtResultsService, angularDataService, navigationService, tipSharedService, gtProcessService, notificationService, router);

    }

    ngOnInit(): void {
        super.onInit();
        this.stdToolNumGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_STD_TOOL_NUM_CONTAINER;
        this.stdToolNumGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_STD_TOOL_NUM_GENERIC_NAME;
        this.stdToolNumGridData.set([]);

        this.maintSchedulingContainer = GRID_CONTAINERS_GENERIC_NAMES.MAINT_SCHEDULING_CONTAINER;
        this.maintSchedulingGenericName = GRID_CONTAINERS_GENERIC_NAMES.MAINT_SCHEDULING_GENERIC_NAME;
        this.maintSchedulingGridData.set([]);

        this.historyListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GENERIC_NAME;
        this.historyList.set([]);
        this.loadDataFlag = true;
        this.parentScope = this;
        this.isContentLoaded = false;
        this.currentPrevMaintRec = {};

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.performSave();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.initializeData();
        });

        this.subscribeToEventQueueService(this.domain,  'GT_PROCESS_CHANGED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        } );

        this.initializeData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.stdToolNumGridHelper.set(new GridHelper(this.tipSharedService.angularDataService, this.stdToolNumGridContainer, this.stdToolNumGenericName, this.stdToolNumDataGrid().getGridInstance()));
        this.auditListGridHelper.set(new GridHelper(this.tipSharedService.angularDataService, this.historyListGridContainer, this.historyListGenericName, this.historyDataGrid.getGridInstance()));
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                this.stdToolNumGridConfig.set(this.getListGridConfig(this));
                this.maintSchedulingGridConfig.set(this.getMaintScheGridConfig());
            });
        } else {
            this.stdToolNumGridConfig.set(this.getListGridConfig(this));
            this.maintSchedulingGridConfig.set(this.getMaintScheGridConfig());
        }
        this.setAttachmentSettings();
        this.setEditorConfig();
        this.isContentLoaded = true;
    }

    initializeData(): void {
        this.savedDataWarningMsgs = [];
        this.userAcceptedAllWarnings = false;
        this.skipPassFailValidation = false;
        this.toolValidWarningAccepted = false;
        this.pmResultDataModified = false;
        this.domain.recordEdited.set(false);
        this.getStandardToolNumbers();
        this.loadPmSchedulingGridData().then( () => {
            this.loadData();
        });
    }

    covertDateFieldsForUI(): void {
        if (this.currentPrevMaintRec) {
            this.currentPrevMaintRec.dateModifiedString = dateToFrmtDateDetailed(this.currentPrevMaintRec.dateModified);
            this.currentPrevMaintRec.completeDate = frmtDateToDate(this.currentPrevMaintRec.completeDate);
            this.currentPrevMaintRec.calDueDate = frmtDateToDate(this.currentPrevMaintRec.calDueDate);
            this.currentPrevMaintRec.nextCalDate = frmtDateToDate(this.currentPrevMaintRec.nextCalDate);
            this.currentPrevMaintRec.startDate = frmtDateToDate(this.currentPrevMaintRec.startDate);
        }
    }

    covertDateFieldsForDB(rec: any): any {
        rec = lodash.cloneDeep(rec);
        if (!lodash.isEmpty(rec)) {
            rec.completeDate = formatDateWithCurrentTime(rec.completeDate);
            rec.calDueDate = dateToFrmtDate(rec.calDueDate);
            rec.nextCalDate = dateToFrmtDate(rec.nextCalDate);
            rec.startDate = formatDateWithCurrentTime(rec.startDate);
        }
        return rec;
    }

    loadData(): void {
        if (this.domain.gtSelectRow().gtsn > 0 && this.domain.gtSelectRow().businessUnit) {
            let params: GtProcCalibPmResultsRequestDTO = {
                "gtsn":         this.domain.gtSelectRow().gtsn,
                "businessUnit": this.domain.gtSelectRow().businessUnit,
                "toolNum":      this.domain.gtSelectRow().toolNum
            };
            this.gtProcessPmResultsService.getGtCalibrationRecord(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal("#gtPrevMaintResultsWarningModal");
                } else {
                    this.currentPrevMaintRec = data;
                    this.prevAttachGrp = this.currentPrevMaintRec.attachmentGrp;
                    this.currentPrevMaintRec.siteCodeList = [];
                    this.currentPrevMaintRec.passOrFailDropdownList = ['', 'P', 'F'];
                    this.orignalPrevMaintRec = lodash.cloneDeep(data);
                    this.gtMaster = this.currentPrevMaintRec.gtMasterRec ? this.currentPrevMaintRec.gtMasterRec : {};
                    this.checkSupplier();
                    this.inspectorsRemarksSettings.attachmentGrp = this.currentPrevMaintRec ? this.currentPrevMaintRec.attachmentGrp : 0;
                    this.covertDateFieldsForUI();
                    this.loadCalResults();
                    this.loadUILayouts();
                    this.loadResultRemarks();
                    if (this.tipSharedService.navigationService.getCurrentParams().ncNumber && this.tipSharedService.navigationService.getCurrentParams().ncStatus && this.loadDataFlag) {
                        this.loadDataFlag = false;
                        let eventParams: LinkedNcEmittedEventsType = {
                            ncRecord: {
                                ncNumber: this.tipSharedService.navigationService.getCurrentParams().ncNumber,
                                ncStatus: this.tipSharedService.navigationService.getCurrentParams().ncStatus,
                                ncsn: this.tipSharedService.navigationService.getCurrentParams().ncsn,
                            },
                            selectedLetters: null
                        }
                        this.createLinkedNcCallback(eventParams);
                    }
                }
            });
        } else {
            this.currentPrevMaintRec = {};
            this.orignalPrevMaintRec = {};
            this.prevAttachGrp = 0;
            this.loadUILayouts();
        }
    }

    loadPmSchedulingGridData(): Promise<unknown> {
        if (this.domain.gtSelectRow().gtsn > 0 && this.domain.gtSelectRow().businessUnit) {
            let params: GtProcCalibPmResultsRequestDTO = {
                "gtsn":         this.domain.gtSelectRow().gtsn,
                "businessUnit": this.domain.gtSelectRow().businessUnit,
                "toolNum":      this.domain.gtSelectRow().toolNum
            };
            return firstValueFrom(this.gtProcessPmResultsService.getGtPmSchedulingList(params)).then(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal("#gtPrevMaintResultsWarningModal");
                } else {
                    this.maintSchedulingGridData.set(data.gtPreventMaintenanceList || []);
                }
            });
        } else {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
    }

    loadUILayouts(): void {
        this.defaultUiFields();
        let uiView: TipQaUiElement[][] = this.getUILayoutView();
        if (!this.objectIsEmpty(this.currentPrevMaintRec) && !this.objectIsEmpty(this.domain.gtSelectRow())) {
            uiView.forEach(view => {
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view);
            });
        }
        this.lookUpUIElementById = super.createAndLoadLookUpMap(uiView);
        if (!this.currentPrevMaintRec.gtMasterRec) {
            this.currentPrevMaintRec.gtMasterRec = {};
        }
        this.enableDisableShowHideFields(this.lookUpUIElementById, this.currentPrevMaintRec.gtMasterRec, "P", this.maintSchedulingGridData());
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
            if (!this.screenIsReadOnly()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.gtSelectRow().gtsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal('#gtPrevMaintResultsWarningModal');
                        } else if ( data.isLocked && this.domain.lockedByOther()) {
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                showModal('#gtPrevMaintResultsWarningModal');
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.gtSelectRow());
                        }
                    }
                });
            }
        }
    }

    setScreenViewOnly(): void {
        let uiView: TipQaUiElement[][] = this.getUILayoutView();
        super.setScreenViewOnly(uiView);
    }

    setAttachmentSettings(): void {
        this.inspectorsRemarksSettings = {
            "isViewOnly":          this.isReadOnlyOrNoEditClsAccess(),
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.inspectorsRemarksSettings);
        this.domain.allAttachmentBar = [ this.inspectorsRemarksAttachmentBarComponent ];
    }

    loadResultRemarks(): void {
        this.currentPrevMaintRec.isRemarkRevised = 'F';
        this.isLoadingMemoData = true; // Disable change detection during memo loading
        this.getMemoText(this.currentPrevMaintRec.calRecMtsn).then(data => {
            this.currentPrevMaintRec.remarkText = data;
            this.orignalPrevMaintRec.remarkText = data;
            // Update the signal bound to the editor
            this.remarkText.set(data);
            // Use setTimeout to ensure Quill has time to process the content before re-enabling change detection
            setTimeout(() => {
                this.isLoadingMemoData = false;
            }, 100);
        }).catch(err => {
            this.isLoadingMemoData = false; // Re-enable change detection even on error
            this.warningMessage = this.getVariMessage(err);
            showModal("#gtPrevMaintResultsWarningModal");
        });
    }

    inspectorsRemarksSaveEvent(attachmentGrp: number): void {
        this.currentPrevMaintRec.attachmentGrp = attachmentGrp;
        this.inspectorsRemarksSettings.attachmentGrp = this.currentPrevMaintRec.attachmentGrp;
        this.screenDataModified();
    }

    getListGridConfig(self): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.stdToolNumGridContainer);
        gridConfig.columns = this.gtResultsService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.height = 300;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || !self.hasEditClsAccess()) {
                e.component.columnOption("toolNum", "allowEditing", false);
            } else {
                e.component.columnOption("toolNum", "allowEditing", true);
            }
            e.component.selectRows([ e.data ], false);
        };
        gridConfig.onRowRemoved = (e) => {
            this.toolGridDataModified();
        };
        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
        };
        gridConfig.stateStoring = this.stdToolNumGridHelper().initGridStateStoring();
        gridConfig.toolbar = this.stdToolNumGridHelper().getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getUILayoutView(): TipQaUiElement[][] {
        return [ this.generalFields() ];
    }

    defaultUiFields(): void {
        this.generalFields.set([ {
            "id":                "startDate",
            "elementType":       "date",
            "displayLabelID":    "DATE_STARTED",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentPrevMaintRec,
            "bindValue":         "startDate",
            "ngChangeEvent":     this.screenDataModified.bind(this),
        },
        {
            "id":                      "supplier",
            "elementType":             "searchableinput",
            "displayLabelID":          "SUPPLIER",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSource":              this.currentPrevMaintRec,
            "bindValue":               "supplier",
            "ngClickEvent":            this.handleSupplierFindForm.bind(this),
            "isRequiredIconVisible":   false,
            "ngChangeEvent":           this.screenDataModified.bind(this),
            "ngBlurEvent":             this.checkSupplier.bind(this),
            "isDrilldown":             true,
            "drilldownClickEvent":     this.supplierDrillDownOpen.bind(this)

        },
        {
            "id":                    "siteCode",
            "elementType":           "dropdown",
            "displayLabelID":        "SITE_CODE",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSource":            this.currentPrevMaintRec,
            "bindValue":             "siteCode",
            "isRequiredIconVisible": false,
            "ngChangeEvent":         this.screenDataModified.bind(this),
            "dropdownselection":     "siteCodeList",
            "helpdoc_key":           "SITE_CODE"
        },
        {
            "id":                "cirtificateNumber",
            "elementType":       "input",
            "displayLabelID":    "CERTIFICATE_NUMBER",
            "isVisible":         true,
            "isReadOnly":        true,
            "dataSource":        this.currentPrevMaintRec,
            "bindValue":         "cirtificateNumber",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "helpdoc_key":       "CERTIFICATE_NUMBER"
        },
        {
            "id":                "completeDate",
            "elementType":       "date",
            "displayLabelID":    "DATE_PM_COMPLETED",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentPrevMaintRec,
            "bindValue":         "completeDate",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "helpdoc_key":       "DATE_CALIBRATION_COMPLETED"
        },
        {
            "id":                "endLogin",
            "elementType":       "mixedcasesearchableinput",
            "displayLabelID":    "COMPLETED_BY",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentPrevMaintRec,
            "bindValue":         "endLogin",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "ngClickEvent":      this.openAssignedToFindForm.bind(this),
            "helpdoc_key":       "COMPLETED_BY"
        },
        {
            "id":                "passOrFail",
            "elementType":       "dropdown",
            "displayLabelID":    "PASS_OR_FAIL",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentPrevMaintRec,
            "dropdownselection": "passOrFailDropdownList",
            "bindValue":         "passOrFail",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "isRequired":        this.domain.gtType.reqPassFail == 'P'
        },
        {
            "id":                    "ncNumber",
            "elementType":           "input",
            "displayLabelID":        "NC_NUMBER",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSource":            this.currentPrevMaintRec,
            "bindValue":             "ncNumber",
            "externalLinkEvent":     this.navigateToNcRecordForPm.bind(this),
            "showSearch":            false,
        },
        {
            "id":             "ncStatus",
            "elementType":    "input",
            "displayLabelID": "NC_STATUS",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.currentPrevMaintRec,
            "bindValue":      "ncStatus",
        },
        {
            "id":              "startedBy",
            "elementType":     "input",
            "displayLabelID":  "STARTED_BY",
            "isVisible":       true,
            "isReadOnly":      true,
            "dataSource":      this.currentPrevMaintRec,
            "bindValue":       "startedBy",
        },
        {
            "id":             "whoModified",
            "elementType":    "input",
            "displayLabelID": "REVISED_BY",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.currentPrevMaintRec,
            "bindValue":      "whoModified",
        },
        {
            "id":             "dateModifiedString",
            "elementType":    "input",
            "displayLabelID": "DATE_REVISED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.currentPrevMaintRec,
            "bindValue":      "dateModifiedString",
        },
        {
            "id":                      "toolStatus",
            "elementType":             "codeWithDescription",
            "displayLabelID":          "TOOL_STATUS",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSource":              this.currentPrevMaintRec,
            "dropdownselection":       "statusList",
            "bindValue":               "toolStatus",
            "codePropertyName":        "gtStatusCode",
            "descriptionPropertyName": "statusDesc",

        },
        {
            "id":                    "locationCode",
            "elementType":           "searchableinput",
            "displayLabelID":        "LOCATION_CODE",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSource":            this.currentPrevMaintRec,
            "bindValue":             "locationCode",
            "ngClickEvent":          this.openLocationFind.bind(this),
            "isRequiredIconVisible": false,
        }
    ]);
    }

    checkSupplier(): void {
        if (this.currentPrevMaintRec && this.currentPrevMaintRec.gtsn > 0  && this.currentPrevMaintRec.supplier && this.currentPrevMaintRec.gtMasterRec && this.currentPrevMaintRec.gtMasterRec.businessUnit ) { //&& this.currentPrevMaintRec.gtMasterRec.calIntOrExt == "E"
            this.commonValidateSupplierAndGetSiteCodes(this.currentPrevMaintRec, this.currentPrevMaintRec.supplier, this.currentPrevMaintRec.gtMasterRec.businessUnit);
        }
    }

    handleSupplierFindForm(): void {
        let params = {
            "mfgOnly": this.domain.gtType.toolMfgOnly == 'T'
        };
        this.supplierFindFormComponent.loadComponent().then(component => {
            component.showFindForm(this, params);
        });
    }

    supplierFindFormGridClickOK(selectedRows: SupplierFindFormEvent): void {
        if (lodash.size(selectedRows) > 0 && selectedRows[0].supplierNumber) {
            this.currentPrevMaintRec.supplier = selectedRows[0].supplierNumber;
            this.screenDataModified();
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        this.checkSupplier();
    }

    openLocationFind(): void {
        let lookupParams = {
            "moduleType": "GT"
        };
        this.locationFindFormComponent.loadComponent().then(component => {
            component.showFindForm(lookupParams, false);
        });
    }

    locationFindFormGridClickOK(row: LocationFindFormEvent): void {
        if (lodash.size(row) > 0 && row[0].locateCode) {
            this.currentPrevMaintRec.locationCode = row[0].locateCode;
            this.screenDataModified();
        }
    }

    openStandardRemarks(): void {
        let copyToAttachmentDTO = {
            "moduleType":    this.inspectorsRemarksSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.inspectorsRemarksSettings.businessUnit,
            "attachmentGrp": this.inspectorsRemarksSettings.attachmentGrp
        };
        this.standardTextFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, copyToAttachmentDTO, "appliesToGtResult");
        });
    }

    standardTextFindFormGridClickOK(standardText: StandardTextFindFormOkClickEvent): void {
        let newRemarkText: string;
        if (this.currentPrevMaintRec.remarkText) {
            newRemarkText = this.currentPrevMaintRec.remarkText + "\n" + standardText.memoText;
        } else {
            newRemarkText = standardText.memoText;
        }

        // Update the signal (bound to editor), currentPrevMaintRec, and orignalPrevMaintRec
        this.remarkText.set(newRemarkText);
        this.currentPrevMaintRec.remarkText = newRemarkText;
        this.orignalPrevMaintRec.remarkText = newRemarkText;

        if (standardText.attachmentGrpUpdated) {
            this.inspectorsRemarksSettings.attachmentGrp = standardText.attachmentGrp;
            this.currentPrevMaintRec.attachmentGrp = standardText.attachmentGrp;
        }
        this.currentPrevMaintRec.isRemarkRevised = 'T';
        this.screenDataModified();
    }

    performSave(): void {
        if (!this.validateBeforeSave()) {
            return;
        }
        this.saveOrCompleteCalibration(false);
    }

    validateBeforeSave(): boolean {
        if (this.domain.gtType.supValidate == 'V' && !this.currentPrevMaintRec.supplier && this.isSupplierSiteCodeEditable(this.maintSchedulingGridData())) {
            this.warningMessage = this.getVariMessage('ENTER_VALID_SUPPLIER');
            showModal("#gtPrevMaintResultsWarningModal");
            return false;
        }
        // according to TQ-2935 date PM Complete is allowed to be prior day of start date
        // if (this.currentPrevMaintRec.startDate && this.currentPrevMaintRec.completeDate &&
        //     (this.currentPrevMaintRec.startDate > this.currentPrevMaintRec.completeDate)) {
        //     this.warningMessage = this.lang().COMPLETION_DATE_CANNOT_PRECEDE_START_DATE;
        //     angular.element("#gtPrevMaintResultsWarningModal").modal("show");
        //     return false;
        // }
        return true;
    }

    validateBeforeCompletion(): void {
        if (!this.validateBeforeSave()) {
            return;
        } else if (!this.currentPrevMaintRec.passOrFail) {
            if (this.domain.gtType.reqPassFail == "P") {
                this.warningMessage = this.getVariMessage('ENTER_PASS_FAIL_VALUE_ON_REUSLTS_TAB');
                showModal("#gtPrevMaintResultsWarningModal");
                return;
            } else if (this.domain.gtType.reqPassFail == "M" && !this.skipPassFailValidation) {
                this.warningYesNoMessage = this.getVariMessage('CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB');
                showModal("#gtPmResultsYesNoWarningModal");
                return;
            }
        }
        if (this.domain.gtType.reqNcCalComplete == 'T' && this.currentPrevMaintRec.passOrFail == 'F' && !this.currentPrevMaintRec.ncNumber) {
            this.warningMessage = this.getVariMessage('FAILED_INSP_CANNOT_BE_COMPLETED_WITH_NO_LINKED_NC');
            showModal("#gtPrevMaintResultsWarningModal");
            return;
        }
        if (this.domain.gtType.reqNcClsCalComplete == 'T' && this.currentPrevMaintRec.ncStatus != 'CLS' && this.currentPrevMaintRec.ncNumber && this.currentPrevMaintRec.ncStatus) {
            this.warningMessage = this.getVariMessage('INSPECTION_CANNOT_BE_COMPLETED_WITH_AN_OPEN_LINKED_NC');
            showModal("#gtPrevMaintResultsWarningModal");
            return;
        }

        if (this.validatePassFailValueForCriteria()) {
            return;
        }

        this.saveOrCompleteCalibration(true);
    }

    validatePassFailValueForCriteria(): boolean {
        let criteriaWithEmptyPassFail = this.domain.toolCriteria.filter(item => {
            return item.passFailRequired == 'T' && isNullOrEmpty(item.passFail);
        });

        if (criteriaWithEmptyPassFail.length > 0) {
            let criteriaList = [];
            criteriaWithEmptyPassFail.forEach(item => criteriaList.push(item.critCode));
            let warning = this.getVariMessage('PASS_FAIL_VALUE_REQUIRED_ON_GT_CRITERIA_ROW');
            warning = warning.replace("%1%", criteriaList.join(", "));
            this.messageDialogBoxService.show(warning, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveOrCompleteCalibration(isComplete: boolean): void {
        if (this.domain.gtSelectRow().gtsn && this.currentPrevMaintRec.gtsn) {
            let currentPrevMaintRec: GtUpdateCaliResultsRequestObj = lodash.cloneDeep(this.currentPrevMaintRec);
            let requireSupplierValidation = this.isSupplierSiteCodeEditable(this.maintSchedulingGridData());
            this.currentPrevMaintRec.remarkText = this.removeHeadAndBodyTagsFromHTML(this.currentPrevMaintRec.remarkText);
            let params: GtUpdateCaliResultsRequestDTO = {
                "isCompleting":   isComplete ? true : false,
                "isUpdating":     !isComplete,
                "gtCalRecordDTO": this.covertDateFieldsForDB(currentPrevMaintRec),
                "userAcceptedAllWarnings":   this.userAcceptedAllWarnings,
                "gtType":                    this.domain.gtData().gtype,
                "businessUnit":              this.domain.gtSelectRow().businessUnit,
                "gtsn":                      this.domain.gtSelectRow().gtsn,
                "toolValidWarningAccepted":  this.toolValidWarningAccepted ? true : false,
                "recordType":                "PREVENTIVE_MAINTENANCE",
                "requireSupplierValidation": requireSupplierValidation
            };
            this.gtProcessPmResultsService.updateGtCalibResultRecord(params).subscribe(data => {
                if (data.message && !data.message.includes("TOOL_VALID_FAILED=") && !data.message.includes("CRIT_STATUS_VALID_FAILED=")) {
                    this.handleValidationErrors(data.message);
                } else if (data.message && data.message.includes("TOOL_VALID_FAILED=")) {
                    this.handleFailedToolValidation(data.message);
                } else if (data.message && data.message.includes("CRIT_STATUS_VALID_FAILED=")) {
                    this.handleFailedToolValidation(data.message);
                } else {
                    this.updateDmWhereUsedList();
                    this.userAcceptedAllWarnings = false;
                    this.skipPassFailValidation = false;
                    this.toolValidWarningAccepted = false;
                    this.pmResultDataModified = false;
                    this.domain.recordEdited.set(false);
                    if (isComplete) {
                        this.domain.gtSelectRow.update(row => ({ ...row, inspStatus: 'C', pmStatus: 'C' }));

                        // Update gridStateInfo.pageData to keep it synchronized with the updated record
                        if (this.domain.gridStateInfo?.pageData && !isNullOrUndefined(this.domain.gridStateInfo.currentPageIndex)) {
                            const currentPageData = this.domain.gridStateInfo.pageData.get(this.domain.gridStateInfo.currentPageIndex);
                            if (currentPageData && this.domain.currentGtRecordIndex !== undefined && this.domain.currentGtRecordIndex < currentPageData.length) {
                                currentPageData[this.domain.currentGtRecordIndex] = this.domain.gtSelectRow();
                            }
                        }

                        // Update allSelectedRows to keep cross-page selection data synchronized
                        // Use server-provided compositeKey which reflects the query context (before status change)
                        const identifierKey = this.domain.gtSelectRow().compositeKey;
                        this.updateAllSelectedRowsStatus(identifierKey, this.domain.gtSelectRow());
                    }
                    if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
                        this.unlockRecord(this.domain.gtSelectRow().gtsn);
                    }
                    this.loadPmSchedulingGridData().then( () => {
                        this.loadData();
                    });
                }
            });
        }
    }

    handleFailedToolValidation(message: string): void {
        this.critCodeString = message.split("=")[1];
        let errorMessage = "";
        if (message.includes("TOOL_VALID_FAILED=")) {
            if (this.domain.gtType.toolNumbersEntered == 'P') {
                errorMessage = this.getVariMessage('GT_COMPLETE_TOOL_VALIDATION_FAILED');
                errorMessage = errorMessage.replace("%1%", this.critCodeString);
                this.warningMessage = this.getVariMessage(errorMessage);
                showModal("#gtPrevMaintResultsWarningModal");
            } else if (this.domain.gtType.toolNumbersEntered == 'M') {
                errorMessage = this.getVariMessage('GT_COMPLETE_TOOL_VALIDATION_FAILED_YES_NO');
                errorMessage = errorMessage.replace("%1%", this.critCodeString);
                this.warningYesNoMessage = errorMessage;
                showModal("#gtPmResultsYesNoWarningModal");
            }
        } else if (message.includes("CRIT_STATUS_VALID_FAILED=")) {
            errorMessage = this.getVariMessage('GT_CRIT_STATUS_VALIDATION_FAILED');
            errorMessage = errorMessage.replace("%1%", this.critCodeString);
            this.warningMessage = this.getVariMessage(errorMessage);
            showModal("#gtPrevMaintResultsWarningModal");
        } else {
            this.warningMessage = this.getVariMessage(message);
            showModal("#gtPrevMaintResultsWarningModal");
        }
    }

    handleFailedValidation(message: string, warningLangValue: string): void {
        let failedValueString: string = message.split("=")[1];
        let errorMessage: string = "";
        errorMessage = warningLangValue;
        errorMessage = errorMessage.replace("%1%", failedValueString);
        this.warningMessage = this.getVariMessage(errorMessage);
        showModal("#gtPrevMaintResultsWarningModal");
    }

    warningYesNoClickYes(): void {
        switch (this.warningYesNoMessage) {
            case this.getVariMessage('CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB'):
                this.skipPassFailValidation = true;
                this.validateBeforeCompletion();
                break;
            case this.getVariMessage('GT_COMPLETE_TOOL_VALIDATION_FAILED_YES_NO').replace("%1%", this.critCodeString):
                this.toolValidWarningAccepted = true;
                this.validateBeforeCompletion();
                break;
            default:
                break;
        }
    }

    warningYesNoClickNo(): void {
        switch (this.warningYesNoMessage) {
            case this.getVariMessage('CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB'):
                this.skipPassFailValidation = false;
                setTimeout( () => {
                    $("#passOrFail").trigger('focus')
                }, 200);
                break;
            case this.getVariMessage('GT_COMPLETE_TOOL_VALIDATION_FAILED_YES_NO').replace("%1%", this.critCodeString):
                this.toolValidWarningAccepted = false;
                break;
            default:
                break;
        }
    }

    warningYesNoClickYes2(): void {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        hideModal('#gtPmResultsYesNoWarningModal2');
        this.showNextWarningMessage();
    }

    warningYesNoClickNo2(): void {
        hideModal('#gtPmResultsYesNoWarningModal2');
        this.doFocus();
    }

    showNextWarningMessage(): boolean {
        if (this.savedDataWarningMsgs.length) {
            let key: any = this.savedDataWarningMsgs[0];
            this.focusId = key;
            this.warningYesNoMessage2 = this.getVariMessage('YES_NO_VARIABLE');
            this.warningYesNoMessage2 = this.warningYesNoMessage2.replace("%1%", this.getVariMessage(this.lookUpUIElementById[key].displayLabelID));
            showModal('#gtPmResultsYesNoWarningModal2');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            return true;
        }
    }

    IsJsonString(str: string): boolean {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    handleValidationErrors(message: string): void {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = this.getVariMessage(message);
            showModal('#gtPrevMaintResultsWarningModal');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors: string = JSON.parse(message);
            let str: string = "";
            let errorMsg: string = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    this.validData = false;
                    this.lookUpUIElementById[key].drawRedBorder = true;
                    str = this.getVariMessage('ENTER_VALID_VARIABLE');
                    errorMsg += str.replace("%1%", this.getVariMessage(this.lookUpUIElementById[key].displayLabelID)) + '\n';
                    if (this.focusId == "") {
                        this.focusId = key;
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = this.getVariMessage(errorMsg);
                showModal('#gtPrevMaintResultsWarningModal');
            } else {
                // If there are Warnings, user must accept them to continue
                if (lodash.size(this.savedDataWarningMsgs) > 0) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    doFocus(): void {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).trigger('focus');
            this.focusId = "";
        }
    }

    allowGenerateNc(): boolean {
        let allowNcCreate: boolean = true;
        let haveFail: boolean = false;
        if (this.gtCalResultList) {
            for (let i = 0; i < this.gtCalResultList.length; i++) {
                let item = this.gtCalResultList[i];
                if (item.passFail == 'F') {
                    haveFail = true;
                }
            }
        }

        if (!this.currentPrevMaintRec || this.currentPrevMaintRec.passOrFail != 'F' || !this.currentPrevMaintRec.passOrFail || !this.domain.gtSelectRow() ||
            !this.domain.gtSelectRow().businessUnit || this.domain.gtType.usingNcTrace != 'T' || this.domain.ncPwadmin.allowDocumentCreation != 'T' || !haveFail) {
            allowNcCreate = false;
        }

        return allowNcCreate;
    }

    generateNc(): void {
        let record = lodash.cloneDeep(this.currentPrevMaintRec);

        record.partNumber = this.gtMaster.partNumber;
        record.partRevision = this.gtMaster.partRevision;
        record.owningContract = this.gtMaster.owningContract;
        record.modelNum = this.gtMaster.modelNum;
        record.location = this.gtMaster.location;
        record.poNumber = this.gtMaster.poNumber;
        record.lineNumber = this.gtMaster.lineNumber;
        record.commRefNum = this.gtMaster.commRefNum;
        record.toolNumDesc = this.gtMaster.toolNumDesc;
        this.generateNcInfo(record);
    }

    getResultsText(calResult: any): Promise<void> {
        let params: MemoRequestDTO = {
            "moduleType":   'GT',
            "businessUnit": calResult.businessUnit,
            "rStatus":      'A',
            "mtsn":         calResult.calResultMtsn
        };
        return firstValueFrom(this.gtResultsService.getMemoText(params)).then(data => {
            // TODO: Fix hlog usage - $log.info("getMemoText result: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal("#gtPrevMaintResultsWarningModal");
            } else {
                calResult.memoText = data.text;
            }
        });
    }

    getLetterFromNumber(currentNumber: number): string {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter: string = '';
        let secondLetter: string = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    generateNcInfo(record: LinkedNcCreationParentRecordType): void {
        let propertyMap = new Map<string, string>([
            ["ncPn", "partNumber"],
            ["ncPnRev", "partRevision"],
            ["ncSupplier", "supplier"],
            ["siteCode", "siteCode"],
            ["ncContract", "owningContract"],
            ["ncModelNumber", "modelNum"],
            ["ncLocation", "locationCode"],
            ["ncPo", "poNumber"],
            ["ncLn", "lineNumber"],
            ["modLinkSn", "gtsn"],
            ["ncLotQty", "1"],
            ["ncQtyNc", "1"],
            ["ncQtyInsp", "1"],
            ["ncToolNum", "toolNum"],
            ["ncToolDesc", "toolNumDesc"],
            ["gtCommRefNum", "commRefNum"]
    ]);

        let evaluations: any[] = [];
        let promises: Promise<void>[] = [];
        for (let i = 0; i < this.gtCalResultList.length; i++) {
            if (this.gtCalResultList[i].passFail == 'F') {
                promises.push(this.getResultsText(this.gtCalResultList[i]));
            }
        }
        Promise.all(promises).then( () => {
            for (let i = 0; i < this.gtCalResultList.length; i++) {
                if (this.gtCalResultList[i].passFail == 'F') {
                    evaluations.push({
                        "letter":     this.getLetterFromNumber(i),
                        "defectCode": "",
                        "ncDesc":     this.gtCalResultList[i].memoText
                    });
                }
            }
            if (evaluations.length == 0) {
                evaluations.push({
                    "letter":     'A',
                    "defectCode": "",
                    "ncDesc":     ""
                });
            }
            if (evaluations.length == 1) {
                evaluations[0].letter = 'A';
            }

            let params: LinkedNcCreationParams = {
                "parentRecord":                record, //Object from where you want to copy data to NC identification
                "parentLines":                 evaluations, //Object(s) from where you want to copy data to NC Discrepancy
                "propertyMap":                 propertyMap, //Map which map properties of two module
                "currentModule":               'GT', //Module in which you are currently in
                "screenName":                  'GT_PROCESS',
                //letterFieldName: 'ncLetter',    //Filled name of letter eg: ncLetter, chLetter
                "allowLetterSelect":           false, //If you want to create CA using multiple letter then true, else false
                "defaultLine":                 evaluations[0], //allowLetterSelect is false than set the current line as default line
                "serialList":                  null,
                "ncDataField":                 'ncsn', //ncsn or ncnumber in defaultLine/serialList
                "isSerialized":                false,
                "selectLinesNotSerialNumbers": true
            };
                this.linkedNcCreationPrompt.loadComponent().then(component => {
                    component.openLinkedNcCreationPrompt(params);
                });
        });
    }

    createLinkedNcCallback(event: LinkedNcEmittedEventsType): void {
        if(!lodash.isEmpty(event)) {
            let ncRecordInfo: Nonconform = event.ncRecord;
            this.currentPrevMaintRec.ncsn = ncRecordInfo.ncsn;
            this.currentPrevMaintRec.ncnumer = ncRecordInfo.ncNumber;
            this.currentPrevMaintRec.ncStatus = ncRecordInfo.ncStatus;
            this.saveOrCompleteCalibration(false);
        }
    }

    openAssetNumberFindFormModal(index: number): void {
        let datagrid: dxDataGrid = this.stdToolNumDataGrid().getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        let gtData = {
            "gtype":       this.domain.gtData().gtype,
            "stockRoom":   this.domain.gtData().stockroom,
            "calStandard": true,
            "readOnly":    false
        };
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, gtData, null);
        });
    }

    openAssetNumberFindFormModalMutiple(): void {
        let gtData = {
            "gtype":       this.domain.gtData().gtype,
            "stockRoom":   this.domain.gtData().stockroom,
            "calStandard": true,
            "readOnly":    false
        };
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(true, gtData, null);
        });
    }

    assetNumberFindFormGridClickOK(response: AssetNumberFindFormResponseType): void {
        if (response.multiSelect && lodash.size(response.selectedRows) > 0) {
            for (let i = 0; i < response.selectedRows.length; i++) {
                let existingTools: string[] = this.stdToolNumGridData() ? this.stdToolNumGridData().map(row => row.toolNum) : [];
                if (existingTools.includes(response.selectedRows[i].toolNum)) {
                    this.warningMessage = this.getVariMessage('DUPLICATE_TOOL_NUMBER_EXIST');
                    this.warningMessage = this.warningMessage.replace("%1%", response.selectedRows[i].toolNum);
                    showModal("#gtPrevMaintResultsWarningModal");
                    break;
                }
                this.addToolToGridDataSource(response.selectedRows[i]);
            }
        } else if (!response.multiSelect && response.selectedRows) {
            let existingTools: string[] = this.stdToolNumGridData() ? this.stdToolNumGridData().map(row => row.toolNum) : [];
            if (existingTools.includes(response.selectedRows[0].toolNum)) {
                this.warningMessage = this.getVariMessage('DUPLICATE_TOOL_NUMBER_EXIST');
                this.warningMessage = this.warningMessage.replace("%1%", response.selectedRows[0].toolNum);
                showModal("#gtPrevMaintResultsWarningModal");
                return;
            }
            this.gridKey.toolNum = response.selectedRows[0].toolNum;
            this.gridKey.toolDesc = response.selectedRows[0].toolNumDesc;
            this.gridKey.businessUnit = response.selectedRows[0].businessUnit;
            this.toolGridDataModified();
        }
    }

    addToolToGridDataSource(record?: any): void {
        let row: StandardToolUsedObj = {
            "gtCalStdUsedPk":      0,
            "gtsn":                this.domain.gtSelectRow().gtsn,
            "toolNum":             !lodash.isEmpty(record) ? record.toolNum : "",
            "businessUnit":        !lodash.isEmpty(record) ? record.businessUnit : this.userData.businessUnit,
            "dateUsed":            null,
            "autoLoad":            'F',
            "appliesToInspection": 'F',
            "whoModified":         this.userData.loginId,
            "dateModified":        null,
            "toolDesc":            !lodash.isEmpty(record) ? record.toolNumDesc : ""
        };
        this.stdToolNumGridData.update(data => [...data, row]);
        this.toolGridDataModified();
    }

    toolGridDataModified(): void {
        this.gridDataModified.set(true);
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn && this.domain.lockedSn != this.domain.gtSelectRow().gtsn) {
            super.lockRecord(this.domain.gtSelectRow().gtsn);
        }
    }

    cancelToolGridEdit(): void {
        this.stdToolNumGridData.set(lodash.cloneDeep(this.origStdToolNumGridData));
        this.gridDataModified.set(false);
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
            super.unlockRecord(this.domain.gtSelectRow().gtsn);
        }
    }

    addSingleToolRecord(): void {
        this.addToolToGridDataSource();
        this.selectedRelationIndex = this.stdToolNumGridData().length - 1;
        let dataGrid: dxDataGrid = this.stdToolNumDataGrid().getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteTool(): void {
        let dataGrid: dxDataGrid = this.stdToolNumDataGrid().getGridInstance();
        let rowKeys: any[] = dataGrid.getSelectedRowKeys();
        if (!rowKeys || !rowKeys[0]) {
            this.warningMessage = this.getVariMessage('PLEASE_SELECT_A_ROW_TO_PERFORM_DELETE');
            showModal("#gtPrevMaintResultsWarningModal");
            return;
        }
        let rIndex: number = GridHelper.gridGetRowIndexByKey(dataGrid, rowKeys[0]);
        dataGrid.deleteRow(rIndex);
    }

    saveToolGridData(): void {
        if (this.validateSavingToolData()) {
            let params: GtCalibStdToolSaveUpdateRequestDTO = {
                "stdToolUsedList": this.stdToolNumGridData(),
                "gtsn":            this.domain.gtSelectRow().gtsn,
                "businessUnit":    this.domain.gtSelectRow().businessUnit,
                "inspType":        "PREVENTIVE_MAINTENANCE"
            };
            this.gtProcessPmResultsService.saveUpdateDeleteCalibStdTools(params).subscribe(data => {
                if (data.message && !data.message.includes("STD_TOOL_INVALID_FAILED=") && !data.message.includes("STD_TOOL_DUE_DATE_FAILED=")) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal("#gtPrevMaintResultsWarningModal");
                } else if (data.message && data.message.includes("STD_TOOL_INVALID_FAILED=")) {
                    this.handleFailedValidation(data.message, this.getVariMessage('FOLLOWING_TOOLS_ARE_INVALID_PLEASE_ENTER_VALID_TOOL_NUM'));
                } else if (data.message && data.message.includes("STD_TOOL_DUE_DATE_FAILED=")) {
                    this.handleFailedValidation(data.message, this.getVariMessage('STD_TOOL_OVERDUEW_OR_ASSET_STATUS_MARKED_PREVENT_USAGE'));
                } else {
                    this.getStandardToolNumbers();
                }
            });
        }
    }

    validateSavingToolData(): boolean {
        if (this.stdToolNumGridData()) {
            for (let i = 0; i < this.stdToolNumGridData().length; i++) {
                if (!this.stdToolNumGridData()[i].toolNum) {
                    this.warningMessage = this.getVariMessage('PLEASE_ENTER_TOOL_NUM_BEFORE_CONTI');
                    showModal("#gtPrevMaintResultsWarningModal");
                    return false;
                }
            }
        }
        return true;
    }

    //Maint Scheduling grid
    getMaintScheGridConfig(): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.maintSchedulingContainer);
        gridConfig.columns = this.gtResultsService.getMaintSchedulingListGridColumns(this.lang());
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
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };
        return gridConfig;
    }

    screenDataModified(): void {
        this.pmResultDataModified = true;
        this.domain.recordEdited.set(true);
        //Lock the record
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn && this.domain.lockedSn != this.domain.gtSelectRow().gtsn) {
            super.lockRecord(this.domain.gtSelectRow().gtsn);
        }
    }

    openStdToolNumAuditTrail(self): void {
        if (self.domain.gtSelectRow() && self.domain.gtSelectRow().toolNum) {
            let params: GtProcCalibPmResultsRequestDTO = {
                "gtsn":         self.domain.gtSelectRow().gtsn,
                "businessUnit": self.domain.gtSelectRow().businessUnit
            };
            this.gtResultsService.getGtStdToolsUsedHistoryList(params).subscribe(data =>{
                if (data.message) {
                    self.warningMessage = this.getVariMessage(data.message);
                    showModal('#gtPrevMaintResultsWarningModal');
                } else {
                    self.historyList.set(data.standardToolUsedHistoryList || []);
                    showModal('#stdToolUsageAuditModal');
                    self.stdToolNumHistoryListGridConfig.set(self.getAuditListGridConfig(self));
                }
            });
        }
    }

    isIntervalRowSelected (): boolean {
        if(!this.isContentLoaded) {
            return false;
        }
        let dataGrid: dxDataGrid = this.maintSchedulingDataGrid().getGridInstance();
        if (dataGrid) {
            let selectedRows = dataGrid.getSelectedRowsData();
            return selectedRows && selectedRows[0] && selectedRows[0].pmType == "Interval";
        } else {
            return false;
        }
    }

    //Maintenance Detail Screen
    openMaintenanceDetails(): void {
        let dataGrid: dxDataGrid = this.maintSchedulingDataGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
            if (selectedRows && selectedRows[0] && selectedRows[0].pmType == "Interval") {
                this.maintenanceDetails.loadComponent().then(component => {
                    component.showMaintenanceDetails(selectedRows[0], true);
                })
            };
    }

    maintenanceDetailCallback(newInterval: number): void {
        this.loadPmSchedulingGridData();
    }

    onInspectorRemarkTextChanged(event: ValueChangedEvent): void {
        // Skip change detection if we're currently loading memo data (prevents RTF->HTML conversion from triggering edit mode)
        if (this.isLoadingMemoData) {
            return;
        }

        // Update the signal with the new value from the editor
        const newValue = event.value;
        this.remarkText.set(newValue);

        // Copy the updated value to currentPrevMaintRec and orignalPrevMaintRec
        this.currentPrevMaintRec.remarkText = newValue;
        this.orignalPrevMaintRec.remarkText = newValue;

        this.currentPrevMaintRec.isRemarkRevised = 'T';
        this.screenDataModified();
    }

    remarkChanged(): void {
        // Skip change detection if we're currently loading memo data (prevents RTF->HTML conversion from triggering edit mode)
        if (this.isLoadingMemoData) {
            return;
        }
        // Copy the updated value from remarkText signal (bound to editor) to currentPrevMaintRec
        this.currentPrevMaintRec.remarkText = this.remarkText();
        this.currentPrevMaintRec.isRemarkRevised = 'T';
        this.screenDataModified();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited()) {
                    this.warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
                    showModal('#gtPrevMaintResultsWarningModal');
                    doLogout = false;
                } else {
                    if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
                        this.domain.wasRecordLockbyOther = this.domain.lockedByOther();
                        super.unlockRecord(this.domain.gtSelectRow().gtsn);
                    }
                    if (transitionInfo.goingToState.includes("/app/gtprocess")) {
                        this.clearStatusList();
                    }
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
                    super.unlockRecord(this.domain.gtSelectRow().gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow().gtsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let instance: dxHtmlEditor = e.component;
            let quillInstane: any = instance.getQuillInstance();
            // Remove font styling on paste
            removeFontOnPasteFromHtml(quillInstane);
            // Note: Value changes are now handled by onValueChanged event in the template
        };
        editorConfig.readOnly = this.isReadOnlyOrNoEditClsAccess();
        setHtmlConfigToComponent(this.inspRemarkContainerEditorComponent, editorConfig);
    }
    supplierDrillDownOpen(): void {
        this.showInfoDrilldownFrom(this.currentPrevMaintRec.supplier, this.getVariMessage('SUPPLIER'), INFO_DRILLDOWN_TYPE.SUPPLIER, this.currentPrevMaintRec.siteCode);
    }

    showInfoDrilldownFrom(fieldData, caption: string, type: INFO_DRILLDOWN_TYPE, fieldData2) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.infoDrillDownComponent.loadComponent().then(component => {
                component.showInfoDrilldown(caption, params);
            })
        }
    }

    openAssignedToFindForm() {
        this.reassigneeFindFormComponent.loadComponent().then(component => {
            component.showPersonApprovalFindForm(false, null);
        });
    }

    setValueFromAssigneeFindForm(newWhoResp: string): void {
        if(!lodash.isEmpty(newWhoResp)) {
            this.currentPrevMaintRec.endLogin = newWhoResp;
            this.screenDataModified();
        }
    }

    isReadOnlyOrNoEditClsAccess(): boolean {
        return this.screenIsReadOnly() || !this.hasEditClsAccess();
    }

    hasEditClsAccess(): boolean {
        return this.domain.gtSelectRow().inspStatus != 'C' || (this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.allowEditClosedPm == 'T');
    }

    warningClickOk(): void {
        // TODO: placeholder function used only in html
    }

    updateDmWhereUsedList(): void {
        const settings = this.inspectorsRemarksAttachmentBarComponent.settings();
        this.inspectorsRemarksSettings = {
            ...settings,
            prevAttachGrp: this.prevAttachGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.gtSelectRow().toolNum,
                null, "Inspector's Remarks", this.domain.gtSelectRow().gtsn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.inspectorsRemarksSettings],
            this.inspectorsRemarksAttachmentBarComponent.attachmentService,
            this.inspectorsRemarksAttachmentBarComponent.lang()
        );
    }
}
