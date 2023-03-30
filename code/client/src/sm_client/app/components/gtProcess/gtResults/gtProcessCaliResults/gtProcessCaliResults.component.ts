// LINT_TAG 980D40DF0ED91E644012F32AD2A17612513C4E6B20B956D027606C820A2CF9B7
'use strict';

import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { GtMaster } from "src/sm_client/app/common/dataservice/domain/gtMaster.model";
import { GtCalResultRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalResultRequestDTO.model";
import { GtProcCalibPmResultsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model";
import { StandardToolUsedObj } from "src/sm_client/app/common/dataservice/dto/standardToolUsedObj.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate, dateToFrmtDateDetailed, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";
import { MessageDialogBoxAngularService } from "../../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GtProcessDomain } from "../../gtProcess.domain";
import { GtProcessService } from "../../gtProcess.service";
import { GtResultsService } from "../gtResults.service";
import { GtResultsCommonController } from "../gtResultsCommon.controller";
import { GtProcessCaliResultsService } from "./gtProcessCaliResults.service";
import { GtUpdateCaliResultsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtUpdateCaliResultsRequestDTO.model';
import { GtUpdateCaliResultsRequestObj } from 'src/sm_client/app/common/dataservice/dto/gtUpdateCaliResultsRequestObj.model';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipQaUiElement } from '../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { SupplierFindFormComponent, SupplierFindFormEvent } from '../../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LocationFindFormComponent, LocationFindFormEvent } from '../../../common/findFormAngular/locationFindForm/locationFindForm.component';
import { StandardTextFindFormComponent, StandardTextFindFormOkClickEvent } from '../../../common/findFormAngular/standardTextFindForm/standardTextFindForm.component';
import { StandardToolUsedHistoryObj } from 'src/sm_client/app/common/dataservice/dto/standardToolUsedHistoryObj.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { Subscription } from 'rxjs';
import { LinkedNcCreationParams, LinkedNcCreationParentRecordType, LinkedNcEmittedEventsType, TipLinkedNcCreationPromptComponent } from '../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component';
import dxDataGrid from 'devextreme/ui/data_grid';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { GtCalibStdToolSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalibStdToolSaveUpdateRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GetCalRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getCalRecordRequestDTO.model';
import { GtCertificationLetterDTO } from 'src/sm_client/app/common/dataservice/dto/gtCertificationLetterDTO.model';
import { SaveLabelDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLabelDataRequestDTO.model';
import { LabelGtCal } from 'src/sm_client/app/common/dataservice/domain/labelGtCal.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import { TipInfoDrilldownComponent } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { ReassignParams, ReassigneeFindFormComponent } from '../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { GtProcCalibResultsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcCalibResultsResponseDTO.model';
import { GtResultToolUsage } from 'src/sm_client/app/common/dataservice/domain/gtResultToolUsage.model';
import { gtToolCriteriaDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCriteriaDTO.model';

@Component({
    selector: 'gt-process-cali-results',
    templateUrl: './gtProcessCaliResults.html',
})

export class GtProcessCaliResultsComponent extends GtResultsCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxAngularService;
    stdToolNumGridData: StandardToolUsedObj[];
    stdToolNumGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    stdToolNumGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    historyListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    historyListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    historyList: StandardToolUsedHistoryObj[];
    loadDataFlag: boolean;
    stdToolNumGridConfig: TipGridConfig<any>;
    @ViewChild('stdToolNum') stdToolNumDataGrid: GridComponent;
    savedDataWarningMsgs: string[];
    userAcceptedAllWarnings: boolean;
    skipPassFailValidation: boolean;
    toolValidWarningAccepted: boolean;
    calibResultDataModified: boolean;
    completeLabel: string;
    inspectorsRemarksSettings: TipAttachmentSettings;
    orignalCalibRec: GtUpdateCaliResultsRequestObj;
    gtMaster: GtMaster;
    origStdToolNumGridData: StandardToolUsedObj[];
    gridDataModified: boolean;
    gtCalResultList: any[]; /* TODO: GtCalResult does not have memoText */
    lookUpUIElementById: any[];
    @ViewChild("inspectorRemarks") inspectorRemarksAttachmentBarComponent: TipAttachmentBarComponent;
    stdToolNumGridHelper: GridHelper;
    auditListGridHelper: GridHelper;
    generalFields: TipQaUiElement[];
    passOrFailDropDownList: string[];
    parentScope: any;

    supplierFindFormComponent = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    locationFindFormCompnent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    standardTextFindFormComponent = new LazyLoadedChildHelper<StandardTextFindFormComponent>();
    linkedNcCreationPrompt = new LazyLoadedChildHelper<TipLinkedNcCreationPromptComponent>();
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    reassigneeFindFormComponent = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    remarkText: string;
    stdToolNumHistoryListGridConfig: TipGridConfig<any>;
    @ViewChild('stdToolNumHistory') stdToolNumHistoryDataGrid: GridComponent;
    warningYesNoMessage: string;
    critCodeString: string;
    focusId: string;
    warningYesNoMessage2: string;
    validData: boolean;
    gridKey: any;
    selectedRelationIndex: number;
    API_BASE_URL: string;
    labelType: string;

    @ViewChild(SupplierFindFormComponent) set supplierindFormInit(component: SupplierFindFormComponent) {
        this.supplierFindFormComponent.componentSetter(component);
    }
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(component: LocationFindFormComponent) {
        this.locationFindFormCompnent.componentSetter(component);
    }
    @ViewChild(StandardTextFindFormComponent) set standardTextFindFormInit(component: StandardTextFindFormComponent) {
        this.standardTextFindFormComponent.componentSetter(component);
    }
    @ViewChild(TipLinkedNcCreationPromptComponent) set linkedNcCreationPromptInit(component: TipLinkedNcCreationPromptComponent) {
        this.linkedNcCreationPrompt.componentSetter(component);
    }
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(component: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(component);
    }
    @ViewChild('inspRemarkContainer') inspRemarkContainerEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownFormInit(component: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(component);
    }
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(component: ReassigneeFindFormComponent) {
        this.reassigneeFindFormComponent.componentSetter(component);
    }

    constructor(public gtProcessCaliResultsService: GtProcessCaliResultsService,
        public gtResultsService: GtResultsService, public gtProcessService: GtProcessService,
        public domain: GtProcessDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService) {
        super("gtProcessCaliResults", domain, gtResultsService, tipSharedService, gtProcessService, notificationService);

        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
    }
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.performSave();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.initializeData();
        });

        /* $scope.$on( 'GT_PROCESS_CHANGED', function () {
            self.$state.go(self.$state.current, {}, { "reload": self.$state.current });
        } ); */
        this.subscribeToEventQueueService(this.domain, 'GT_PROCESS_CHANGED', () => { // TODO: check if the conversion is allright
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, { "reload": this.tipSharedService.stateInfoService.getCurrentState()})
        });
        this.stdToolNumGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_STD_TOOL_NUM_CONTAINER;
        this.stdToolNumGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_STD_TOOL_NUM_GENERIC_NAME;
        this.stdToolNumGridData = [];

        this.historyListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];
        this.loadDataFlag = true;
        this.passOrFailDropDownList = ['P', 'F'];
        this.parentScope = this;
        this.initializeData();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.stdToolNumGridHelper = new GridHelper(this.tipSharedService.dataService, this.stdToolNumGridContainer, this.stdToolNumGenericName, this.stdToolNumDataGrid.getGridInstance());
        this.auditListGridHelper = new GridHelper(this.tipSharedService.dataService, this.historyListGridContainer, this.historyListGenericName, this.stdToolNumHistoryDataGrid.getGridInstance());
        if ( this.vari ) {
            this.stdToolNumGridConfig = this.getListGridConfig( this );
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.stdToolNumGridConfig = this.getListGridConfig(this);
            });
        }
        this.setAttachmentSettings();
        this.setEditorConfig();
    }

    initializeData(): void {
        this.savedDataWarningMsgs = [];
        this.userAcceptedAllWarnings = false;
        this.skipPassFailValidation = false;
        this.toolValidWarningAccepted = false;
        this.calibResultDataModified = false;
        this.domain.recordEdited = false;
        this.completeLabel = this.domain.gtType.calScreenDesc ?  (this.domain.gtType.calScreenDesc + " " + this.getVariMessage('COMPLETE')) : this.getVariMessage('COMPLETE');
        this.loadData();
        this.getStandardToolNumbers();
    }

    covertDateFieldsForUI(): void {
        if (this.currentCalibRec) {
            this.currentCalibRec.dateModifiedString = dateToFrmtDateDetailed(this.currentCalibRec.dateModified);
            this.currentCalibRec.completeDate = frmtDateToDate(this.currentCalibRec.completeDate);
            this.currentCalibRec.calDueDate = frmtDateToDate(this.currentCalibRec.calDueDate);
            this.currentCalibRec.nextCalDate = frmtDateToDate(this.currentCalibRec.nextCalDate);
            this.currentCalibRec.startDate = frmtDateToDate(this.currentCalibRec.startDate);
        }
    }

    covertDateFieldsForDB(currentCalibRec: GtUpdateCaliResultsRequestObj): void {
        if (!lodash.isEmpty(currentCalibRec)) {
            // currentCalibRec.dateModifiedString = this.dateToFrmtDateDetailed(currentCalibRec.dateModified);
            currentCalibRec.completeDate = dateToFrmtDate(currentCalibRec.completeDate);
            currentCalibRec.calDueDate = dateToFrmtDate(currentCalibRec.calDueDate);
            currentCalibRec.nextCalDate = dateToFrmtDate(currentCalibRec.nextCalDate);
            currentCalibRec.startDate = dateToFrmtDate(currentCalibRec.startDate);
        }
    }

    loadData(): void {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit) {
            let params: GtProcCalibPmResultsRequestDTO = {};
            params.gtsn = this.domain.gtSelectRow.gtsn;
            params.businessUnit = this.domain.gtSelectRow.businessUnit;
            params.toolNum = this.domain.gtSelectRow.toolNum;
            this.gtProcessCaliResultsService.getGtCalibrationRecord(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#gtCalibResultsWarningModal');
                } else {
                    this.currentCalibRec = data;
                    // this.currentCalibRec.siteCodeList = [];
                    this.orignalCalibRec = lodash.cloneDeep(data);
                    this.gtMaster = !lodash.isEmpty(data.gtMasterRec) ? data.gtMasterRec : {};
                    this.checkSupplier();
                    this.inspectorsRemarksSettings.attachmentGrp = !lodash.isEmpty(this.currentCalibRec) ? this.currentCalibRec.attachmentGrp : 0;
                    this.covertDateFieldsForUI();
                    this.loadCalResults();
                    this.loadUILayouts();
                    this.loadResultRemarks();
                    if ( this.tipSharedService.uiRouter.globals.params.ncNumber && this.tipSharedService.uiRouter.globals.params.ncStatus && this.loadDataFlag) {
                        this.loadDataFlag = false;
                        let eventParams: LinkedNcEmittedEventsType = {
                            ncRecord: {
                                ncNumber: this.tipSharedService.uiRouter.globals.params.ncNumber,
                                ncStatus: this.tipSharedService.uiRouter.globals.params.ncStatus,
                                ncsn: this.tipSharedService.uiRouter.globals.params.ncsn,
                            },
                            selectedLetters: null
                        }
                        this.createLinkedNcCallback(eventParams);
                    }
                }
            });
        } else {
            this.currentCalibRec = {};
            this.orignalCalibRec = {};
            this.loadUILayouts();
        }
    }

    getStandardToolNumbers(): void {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit) {
            let params: GtProcCalibPmResultsRequestDTO = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit
            };
            this.gtProcessCaliResultsService.getGtStdToolsUsed(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#gtCalibResultsWarningModal');
                } else {
                    this.stdToolNumGridData = data.standardToolUsedList || [];
                    this.origStdToolNumGridData = lodash.cloneDeep(this.stdToolNumGridData);
                    this.gridDataModified = false;
                }
            });
        }
    }

    loadCalResults(): void {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            let bu: string = this.domain.gtSelectRow.businessUnit ? this.domain.gtSelectRow.businessUnit : this.userData.businessUnit;
            let params: GtCalResultRequestDTO = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": bu
            };
            this.gtProcessCaliResultsService.getGtCalResultList(params).subscribe(data => {
                $log.info("getGtCalResultList result: ", data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#gtPrevMaintResultsWarningModal');
                } else {
                    this.gtCalResultList = data.calResults || [];
                }
            });
        } else {
            this.gtCalResultList = [];
        }
    }

    loadUILayouts() {
        this.defaultUiFields();
        let uiView: TipQaUiElement[][] = this.getUILayoutView();
        if (!this.objectIsEmpty(this.currentCalibRec) && !this.objectIsEmpty(this.domain.gtSelectRow)) {
            uiView.forEach(view => {
                this.assignUILayoutDataSources(view);
            });
        }
        this.lookUpUIElementById = super.createAndLoadLookUpMap( uiView );
        if (!this.currentCalibRec.gtMasterRec) {
            this.currentCalibRec.gtMasterRec = {};
        }
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            if (!this.screenIsReadOnly()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.gtSelectRow.gtsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal('#gtCalibResultsWarningModal');
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                showModal('#gtCalibResultsWarningModal');
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.gtSelectRow);
                        }
                    }
                });
            }
        }
        this.enableDisableShowHideFields(this.lookUpUIElementById, this.currentCalibRec.gtMasterRec, "C", null /* TODO: no value for pmSchedList */);
        if (this.domain.viewOnlyUser) {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        let uiView: TipQaUiElement[][] = this.getUILayoutView();
        super.setScreenViewOnly(uiView);
    }

    screenIsReadOnly(): boolean {
        return this.domain.viewOnlyUser || !this.domain.gtSelectRow || !this.domain.gtSelectRow.gtsn || this.domain.gtSelectRow.inspStatus == "W" || this.domain.lockedByOther;
    }

    isReadOnlyOrNoEditClsAccess(): boolean {
        return this.screenIsReadOnly() || !this.hasEditClsAccess();
    }

    hasEditClsAccess(): boolean {
        return this.domain.gtSelectRow.inspStatus != 'C' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'T');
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
            // "helpdoc_key":         "INSPECTORS_REMARKS" // TODO: not a property of TipAttachmentSettings
        };
        this.setupAttachBars(this.inspectorsRemarksSettings);
        this.domain.allAttachmentBarComponents = [ this.inspectorRemarksAttachmentBarComponent ];
    }

    loadResultRemarks(): void {
        let self = this;
        this.currentCalibRec.isRemarkRevised = 'F';
        this.getMemoText(this.currentCalibRec.calRecMtsn).then(data => {
            setTimeout(() => {
                self.currentCalibRec.remarkText = data;
                self.orignalCalibRec.remarkText = data;
            });
        }).catch(err => {
            // self.showWarningMessages(err);
            this.warningMessage = err;
            showModal('#gtCalibResultsWarningModal');
        });
    }

    getMemoText(mtsn: number): Promise<string> {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let gtMemoTextRequestDTO: MemoRequestDTO = {
                    "moduleType":   "GT",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (gtMemoTextRequestDTO.mtsn != null && gtMemoTextRequestDTO.mtsn != 0) {
                    this.gtProcessCaliResultsService.getMemoText(gtMemoTextRequestDTO).subscribe(data => {
                        if (data.message) {
                            rej(this.getVariMessage(data.message));
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    inspectorsRemarksSaveEvent(attachmentGrp: number): void {
        this.currentCalibRec.attachmentGrp = attachmentGrp;
        this.screenDataModified();
    }

    // loadGridData() {
    //     this.domain.RINonTraceableResultData = this.domain.modifiedRiIdentRec ? (this.domain.modifiedRiIdentRec.linkedNcRecords ? this.domain.modifiedRiIdentRec.linkedNcRecords : []) : [];
    //     this.mapSource = new DevExpress.data.DataSource({
    //         store: this.domain.RINonTraceableResultData,
    //         paginate: false
    //     });
    //     this.RINonTraceableResultGridConfig = this.getListGridConfig(this);
    // }

    getListGridConfig(self): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.stdToolNumGridContainer);
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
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
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnlyUser || !self.hasEditClsAccess() ) {
                e.component.columnOption("toolNum", "allowEditing", false);
            } else {
                e.component.columnOption("toolNum", "allowEditing", true);
            }
            e.component.selectRows([ e.data ], false);
        };
        gridConfig.stateStoring = this.stdToolNumGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.stdToolNumGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowRemoved = (e) => {
            this.toolGridDataModified();
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
        };

        return gridConfig;
    }

    getUILayoutView(): TipQaUiElement[][] {
        return [ this.generalFields ];
    }

    defaultUiFields(): void {
        this.generalFields = [ {
            "id":                "startDate",
            "elementType":       "date",
            "displayLabelID":    "DATE_STARTED",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentCalibRec,
            "bindValue":         "startDate",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "helpdoc_key":       "DATE_STARTED"
        },
        {
            "id":                      "supplier",
            "elementType":             "searchableinput",
            "displayLabelID":          "SUPPLIER",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSource":              this.currentCalibRec,
            "bindValue":               "supplier",
            "ngClickEvent":            this.handleSupplierFindForm.bind(this),
            "isRequiredIconVisible":   false,
            "ngChangeEvent":           this.screenDataModified.bind(this),
            "ngBlurEvent":             this.checkSupplier.bind(this),
            "isDrilldown":             true,
            "drilldownClickEvent":     this.supplierDrillDownOpen.bind(this),
            "maxlength":               30,
            "helpdoc_key":             "SUPPLIER"

        },
        {
            "id":                    "siteCode",
            "elementType":           "dropdown",
            "displayLabelID":        "SITE_CODE",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSource":            this.currentCalibRec,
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
            "dataSource":        this.currentCalibRec,
            "bindValue":         "cirtificateNumber",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "maxlength":         30,
            "helpdoc_key":      "CERTIFICATE_NUMBER"

        },
        {
            "id":                "completeDate",
            "elementType":       "date",
            "displayLabelID":    "DATE_CALIBRATION_COMPLETED",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentCalibRec,
            "bindValue":         "completeDate",
            "ngBlurEvent":       null, // TODO: no blur event ("")
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "helpdoc_key":       "DATE_COMPLETED"

        },
        {
            "id":                "endLogin",
            "elementType":       "mixedcasesearchableinput",
            "displayLabelID":    "COMPLETED_BY",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentCalibRec,
            "bindValue":         "endLogin",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "ngClickEvent":      this.openAssignedToFindForm.bind(this),
            "maxlength":         8,
            "helpdoc_key":       "COMPLETED_BY"
        },
        {
            "id":                "calDueDate",
            "elementType":       "date",
            "displayLabelID":    "DATE_CURRENT_CALIBRATION_DUE",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentCalibRec,
            "bindValue":         "calDueDate",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "helpdoc_key":       "DATE_DUE"
        },
        {
            "id":              "frequency",
            "elementType":     "number",
            "displayLabelID":  "FREQUENCY",
            "isVisible":       true,
            "isReadOnly":      true,
            "dataSource":      this.currentCalibRec,
            "bindValue":       "frequency",
            "ngBlurEvent":     null, // TODO: no blur event ("")
            "helpdoc_key":     "FREQUENCY"
        },
        {
            "id":             "frequencyType",
            "elementType":    "input",
            "displayLabelID": "FREQUENCY_TYPE",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.currentCalibRec,
            "bindValue":      "frequencyType",
            "maxlength":      8,
            "helpdoc_key":    "FREQUENCY_TYPE"
        },
        {
            "id":                "nextCalDate",
            "elementType":       "date",
            "displayLabelID":    "NEXT_CALIBRATION_DATE",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentCalibRec,
            "bindValue":         "nextCalDate",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "helpdoc_key":       "DUE_DATE"
        },
        {
            "id":                "passOrFail",
            "elementType":       "dropdown",
            "displayLabelID":    "PASS_OR_FAIL",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentCalibRec,
            "dropdownselection": "passOrFailDropDownList",
            "bindValue":         "passOrFail",
            "ngBlurEvent":       null, // TODO: no blur event ("")
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "isRequired":        this.domain.gtType.reqPassFail == 'P',
            "helpdoc_key":       "PASS_OR_FAIL_CODE"
        },
        {
            "id":                    "ncNumber",
            "elementType":           "input",
            "displayLabelID":        "NC_NUMBER",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSource":            this.currentCalibRec,
            "bindValue":             "ncNumber",
            "maxlength":             10,
            "externalLinkEvent":     this.navigateToNcRecordForCal.bind(this),
            "showSearch":            false,
            "helpdoc_key":           "NC_NUMBER"
        },
        {
            "id":             "ncStatus",
            "elementType":    "input",
            "displayLabelID": "NC_STATUS",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.currentCalibRec,
            "bindValue":      "ncStatus",
            "maxlength":      3,
            "helpdoc_key":    "NC_STATUS"
        },
        {
            "id":                "calibWithAdj",
            "elementType":       "checkbox",
            "displayLabelID":    "CALIBRATED_WITH_ADJUSTMENT",
            "isVisible":         true,
            "drawRedBorder":     false,
            "isReadOnly":        true,
            "dataSource":        this.currentCalibRec,
            "bindValue":         "calibWithAdj",
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "helpdoc_key":       "CALIBRATED_WITH_ADJUSTMENTS"

        },
        {
            "id":              "startedBy",
            "elementType":     "input",
            "displayLabelID":  "STARTED_BY",
            "isVisible":       true,
            "isReadOnly":      true,
            "dataSource":      this.currentCalibRec,
            "bindValue":       "startedBy",
            "ngBlurEvent":     null, // TODO: no blur event ("")
            "maxlength":       8,
            "helpdoc_key":     "STARTED_BY"
        },
        {
            "id":             "whoModified",
            "elementType":    "input",
            "displayLabelID": "REVISED_BY",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.currentCalibRec,
            "bindValue":      "whoModified",
            "helpdoc_key":    "REVISED_BY_OR_REVIEWED_BY"
        },
        {
            "id":             "dateModifiedString",
            "elementType":    "input",
            "displayLabelID": "DATE_REVISED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSource":     this.currentCalibRec,
            "bindValue":      "dateModifiedString",
            "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
        },
        {
            "id":                "calibrationCost",
            "elementType":       "number",
            "displayLabelID":    "CALIBRATION_COST",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.currentCalibRec,
            "bindValue":         "calibrationCost",
            "ngBlurEvent":       null, // TODO: no blur event ("")
            "ngChangeEvent":     this.screenDataModified.bind(this),
            "helpdoc_key":       "CALIBRATION_COST",
            "numMaxValue":       99999999999.9999,
            "numMinValue":       0
        },
        {
            "id":                      "toolStatus",
            "elementType":             "codeWithDescription",
            "displayLabelID":          "TOOL_STATUS",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSource":              this.currentCalibRec,
            "dropdownselection":       "statusList",
            "bindValue":               "toolStatus",
            "codePropertyName":        "gtStatusCode",
            "descriptionPropertyName": "statusDesc",
            "helpdoc_key":             "ASSET_STATUS"
        },
        {
            "id":                    "locationCode",
            "elementType":           "searchableinput",
            "displayLabelID":        "LOCATION_CODE",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSource":            this.currentCalibRec,
            "bindValue":             "locationCode",
            // "ngChangeEvent": handleCaChange.bind(this),
            "ngClickEvent":          this.openLocationFind.bind(this),
            // "showSearch":        false,
            "isRequiredIconVisible": false,
            "ngChangeEvent":         this.screenDataModified.bind(this),
            "maxlength":             60,
            "helpdoc_key":           "LOCATION_CODE"
        },
        ];
    }

    checkSupplier(): void {
        if (this.currentCalibRec && this.currentCalibRec.gtsn > 0 && this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit && this.currentCalibRec.supplier && this.currentCalibRec.gtMasterRec && this.currentCalibRec.gtMasterRec.calIntOrExt == "E") {
            this.commonValidateSupplierAndGetSiteCodes(this.currentCalibRec, this.currentCalibRec.supplier, this.domain.gtSelectRow.businessUnit);
        }
    }

    handleSupplierFindForm(): void {
        let params: any = {
            "mfgOnly": this.domain.gtType.toolMfgOnly == 'T'
        };
        // openSupplierFindForm(this, params); // TODO: remove this function call
        this.supplierFindFormComponent.loadComponent().then(component => {
            component.showFindForm(this, params);
        })
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent): void {
        if (lodash.size(selectedRow) > 0 && !lodash.isEmpty(selectedRow[0].supplierNumber)) {
            this.currentCalibRec.supplier = selectedRow[0].supplierNumber;
            this.screenDataModified();
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        this.checkSupplier();
    }

    openLocationFind(): void {
        let lookupParams: any = {
            "moduleType": "GT"
        };
        this.locationFindFormCompnent.loadComponent().then(component => {
            component.showFindForm(lookupParams, false);
        });
        // openLocationFindForm(this, lookupParams, false);
    }

    locationFindFormGridClickOK ( row: LocationFindFormEvent ): void {
        if (lodash.size(row) > 0 && !lodash.isEmpty(row[0].locateCode)) {
            this.currentCalibRec.locationCode = row[0].locateCode;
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
            component.showFindForm(false, copyToAttachmentDTO);
        })
        // openStandardTextFindForm( this, this.userData.businessUnit, "appliesToGtResult", copyToAttachmentDTO );
    }

    standardTextFindFormGridClickOK (standardText: StandardTextFindFormOkClickEvent): void {
        if ( this.currentCalibRec.remarkText ) {
            this.remarkText = this.currentCalibRec.remarkText + "\n" + standardText.memoText;
            this.currentCalibRec.remarkText = this.remarkText;
        } else {
            this.remarkText = standardText.memoText;
            this.currentCalibRec.remarkText = this.remarkText;
        }
        if (standardText.attachmentGrpUpdated) {
            this.inspectorsRemarksSettings.attachmentGrp = standardText.attachmentGrp;
            this.currentCalibRec.attachmentGrp = standardText.attachmentGrp;
        }
        this.currentCalibRec.isRemarkRevised = 'T';
        this.screenDataModified();
    }

    openStdToolNumAuditTrail(): void {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.toolNum) {
            let params: GtProcCalibPmResultsRequestDTO = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit
            };
            this.gtProcessCaliResultsService.getGtStdToolsUsedHistoryList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#gtCalibResultsWarningModal')
                } else {
                    this.historyList = data.standardToolUsedHistoryList || [];
                    showModal('#stdToolUsageAuditModal')
                    this.stdToolNumHistoryListGridConfig = this.getAuditListGridConfig(this);
                }
            });
        }
    }

    performSave(): void {
        if (!this.validateBeforeSave()) {
            return;
        }
        this.saveOrCompleteCalibration(false);
    }

    validateBeforeSave(): boolean {
        if (this.domain.gtType.supValidate == 'V' && !this.currentCalibRec.supplier && this.currentCalibRec.gtMasterRec.calIntOrExt == "E") {
            this.warningMessage = this.getVariMessage('ENTER_VALID_SUPPLIER');
            showModal('#gtCalibResultsWarningModal')
            return false;
        }
        // if (this.currentCalibRec.startDate && this.currentCalibRec.completeDate &&
        //     (this.currentCalibRec.startDate > this.currentCalibRec.completeDate)) {
        //     this.warningMessage = this.getVariMessage('COMPLETION_DATE_CANNOT_PRECEDE_START_DATE');
        //     angular.element("#gtCalibResultsWarningModal").modal("show");
        //     return false;
        // }
        return true;
    }

    validateBeforeCompletion(ignoreReqToolValidation: boolean = false /* TODO: type check */): void {
        if (!this.validateBeforeSave()) {
            return;
        } else if (!this.currentCalibRec.passOrFail) {
            if (this.domain.gtType.reqPassFail == "P") {
                this.warningMessage = this.getVariMessage('ENTER_PASS_FAIL_VALUE_ON_REUSLTS_TAB');
                showModal('#gtCalibResultsWarningModal');
                return;
            } else if (this.domain.gtType.reqPassFail == "M" && !this.skipPassFailValidation) {
                this.warningYesNoMessage = this.getVariMessage('CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB');
                showModal('#gtCalibResultsYesNoWarningModal')
                return;
            }
        }
        if (this.domain.gtType.reqNcCalComplete == 'T' && this.currentCalibRec.passOrFail == 'F' && !this.currentCalibRec.ncNumber) {
            this.warningMessage = this.getVariMessage('FAILED_INSP_CANNOT_BE_COMPLETED_WITH_NO_LINKED_NC');
            showModal('#gtCalibResultsWarningModal');
            return;
        }
        if (this.domain.gtType.reqNcClsCalComplete == 'T' && this.currentCalibRec.ncStatus != 'CLS' && this.currentCalibRec.ncNumber && this.currentCalibRec.ncStatus) {
            this.warningMessage = this.getVariMessage('INSPECTION_CANNOT_BE_COMPLETED_WITH_AN_OPEN_LINKED_NC');
            showModal('#gtCalibResultsWarningModal');
            return;
        }
        // if (this.currentCalibRec.startDate && this.currentCalibRec.completeDate &&
        //     (this.currentCalibRec.startDate > this.currentCalibRec.completeDate)) {
        //     this.warningMessage = this.getVariMessage('COMPLETION_DATE_CANNOT_PRECEDE_START_DATE');
        //     angular.element("#gtCalibResultsWarningModal").modal("show");
        //     return false;
        // }
        // Criteria validation  gtType.statusRequired == 'T'

        if (this.validatePassFailValueForCriteria()) {
            return;
        }

        if (ignoreReqToolValidation || this.validateRequiredTools()) {
            this.saveOrCompleteCalibration(true);
        }
    }

    validatePassFailValueForCriteria(): boolean {
        let criteriaWithEmptyPassFail: gtToolCriteriaDTO[] = this.domain.toolCriteria.filter(item => item.passFailRequired == 'T' && isNullOrEmpty(item.passFail));
        if (criteriaWithEmptyPassFail.length > 0) {
            let criteriaList: string[] = [];
            criteriaWithEmptyPassFail.forEach(item => criteriaList.push(item.critCode));
            let warning: string = this.getVariMessage('PASS_FAIL_VALUE_REQUIRED_ON_GT_CRITERIA_ROW');
            warning = warning.replace("%1%", criteriaList.join(", "));
            this.messageDialogBoxService.show(warning, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    // Validate required tools usage
    validateRequiredTools(): boolean {
        let isValid: boolean = true;
        let gtToolUsageData: GtResultToolUsage[] = lodash.cloneDeep(this.domain.gtToolUsageData);
        let gtCritRequiredTools: any[] = lodash.cloneDeep(this.domain.gtCritRequiredTools);
        let gtCriteriaList: gtToolCriteriaDTO[] = lodash.cloneDeep(this.domain.toolCriteria);

        this.reqToolSatisfied(gtToolUsageData, gtCritRequiredTools, gtCriteriaList);

        let unSatisfiedRequiredTools: any[] = gtCritRequiredTools.filter(item => item.req_satisfied == false);
        if (unSatisfiedRequiredTools.length > 0) {
            let criteriaCodes: string = unSatisfiedRequiredTools.map(item => item.critCode).join(", ");
            if (this.domain.gtType.toolNumbersEntered == 'P') {
                let warningMessage: string = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_SOFT_WARN");
                warningMessage = warningMessage.replace("%1%", criteriaCodes);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (this.domain.gtType.toolNumbersEntered == 'M') {
                let warningMessage: string = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_PREVENT_WARN");
                warningMessage = warningMessage.replace("%1%", criteriaCodes);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            this.validateBeforeCompletion(true);
                        }
                    });
            }
            isValid = false;
        }
        return isValid;
    }

    reqToolSatisfied(toolUsageData: GtResultToolUsage[], gtCritRequiredToolsData: any[], gtCriteriaList: gtToolCriteriaDTO[]): void {
        this.normalizeAllReqAsset(gtCritRequiredToolsData);
        if (gtCriteriaList.length > 0 && toolUsageData.length > 0 && gtCritRequiredToolsData.length > 0) {
            gtCriteriaList.forEach(item => {
                let filteredToolUsageData: GtResultToolUsage[] = toolUsageData.filter(item2 => {
                    return ( item.critCode === item2.critCode ) && ( item.critSn === item2.critSn ) && ( item.critType === item2.critType );
                });
                let filteredCritRequiredToolsData: any[] = gtCritRequiredToolsData.filter(item2 => {
                    return (item.critCode === item2.critCode) && (item.critSn === item2.critSn) && (item.critRev === item2.critRev) && (item.businessUnit === item2.businessUnit);
                });
                this.compareToolNumAndAssetNum(filteredToolUsageData, filteredCritRequiredToolsData);
            });
        }
    }

    normalizeAllReqAsset(gtCritRequiredToolsData: any[]): void {
        gtCritRequiredToolsData.forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNum(toolUsageData: GtResultToolUsage[], gtCritRequiredToolsData: any[]): void {
        for (let item of toolUsageData) {
            let flag: boolean = false;
            for (let item2 of gtCritRequiredToolsData) {
                if (item.critSn == item2.critSn
                    && item.critCode == item2.critCode
                    && item.businessUnit == item2.businessUnit
                    && item.toolNum == item2.assetName
                    && item2.assetType === 'N'
                    && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item, gtCritRequiredToolsData);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element: any, gtCritRequiredToolsData: any[]): void {
        for (let item of gtCritRequiredToolsData) {
            if (element.toolFamily != null
                && element.critSn == item.critSn
                && element.critCode == item.critCode
                && element.businessUnit == item.businessUnit
                && element.toolFamily == item.assetName
                && item.assetType === 'F'
                && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    saveOrCompleteCalibration(isComplete: boolean): void {
        let currentCalibRec: GtUpdateCaliResultsRequestObj = lodash.cloneDeep(this.currentCalibRec);
        this.covertDateFieldsForDB(currentCalibRec);
        currentCalibRec.remarkText = this.removeHeadAndBodyTagsFromHTML(currentCalibRec.remarkText);
        let params: GtUpdateCaliResultsRequestDTO = {
            "isCompleting":             isComplete ? true : false,
            "isUpdating":               !isComplete,
            "gtCalRecordDTO":           currentCalibRec,
            "userAcceptedAllWarnings":  this.userAcceptedAllWarnings,
            "gtType":                   this.domain.gtType.gtype,
            "businessUnit":             this.domain.gtSelectRow.businessUnit,
            "gtsn":                     this.domain.gtSelectRow.gtsn,
            "toolValidWarningAccepted": this.toolValidWarningAccepted ? true : false,
            "recordType":               "CALIBRATION"
        };
        this.gtProcessCaliResultsService.updateGtCalibResultRecord(params).subscribe(data =>{
            if (data.message && !data.message.includes("TOOL_VALID_FAILED=") && !this.hasCriteriaFailMessage(data)) {
                this.handleValidationErrors(data.message);
            } else if (data.message && data.message.includes("TOOL_VALID_FAILED=")) {
                this.handleFailedToolValidation(data);
            } else if (data.message && this.hasCriteriaFailMessage(data)) {
                this.handleFailedToolValidation(data);
            } else {
                this.userAcceptedAllWarnings = false;
                this.skipPassFailValidation = false;
                this.toolValidWarningAccepted = false;
                this.calibResultDataModified = false;
                this.domain.recordEdited = false;
                if (isComplete) {
                    this.domain.gtSelectRow.inspStatus = "C";
                }
                if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                    this.unlockRecord(this.domain.gtSelectRow.gtsn);
                }
                this.loadData();
            }
        });
    }

    hasCriteriaFailMessage(data: GtProcCalibResultsResponseDTO): boolean {
        return this.isResultDescFailedForCriteria(data) || data.message.includes("CRIT_STATUS_VALID_FAILED=");
    }

    isResultDescFailedForCriteria(data: GtProcCalibResultsResponseDTO): boolean {
        return data.critResultDescValidFailed && lodash.size(data.critResultDescFailedCriteriaList) > 0;
    }

    handleFailedToolValidation(data: GtProcCalibResultsResponseDTO): void {
        let message: string = data.message;
        this.critCodeString = message.split("=")[1];
        let errorMessage: string = "";
        let containPreventMessage: boolean = false;
        let confirmMessageList: string[] = [];
        if (message.includes("TOOL_VALID_FAILED=")) {
            if (this.domain.gtType.toolNumbersEntered == 'P') {
                errorMessage = this.getVariMessage('GT_COMPLETE_TOOL_VALIDATION_FAILED');
                errorMessage = errorMessage.replace("%1%", this.critCodeString);
                this.warningMessage = errorMessage;
                containPreventMessage = true;
                showModal('#gtCalibResultsWarningModal');
            } else if (this.domain.gtType.toolNumbersEntered == 'M') {
                errorMessage = this.getVariMessage('GT_COMPLETE_TOOL_VALIDATION_FAILED_YES_NO');
                errorMessage = errorMessage.replace("%1%", this.critCodeString);
                this.warningYesNoMessage = errorMessage;
                confirmMessageList.push(errorMessage);
            }
        } else if (message.includes("CRIT_STATUS_VALID_FAILED=")) {
            errorMessage = this.getVariMessage('GT_CRIT_STATUS_VALIDATION_FAILED');
            errorMessage = errorMessage.replace("%1%", this.critCodeString);
            this.warningMessage = errorMessage;
            containPreventMessage = true;
            showModal('#gtCalibResultsWarningModal');
        }  else if (!message.includes("CRIT_RESULT_VALID_FAILED")) {
            this.warningMessage = message;
            containPreventMessage = true;
            showModal('#gtCalibResultsWarningModal');
        }
        if (containPreventMessage == false && this.isResultDescFailedForCriteria(data)) {
            if (this.domain.gtType.reqResultText == 'P') {
                errorMessage = this.getVariMessage('GT_CRIT_RESULT_VALID_PREVENT');
                errorMessage = errorMessage.replace("%1%", data.critResultDescFailedCriteriaList.join(", "));
                this.warningMessage = errorMessage;
                this.messageDialogBoxService.show(errorMessage, MESSAGE_DIALOG_BOX.OK);
                containPreventMessage = true;
            } else if (this.domain.gtType.reqResultText == 'M') {
                errorMessage = this.getVariMessage('GT_CRIT_RESULT_VALID_YES_NO');
                errorMessage = errorMessage.replace("%1%", data.critResultDescFailedCriteriaList.join(", "));
                this.warningYesNoMessage = errorMessage;
                confirmMessageList.push(errorMessage);
            }
        }
        if (containPreventMessage == false && confirmMessageList.length) {
            this.showConfirmationWarningsForToolCriteria(confirmMessageList, 0);
        }
    }

    showConfirmationWarningsForToolCriteria(messageList: string[], index: number): void {
        if (index == messageList.length) {
            this.toolValidWarningAccepted = true;
            this.validateBeforeCompletion();
        } else {
            this.messageDialogBoxService.show(messageList[index], MESSAGE_DIALOG_BOX.YESNO)
                .then(action => {
                    if (action == MESSAGE_DIALOG_BOX.YES) {
                        this.showConfirmationWarningsForToolCriteria(messageList, index + 1);
                    } else {
                        this.toolValidWarningAccepted = false;
                    }
                });
        }
    }

    handleFailedValidation(message: string, warningLangValue: string): void {
        let failedValueString: string = message.split("=")[1];
        let errorMessage: string = "";
        errorMessage = warningLangValue;
        errorMessage = errorMessage.replace("%1%", failedValueString);
        this.warningMessage = errorMessage;
        showModal('#gtCalibResultsWarningModal');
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
        let index: number = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }
        hideModal('#gtCalibResultsYesNoWarningModal2');
        this.showNextWarningMessage();
    }

    warningYesNoClickNo2(): void {
        hideModal('#gtCalibResultsYesNoWarningModal2');
        this.doFocus();
    }

    showNextWarningMessage(): boolean {
        if (lodash.size(this.savedDataWarningMsgs) > 0) {
            let key: string = this.savedDataWarningMsgs[0];

            this.focusId = key;
            this.warningYesNoMessage2 = this.getVariMessage('YES_NO_VARIABLE');
            this.warningYesNoMessage2 = this.warningYesNoMessage2.replace("%1%", this.getVariMessage([this.lookUpUIElementById[key].displayLabelID]));

            showModal("#gtCalibResultsYesNoWarningModal2");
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
            this.warningMessage = message;
            showModal('#gtCalibResultsWarningModal');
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
                    errorMsg += str.replace("%1%", this.getVariMessage([this.lookUpUIElementById[key].displayLabelID])) + '\n';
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
                this.warningMessage = errorMsg;
                showModal('#gtCalibResultsWarningModal');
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

        if (!this.currentCalibRec || !this.domain.gtSelectRow || this.domain.gtSelectRow.inspStatus == 'C' ||
                !this.domain.gtSelectRow.businessUnit || this.domain.gtType.usingNcTrace != 'T' || this.domain.ncPwadmin.allowDocumentCreation != 'T' /* || !haveFail */) {
            allowNcCreate = false;
        }
        return allowNcCreate;
    }

    generateNc(): void {
        let record: any = Object.assign({}, this.currentCalibRec);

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
    getResultsText(calResult: any): Subscription {
        let params: MemoRequestDTO = {
            "moduleType":   'GT',
            "businessUnit": calResult.businessUnit,
            "rStatus":      'A',
            "mtsn":         calResult.calResultMtsn
        };
        return this.gtProcessCaliResultsService.getMemoText(params).subscribe( data => {
            $log.info("getMemoText result: ", data);
            if (data.message) {
                this.warningMessage = data.message;
                showModal('#gtPrevMaintResultsWarningModal')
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

    generateNcInfo(record: LinkedNcCreationParentRecordType/* TODO: type check */): void {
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
        ]);

        let evaluations: any[] = [];
        let promises: Subscription[] = [];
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
                        "ncDesc":     this.gtCalResultList[i].memoText // TODO: GtCalResult does not have memoText!! resultText or instructionText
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
            })
            // openLinkedNcCreationPrompt(this, params);
        });
    }

    createLinkedNcCallback(event: LinkedNcEmittedEventsType): void {
        let ncRecordInfo: Nonconform = event.ncRecord;
        // this.info("createLinkedNcCallback ncRecord: ", ncRecord);
        this.currentCalibRec.ncsn = ncRecordInfo.ncsn;
        this.currentCalibRec.ncnumber = ncRecordInfo.ncNumber;
        this.currentCalibRec.ncStatus = ncRecordInfo.ncStatus;

        this.saveOrCompleteCalibration(false);
        // this.loadData();
    }

    openAssetNumberFindFormModal(index: number): void {
        let datagrid: dxDataGrid = this.stdToolNumDataGrid.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        setTimeout(() => {
            let gtData: any = {
                "gtype":       this.userData.gtData.gtype,
                "stockRoom":   this.userData.gtData.stockRoom,
                "calStandard": true,
                "readOnly":    false
            };
            // openAssetNumberFindForm(this, false, gtData, null);
            this.assetNumberFindFormComponent.loadComponent().then(component => {
                component.showFindForm(false, gtData, null);
            });
        }, 0);
    }

    openAssetNumberFindFormModalMutiple(): void {
        setTimeout(() => {
            let gtData = {
                "gtype":       this.userData.gtData.gtype,
                "stockRoom":   this.userData.gtData.stockRoom,
                "calStandard": true,
                "readOnly":    false
            };
            // openAssetNumberFindForm(this, true, gtData, null);
            this.assetNumberFindFormComponent.loadComponent().then(component => {
                component.showFindForm(true, gtData, null);
            });
        }, 0);
    }

    assetNumberFindFormGridClickOK(response: AssetNumberFindFormResponseType): void {
        if (response.multiSelect && lodash.size(response.selectedRows) > 0) {
            for (let i = 0;i < response.selectedRows.length;i++) {
                let existingTools: string[] = this.stdToolNumGridData ? this.stdToolNumGridData.map(row => row.toolNum) : [];
                if (existingTools.includes(response.selectedRows[i].toolNum)) {
                    this.warningMessage = this.getVariMessage('DUPLICATE_TOOL_NUMBER_EXIST');
                    this.warningMessage = this.warningMessage.replace("%1%", response.selectedRows[i].toolNum);
                    showModal("#gtCalibResultsWarningModal");
                    break;
                }
                this.addToolToGridDataSource(response.selectedRows[i]);
            }
        } else if (!response.multiSelect && response.selectedRows) {
            let existingTools: string[] = this.stdToolNumGridData ? this.stdToolNumGridData.map(row => row.toolNum) : [];
            if (existingTools.includes(response.selectedRows[0].toolNum)) {
                this.warningMessage = this.getVariMessage('DUPLICATE_TOOL_NUMBER_EXIST');
                this.warningMessage = this.warningMessage.replace("%1%", response.selectedRows[0].toolNum);
                showModal("#gtCalibResultsWarningModal");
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
            "gtsn":                this.domain.gtSelectRow.gtsn,
            "toolNum":             !lodash.isEmpty(record) ? record.toolNum : "",
            "businessUnit":        !lodash.isEmpty(record) ? record.businessUnit : this.userData.businessUnit,
            "dateUsed":            null,
            "autoLoad":            'F',
            "appliesToInspection": 'F',
            "whoModified":         this.userData.loginId,
            "dateModified":        null,
            "toolDesc":            !lodash.isEmpty(record) ? record.toolNumDesc : ""
        };
        this.stdToolNumGridData.push(row);
        this.toolGridDataModified();
    }

    toolGridDataModified(): void {
        this.gridDataModified = true;
        //Lock the record
        if (this.domain.gtSelectRow && !lodash.isEmpty(this.domain.gtSelectRow.gtsn) && this.domain.lockedSn != this.domain.gtSelectRow.gtsn) {
            super.lockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    cancelToolGridEdit(): void {
        this.stdToolNumGridData = lodash.cloneDeep( this.origStdToolNumGridData );
        this.gridDataModified = false;
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            super.unlockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    addSingleToolRecord(): void {
        this.addToolToGridDataSource();
        this.selectedRelationIndex = this.stdToolNumGridData.length - 1;
        let dataGrid: dxDataGrid = this.stdToolNumDataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteTool(): void {
        let dataGrid: dxDataGrid = this.stdToolNumDataGrid.getGridInstance();
        let rowKeys: any[] = dataGrid.getSelectedRowKeys();
        if (!rowKeys || !rowKeys[0]) {
            this.warningMessage = this.getVariMessage('PLEASE_SELECT_A_ROW_TO_PERFORM_DELETE');
            showModal("#gtCalibResultsWarningModal");
            return;
        }
        let rIndex: number = GridHelper.gridGetRowIndexByKey(dataGrid, rowKeys[0]);
        dataGrid.deleteRow(rIndex);
    }

    saveToolGridData(): void {
        if (this.validateSavingToolData()) {
            let params: GtCalibStdToolSaveUpdateRequestDTO = {
                "stdToolUsedList": this.stdToolNumGridData,
                "gtsn":            this.domain.gtSelectRow.gtsn,
                "businessUnit":    this.domain.gtSelectRow.businessUnit,
                "inspType":        "CALIBRATION"
            };
            this.gtProcessCaliResultsService.saveUpdateDeleteCalibStdTools(params).subscribe(data =>{
                if (data.message && !data.message.includes("STD_TOOL_INVALID_FAILED=") && !data.message.includes("STD_TOOL_DUE_DATE_FAILED=")) {
                    this.warningMessage = data.message;
                    showModal("#gtCalibResultsWarningModal");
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
        if (this.stdToolNumGridData) {
            for (let i = 0; i < this.stdToolNumGridData.length;i++) {
                if (!this.stdToolNumGridData[i].toolNum) {
                    this.warningMessage = this.getVariMessage('PLEASE_ENTER_TOOL_NUM_BEFORE_CONTI');
                    showModal("#gtCalibResultsWarningModal");
                    return false;
                }
            }
        }
        return true;
    }

    screenDataModified(): void {
        this.calibResultDataModified = true;
        this.domain.recordEdited = true;
        //Lock the record
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn && this.domain.lockedSn != this.domain.gtSelectRow.gtsn) {
            super.lockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    remarkChanged(): void {
        this.currentCalibRec.isRemarkRevised = 'T';
        this.screenDataModified();
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.recordEdited) {
                    this.warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
                    showModal( '#gtCalibResultsWarningModal' );
                    doLogout = false;
                } else {
                    if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                        super.unlockRecord(this.domain.gtSelectRow.gtsn);
                        this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow.gtsn + this.userData.businessUnit, this);
                    }
                    this.domain.lockedByOther = false;
                    if (!transitionInfo.goingToState.includes("app.gtprocess")) {
                        this.clearStatusList();
                    }
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                    super.unlockRecord(this.domain.gtSelectRow.gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow.gtsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    printCert(): void {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn && this.domain.gtSelectRow.businessUnit) {
            let params: GetCalRecordRequestDTO = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit,
            };
            this.gtProcessCaliResultsService.getCalRecord(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal('#gtCalibResultsWarningModal');
                    } else {
                        if (data.gtCalRecord && data.gtCalRecord.calComplete && data.gtCalRecord.calComplete == "T") {
                            this.downloadCertReport();
                        } else {
                            this.warningMessage = this.getVariMessage('ENTER_VALID_CLOSED_GTSN');
                            showModal('#gtCalibResultsWarningModal');
                        }
                    }
                });
        }
    }

    downloadCertReport () {
        let form: HTMLFormElement = this.constructCertDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructCertDownloadForm (): HTMLFormElement {
        this.API_BASE_URL = this.tipSharedService.angularDataService.getBaseApiUrl();
        let url: string = this.API_BASE_URL + 'gt/gtCertificationLetter';
        let form: HTMLFormElement = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";
        form.name = "certDownloadForm";

        this.addFieldsToDownloadCertForm( form );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadCertForm ( form: HTMLFormElement ): void {
        let params: GtCertificationLetterDTO = this.prepParamsForCertReport();

        Object.keys( params ).forEach( ( key ) => {
            let value: any = params[key];

            let hiddenField: HTMLInputElement = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    prepParamsForCertReport (): GtCertificationLetterDTO {
        let params: GtCertificationLetterDTO = {
            "gtsn":         this.domain.gtSelectRow.gtsn,
            "showImage":    true,
            "businessUnit": this.domain.gtSelectRow.businessUnit,
        };
        return params;
    }

    handlePrintLabelOption(): void {
        if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
            this.createCsv();
        } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
            this.openCalibrationLabelOption();
        } else {
            this.saveLabelData();
        }
    }

    saveLabelData(): void {
        if (!this.validateRequestData()) {
            this.messageDialogBoxService.show(this.getVariMessage('INVALID_REQUEST'), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let gtCalCSVData: LabelGtCal = this.prepParamsForCsv();
        let params: SaveLabelDataRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "gtCalCSVData": gtCalCSVData
        };

        this.gtProcessCaliResultsService.saveLabelData(params).subscribe(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('GT_CAL_LABEL_RECORD_SAVED'), MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    prepParamsForCsv(): LabelGtCal {
        return {
            "toolNum":         this.domain.gtSelectRow.toolNum,
            "toolDesc":        this.domain.gtSelectRow.toolNumDesc,
            "partNumber":      this.gtMaster.partNumber,
            "calCompleteDate": frmtDateToDate(this.currentCalibRec.completeDate),
            "calDueDate":      frmtDateToDate(this.currentCalibRec.calDueDate),
            "passFail":        this.currentCalibRec.passOrFail,
            "certNumber":      this.currentCalibRec.cirtificateNumber
        };
    }

    createCsv (): void {
        let form: HTMLFormElement = this.constructCsvDownloadForm();
        form.submit();
        document.body.removeChild( form );
    }

    constructCsvDownloadForm (): HTMLFormElement {
        this.API_BASE_URL = this.tipSharedService.angularDataService.getBaseApiUrl();
        let url: string = this.API_BASE_URL + 'gt/downloadGtCalCSV';
        let form: HTMLFormElement = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";
        form.name = "csvDownloadForm";

        this.addFieldsToCsvDownloadForm( form );

        document.body.appendChild( form );
        this.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), MESSAGE_DIALOG_BOX.OK);
        return form;
    }

    addFieldsToCsvDownloadForm ( form: HTMLFormElement ): void {
        let data: string = JSON.stringify( this.prepParamsForCsv() );
        let hiddenField: HTMLInputElement = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", data );
        form.appendChild( hiddenField );
    }

    openCalibrationLabelOption(): void {
        showModal('#calibrationLabel');
        if (lodash.isEmpty(this.labelType)) {
            this.labelType = "v1";
        }
    }

    printLabel (): void {
        if (this.validateRequestData()) {
            showModal('#calibrationLabel');
            let form: HTMLFormElement = this.constructDownloadForm();
            form.submit();
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData(): boolean {
        let isValid: boolean = true;
        if (!this.domain.gtSelectRow.gtsn || !this.userData.businessUnit) {
            isValid = false;
        }
        return isValid;
    }

    constructDownloadForm(): HTMLFormElement {
        this.API_BASE_URL = this.tipSharedService.angularDataService.getBaseApiUrl();
        let url: string = this.API_BASE_URL + "gt/getLabel";
        let form: HTMLFormElement = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";
        form.name = "labelDownloadForm";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(form: HTMLFormElement): void {
        let params: GtCalResultRequestDTO = this.prepParamsForReport();

        Object.keys(params).forEach((key) => {
            let value: any = params[key];

            let hiddenField: HTMLInputElement = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
    }

    prepParamsForReport(): GtCalResultRequestDTO {
        let params: GtCalResultRequestDTO;
        params.gtsn = this.domain.gtSelectRow.gtsn;
        params.businessUnit = this.userData.businessUnit;
        params.labelType = this.labelType;
        return params;
    }

    setEditorConfig(): void {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance: dxHtmlEditor = e.component;
            let quillInstane: any = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source: string) => {
                if (source == 'user') {
                    self.remarkChanged();
                }
            });
        };
        editorConfig.readOnly = this.isReadOnlyOrNoEditClsAccess();
        editorConfig.bindingOptions = {
            "value":    this.currentCalibRec.remarkText,
            "readOnly": this.isReadOnlyOrNoEditClsAccess(),
            "disabled": false
        };
        setHtmlConfigToComponent(this.inspRemarkContainerEditorComponent, editorConfig);
    }

    supplierDrillDownOpen(): void {
        this.showInfoDrilldownFrom(this.currentCalibRec.supplier, this.getVariMessage('SUPPLIER'), INFO_DRILLDOWN_TYPE.SUPPLIER, this.currentCalibRec.siteCode);
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            setTimeout(() => {
                // showInfoDrilldown(this, caption, params);
                this.infoDrillDownComponent.loadComponent().then(component => {
                    component.showInfoDrilldown(caption, params);
                })
            }, 0);
        }
    }

    openAssignedToFindForm(): void {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            // openPersonApprovalGroupModal(this, "GT_PROCESS");
            this.reassigneeFindFormComponent.loadComponent().then(component => {
                component.showPersonApprovalFindForm(false, null);
            })
        }, 0);
    }

    setValueFromAssigneeFindForm(newWhoResp: ReassignParams): void {
        this.currentCalibRec.endLogin = newWhoResp.newWhoResp;
        this.screenDataModified();
    }
}
