// LINT_TAG C095F2B2325A0EFCB9612DE07E05A91848D84D4DE3A7E6FF03569A27F7969472
'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridClearFilter, getToolBarConfig, initGridStateStoring, gridGetSelectedRowsDataAll, gridSaveEditData, gridGetSelectedRowKeys } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openSerialAssignFindForm } from '../../common/serialAssignFindForm/serialAssignFindForm.controller';
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openInventoryItemNumberFindForm } from '../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm.controller';
import { openUidForm } from '../../common/uidForm/uidForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openRiTraceSelect } from '../../common/riTraceSelect/riTraceSelect.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { openDataSegmentFindForm } from '../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import lodash from 'lodash';
import moment from 'moment';
import { TcDetailService } from './tcDetail.service';
import { TraceableConfigurationService } from '../traceableConfiguration.service';
import { TraceableConfigurationDomain } from '../traceableConfiguration.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { TraceableConfigurationCommonController } from '../traceableConfigurationCommon';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import angular from 'angular';
import DevExpress from 'devextreme';
import { message } from 'gulp-typescript/release/utils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import messageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import TcDetailController from '../../traceableConfiguration/tcDetail/tcDetail.controller';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateDetailedToDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { getDefaultHtmlEditorConfig } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { DmTypeHistoryModule } from '../../codeMaintenance/dmType/dmTypeHistory/dmTypeHistory.module';
@Component({
	selector: 'tc-list',
    templateUrl: './tcList.html'
})
export class TcDetail extends TraceableConfigurationCommonController implements OnInit, OnDestroy, AfterViewInit{
    stateParams: any;
    isTcDetailFromChange: boolean;
    haveChangesBeenMade: boolean;
    rowConfirmationChanged: boolean;
    lowerLevelPartNumberEditingStart: boolean;
    lowerLevelReceiverNumEditingStart: boolean;
    lowerLevelWorkOrderEditingStart: boolean;
    defaultAllSelectedEdit: boolean;
    isFailedLowerLevelValidation: boolean;
    originalCurrentLowerRecord: any;
    UlCompleteDefer: any;
    zoomElement: any;
    tcLowerAuditGridGenericName: string;
    tcLowerAuditGridContainer: string;
    tcLowerLevelConfigGenericName: string;
    tcLowerLevelGridContainer: string;
    tcUpperLevelAuditGridGenericName: string;
    tcUpperLevelAuditGridContainer: string;
    tcUpperLevelAuditList: any[];
    deletedLowerLevelList: any[];
    snLowerLevelEntry: any;
    isOperationalizedBom: boolean;
    continueWithoutSaving: any;
    snUpperLevelFilter: any;
    oldSnUpperLevelFilter: any;
    snUpperLevel: any;
    tcLowerLevelList: any[];
    tcOldLowerLevelList: any[];
    tcModifiedLowerLevelList: any[];
    isUpperLevelCommentsChange: boolean;
    otherFilter: any;
    sortableObptions3: any;
    snSetupObj: any;
    snPwadmin: any;
    opStepSub: boolean;
    tiOnly: boolean;
    tiMissing: boolean;
    partNumFilter: string;
    workOrderMRUValues: any;
    receiverNumberMRUValues: any;
    warningMessageYesNo: string;
    allowShowConfirmRow: boolean;
    savedEnableConfirmRow: boolean;
    enableConfirmRow: any;
    showConfirmRow: any;
    showUnconfirmRow: boolean;
    skipLowerLevelValidation: boolean;
    newData: any;
    warningMessageOk: any;
    llSerialNumberChanged: boolean;
    llPartNumberChanged: boolean;
    uidLowerEnabled: boolean;
    uidUpperEnabled: boolean;
    targetRow: any;
    failedRow: any;
    skipDupRowValidation: boolean;
    isFromUIConfig: boolean;
    stateName: string;
    snParamsDomain: any;
    gridCanEdit: boolean;
    userCanEditLower: boolean;
    selectBOMPartRevContainer: string;
    tcLowerAuditList: any[];
    nextId: number;
    upperLevelAuditComments: string;
    lowerLevelAuditComments:string;
    tcLowerLevelGridConfig: TipGridConfig<any>;
    bomPartRevGridConfig: TipGridConfig<any>;
    confirmRowButtonClicked: boolean;
    self: any;
    upperLevelAuditTextArea: any;
    lowerLevelAuditTextArea: any;
    upperLevelAuditAttachSettings: any;
    lowerLevelAuditAttachSettings: any;
    upperLevelFilterElements: any;
    lowerLevelEntryElements: any;
    configurationComplete: any;
    isScreenViewOnly: any;
    upperLevelTextArea: any;
    lowerLevelTextArea:any;
    upperLevelAttachSettings: any;
    lowerLevelAttachSettings: any;
    currentLowerRecord: any;
    lowerRowData: any;
    currentRecordIndex: number;
    currentLowerRecordOrig: any[];
    newRec: any;
    lowerGridResults: any;
    customEditField: any;
    oldDataForCancel: any;
    oldLlSerialNumber: any;
    lowerRecordReturned: boolean;
    evaluatedLowerRecord: any;
    isApplyClicked: boolean;
    latestSnUpperLevel: any;
    errorMessageKeyValue: string;
    reallyContinueWithoutSaving: boolean;
    goingToStateWithoutSaving: any;
    tcUpperLevelAuditGridConfig: TipGridConfig<any>;
    tcLowerAuditGridConfig: TipGridConfig<any>;
    deviceApprovalListGridConfig: TipGridConfig<any>;
    deviceApprovalListGridData: any;
    isSerialized: any;
    selectedRow: any;
    password: string;
    lowerEditingStart: boolean;
    enableApplyChanges: boolean;
    filterLockedUpperLevels: any[];
    failedOpCodeList: any[];
    warningMessage: string;
    modalYesEvent: any;
    modalNoEvent: any;
    modifyTcRecord: any;
    itemMasterRec: any;
    partSelectWarnMessage: string;
    newTcRecord: any;
    ulPartRevFromServer: any;
    isTraceBomConfirmed:any;
    specifyUseTraceBom: boolean;
    skipValidation: boolean;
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
    snBOMUpperList: any;
    showInspectionText: boolean;
    upperLevelUidForm: any;
    adminDrawerView: any;
    upperLevelView: any;
    lowerLevelView: any;
    lookUpUIElementById: any;
    customElementData: any;
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    sortableOptionsAdminDrawer: any;
    sortableOptionsUpperLevelView: any;
    sortableOptionsLowerLevelView: any;
    receiving: boolean;
    updating: boolean;
    movedFromView: string;
    requiredCustomElementWarningMessage: any;
    onlyToleranceVal: any;
    toleranceValidationWarningMessages: any;
    onlyRequiredVal: any;
    currentLowerIndex: number;
    tcLowerLevelListGridHelper: GridHelper;
    tcLowerLevelListGridDataSource: TipGridDataSource<any>;
    @ViewChild('tcLowerLevelGrid') tcLowerLevelGrid: GridComponent;
    @ViewChild('tcLowerAuditGrid') tcLowerAuditGrid: GridComponent;
    @ViewChild('incompOpGrid') incompOpGrid: GridComponent;
    @ViewChild('tcUpperLevelAuditGrid') tcUpperLevelAuditGrid: GridComponent;
    @ViewChild('deviceApprovalListGrid') deviceApprovalListGrid: GridComponent;

    constructor ( public tcDetailService:TcDetailService, public traceableConfigurationService: TraceableConfigurationService, public domain:TraceableConfigurationDomain, shopfloorexecutiondomain, public notificationService: NotificationService , snparamsdomain, public tipSharedService: TipSharedService) {
        super( "tcDetail", domain, traceableConfigurationService, tipSharedService );
       
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        this.tcDetailService = tcDetailService;
        this.self =this;
     
        this.isTcDetailFromChange = false;
        this.notificationService = notificationService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
        this.UlCompleteDefer = [];
        this.haveChangesBeenMade = false;
        this.rowConfirmationChanged = false;
        this.domain.deviceApprovalForCompletion = false;
        // this.hasAddData = false;
        this.lowerLevelPartNumberEditingStart = false;
        this.lowerLevelReceiverNumEditingStart = false;
        this.lowerLevelWorkOrderEditingStart = false;
        this.defaultAllSelectedEdit = false;
        this.isFailedLowerLevelValidation = false;
        this.domain.isRowUpdated = false;
        this.domain.isNewRow = false;
        this.originalCurrentLowerRecord = {};
        this.findFormLoaded = {};
       
        this.domain.showEventIntervalSegments = false;

        if (this.domain.fullView == null || this.domain.fullView == undefined) {
            this.domain.fullView = true;
        }

        this.tcLowerAuditGridContainer = this.enums.TC_LOWER_AUDIT_GRID_CONTAINER;
        this.tcLowerAuditGridGenericName = this.enums.TC_LOWER_AUDIT_GRID_GENERIC_NAME;

        this.tcLowerLevelGridContainer = this.enums.TC_LOWER_LEVEL_GRID_CONTAINER;
        this.tcLowerLevelConfigGenericName = this.enums.TC_LOWER_LEVEL_GRID_GENERIC_NAME;

        this.tcUpperLevelAuditGridContainer = this.enums.TC_UPPER_LEVEL_GRID_CONTAINER;
        this.tcUpperLevelAuditGridGenericName = this.enums.TC_UPPER_LEVEL_GRID_GENERIC_NAME;
        this.tcUpperLevelAuditList = [];

        this.deletedLowerLevelList = [];

        // this.tcSelectPartRevisionGridContainer = this.enums.TC_SELECT_PART_REVISION_GRID_CONTAINER;
        // this.tcSelectPartRevisionGridGenericName = this.enums.TC_SELECT_PART_REVISION_GRID_GENERIC_NAME;
        // this.tcSelectPartRevisionList = []
        // this.tcSelectPartRevisionGridConfig = null;

        this.continueWithoutSaving = true;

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

        this.snUpperLevel = {};
        this.tcLowerLevelList = [];
        this.tcModifiedLowerLevelList = [];
        this.tcOldLowerLevelList = [];

        this.isUpperLevelCommentsChange = false;

        this.domain.upperLevelComments = "";
        this.domain.lowerLevelComments = "";
        this.snSetupObj = {};
        this.snPwadmin = {};
        this.getPwadmin();
        this.opStepSub = false;
        this.massDataEntry = false;
        this.tiOnly = false;
        this.tiMissing = false;
        this.partNumFilter = '';
        this.partNumberMRUValues = this.dataService.getMRUList( "partNumberMRU" );
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.receiverNumberMRUValues = this.dataService.getMRUList( "receiverNumberMRU" );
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
        this.allowShowConfirmRow = ( this.domain.snSetup && this.domain.snSetup.enableLowerQaConfirm === 'T' );
        this.savedEnableConfirmRow = ( this.domain.snPwadmin && this.allowShowConfirmRow && this.domain.snPwadmin.allowLowerQaConfirm === 'T' );
        this.enableConfirmRow = this.savedEnableConfirmRow;
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;
        this.skipLowerLevelValidation = false;
        this.skipDupRowValidation = false;
        this.newData = {} ;
        this.warningMessageOk = null;
        this.llSerialNumberChanged = false;
        this.llPartNumberChanged = false;
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.tipSharedService.stateInfoService.stateInfo.previousState;
        this.uidLowerEnabled = false;
        this.uidUpperEnabled = false;
        this.targetRow = null;
        this.failedRow = null;

        // TWJ-2345
        this.isFromUIConfig = false;
        this.stateName = this.tipSharedService.stateInfoService.stateInfo.currentState;
        if (this.stateName.includes('snparamsuiconfig')) {
            this.snUpperLevel = {};
            this.isFromUIConfig = true;
            this.snParamsDomain = snparamsdomain;
            this.domain.clear();
            this.setLanguageFromUiConfiguration();
        }

      //TODO

        // $scope.$on('$stateChangeStart',  (event, toState, toParams, fromState, fromParams) => {
        //     let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
        //     if (this.isTcDetailFromChange || (dataGrid && dataGrid.hasEditData()) || this.haveChangesBeenMade) {
        //         event.preventDefault();
        //         let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        //         this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     }
        // });
        
	

        // $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
        //     this.setLanguageFromUiConfiguration();
        // });

        this.subscribeToEventQueueService(this.domain, "UI_CONFIG_LANGUAGE_CHANGED", (event) => {
            this.setLanguageFromUiConfiguration();
        });

        if ( this.domain.isShopFloorTc ) {
            this.domain.externalDomain = shopfloorexecutiondomain;
            if ( this.domain.externalDomain ) {
                this.domain.externalDomain.tab = 'TC';
            }
            //      this.domain.externalDomain.currentOperationInfo.operation.limitConfigAccess = 'T';
            //      this.domain.snPwadmin.allowLimitOpcodeConfigs = 'T';

            if ( this.domain.externalDomain.currentOperationInfo.operation && this.domain.externalDomain.currentOperationInfo.operation.limitConfigAccess == 'F' || ( (this.domain.externalDomain.currentOperationInfo.operation) && ( this.domain.externalDomain.currentOperationInfo.operation.limitConfigAccess == 'T' ) && ( this.domain.snPwadmin.allowLimitOpcodeConfigs == 'T' ) ) ) {
                console.log( 'view a Traceable Configuration record' );
            } else {
                console.log( "user can't view a Traceable Configuration record" );
                this.warningMessage = "You can't view selected Traceable Configuration";
                this.tipSharedService.uiRouter.stateService.go( 'error', { "data": this.warningMessage } );
            }
        } else {
            this.domain.externalDomain = null;
        }

        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("traceconfigmassdataentry")) {
            this.domain.accessType = this.stateParams.accessType;
        }
        this.applyMenuItemAccess();
        this.gridCanEdit = this.userCanEditLower ;
        if (this.domain.externalDomain == null && this.domain.accessType != 'E') {
            this.userCanEditLower = false;
            this.gridCanEdit = this.userCanEditLower;
        }

        $log.info( "gridCanEdit: ", this.gridCanEdit );

        this.selectBOMPartRevContainer = "selectBOMPartRevContainerForTc";
        // this.selectBOMPartRev = this.enums.SELECT_BOM_PART_REVISION;
        // this.bomPartRevGridConfig = this.getBomPartRevisionGrid( this.vari[0] );

        this.tcLowerAuditList = [];
        this.defaultUiFields();
        this.tcLowerLevelList = [];
        //TODO
        // this.mapSource = new DevExpress.data.DataSource( {
        //     "store":    this.tcLowerLevelList,
        //     "paginate": false,
        //     "key":      "id"
        // } );

        this.nextId = 0;
        this.massDataEntry = this.tipSharedService.stateInfoService.stateInfo.currentState.includes("traceconfigmassdataentry");

        let promise1 = this.getSnSetUp();
        let promise2 = this.getSnPwadmin();
        let promise3 = this.getTcLowerLevelList();
        Promise.all([ promise1, promise2, promise3 ]).then(() => {
            this.applyMenuItemAccess();
            this.initAttachmentBars();

            this.bomPartRevGridConfig = this.getBomPartRevisionGrid( this.vari[0] );
            //this.loadUpperLevelCommentAttachments( this.domain.tcSelectedRow );

            this.loadUpperLevelCommentAttachments(this.domain.tcSelectedRow);
            this.loadLowerLevelCommentAttachments(null);
            this.activate();

            this.upperLevelAuditComments = "";
            this.lowerLevelAuditComments = "";
            this.initAuditAttachmentBars();

            if (this.stateParams && this.stateParams.accessType) {
                this.domain.accessType = this.stateParams.accessType;
            }

            if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("traceconfigmassdataentry")) {
                setTimeout(() => {
                    this.domain.accessType = this.stateParams.accessType;
                    this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig(this.vari[0]);
                    setTimeout(() => {
                        this.selectMassDataEntry();
                      
                    this.filterChange();
                    }, 0);
                    // this.getTcLowerLevelList();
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
            let displayAdminPane = false;
            this.handleAdminUIPaneOpenClose("SNParamsTcDetailParentId", displayAdminPane);
        });

        // $scope.$on('GET_TC_LOWER_LEVEL_LIST', () => {
        //     if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration.sfetcdetail")) {
        //         this.getTcLowerLevelList();
        //     }
        // });

        this.subscribeToEventQueueService(this.domain, "GET_TC_LOWER_LEVEL_LIST", (event) => {
                if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration.sfetcdetail")) {
                this.getTcLowerLevelList();
            }
        });

       
        this.subscribeToEventQueueService(this.domain, "TRIGGER_DEVICE_APPROVAL", (event) => {
            this.triggerDeviceApprovalAfterTcComplete();
        });

       

        this.subscribeToEventQueueService(this.domain, "OPERATION_CHANGED", (event) => {
                if (this.domain.isShopFloorTc) {
                this.tipSharedService.uiRouter.stateService.go('app.shopfloorexecution.sfetraceableconfiguration.sfetclist');
            }
        });

        

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", (event) => {
            //TODO
            //      if (recordSaved) {
            //     self.saveConfiguration();
            // } else {
            //     self.initializeUILayout();
            // }
        });

        this.confirmRowButtonClicked = false;
    }
    ngOnInit(): void {
       super.onInit();
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.tcLowerLevelListGridHelper = new GridHelper(this.dataService, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName, this.tcLowerLevelGrid.getGridInstance());
        this.tcLowerLevelListGridDataSource = new TipGridDataSource(
            this.domain.getLowerLevelOriginalGridData.bind(this.domain),
            this.domain.getLowerLevelCurrentGridResults.bind(this.domain),
            this.domain.getLowerLevelCurrentSelectedRecord.bind(this.domain),
            this.domain.getLowerLevelCurrentRecordIndex.bind(this.domain),
            this.domain.setLowerLevelCurrentGridResults.bind(this.domain),
            this.domain.setLowerLevelCurrentSelectedRecord.bind(this.domain),
            this.domain.setLowerLevelCurrentRecordIndex.bind(this.domain),
        );
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "snParamsDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    allowComplete () {
        return !(this.hasEditData() || this.haveChangesBeenMade || this.configurationComplete || this.domain.snPwadmin.allowConfigComplete != 'T' || (this.domain.externalDomain == null && this.domain.accessType != 'E') || this.isScreenViewOnly);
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
    // allowChangeNontraceFields ( configurationComplete ) {
    //     /*
    //      when  "Allow non-traceability fields to be changed on a traceable configuration" is selected
    //      this.domain.snPwadmin.allowChangeNontraceFields == 'T';
    //      then
    //    isAllowChangeNontraceFields = true;

    //     when  "Allow non-traceability fields to be changed on a traceable configuration" is not selected
    //      this.domain.snPwadmin.allowChangeNontraceFields == 'F';
    //      then
    //    isAllowChangeNontraceFields = false;
    //    */

    //     let isAllowChangeNontraceFields = true;
    //     if ( this.domain.snPwadmin && this.domain.snPwadmin.allowChangeNontraceFields == 'T' ) {
    //         isAllowChangeNontraceFields = true;
    //     }

    //     if ( this.domain.snPwadmin && this.domain.snPwadmin.allowChangeNontraceFields == 'F' ) {
    //         isAllowChangeNontraceFields = false;
    //     }

    //     console.log( 'allowChangeNontraceFields' );
    //     return ( ( ( ( typeof ( configurationComplete ) == "undefined" ) || ( configurationComplete == false ) ) && isAllowChangeNontraceFields == true ) ? false : true );
    // }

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
        //console.log( 'lockUlConfigCmnt' );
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
        //console.log( 'lockPartRev' );
        return ( ( ( ( typeof ( configurationComplete ) == "undefined" ) || ( configurationComplete == false ) ) && isLockPartRev == false ) ? false : true );
    }

    defaultUiFields () {
        let showTraceCodes = this.domain.showTraceCodes;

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
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "ngBlurEventName": "filterChange",
                "dataSourceName":  "snUpperLevelFilter",
                "bindValue":       "ulLotCode",
            }, {
                "id":              3,
                "elementType":     "checkbox",
                "displayLabelID":  "CURRENT_OPERATION_STEP_ORDER_SUB_STEP_ORDER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "dataSourceName":  "otherFilter",
                "bindValue":       "opStepSub",
                "ngBlurEventName": "filterChange"
            }, {
                "id":              4,
                "elementType":     "input",
                "displayLabelID":  "SERIAL_NUMBER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "ngBlurEventName": "filterChange",
                "dataSourceName":  "snUpperLevelFilter",
                "bindValue":       "ulSerialNumber",
            }, {
                "id":              5,
                "elementType":     "input",
                "displayLabelID":  "HEAT_CODE",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "ngBlurEventName": "filterChange",
                "dataSourceName":  "snUpperLevelFilter",
                "bindValue":       "ulHeatCode",
            }, {
                "id":              6,
                "elementType":     "input",
                "displayLabelID":  "DATE_CODE",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "ngBlurEventName": "filterChange",
                "dataSourceName":  "snUpperLevelFilter",
                "bindValue":       "ulDateCode",
            }, {
                "id":              7,
                "elementType":     "input",
                "displayLabelID":  "WORK_ORDER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "ngBlurEventName": "filterChange",
                "dataSourceName":  "snUpperLevelFilter",
                "bindValue":       "workOrder",
            }, {
                "id":              8,
                "elementType":     "input",
                "displayLabelID":  "RECEIVER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "ngBlurEventName": "filterChange",
                "dataSourceName":  "snUpperLevelFilter",
                "bindValue":       "ulReceiverNumber",
            }, {
                "id":              9,
                "elementType":     "input",
                "displayLabelID":  "TRACE_CODE",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "ngBlurEventName": "filterChange",
                "dataSourceName":  "snUpperLevelFilter",
                "bindValue":       "ulTraceCode",
            // }, {
            //     "id":             19,
            //     "elementType":    "input",
            //     "displayLabelID": "PART_NUMBER",
            //     "isVisible":      showTraceCodes,
            //     "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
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
                "isDisabled":       (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "ngClickEventName": "defaultAllSelected"
            }, {
                "id":          12,
                "elementType": "filler",
                "isVisible":   true
            }, {
                "id":             13,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "lotCode",
            }, {
                "id":             14,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "heatCode",
            }, {
                "id":             15,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "dateCode",
            }, {
                "id":             16,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "workOrder",
            }, {
                "id":             17,
                "elementType":    "input",
                "displayLabelID": "RECEIVER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "receiverNumber",
            }, {
                "id":             18,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes || (this.domain.externalDomain == null && this.domain.accessType != 'E'),
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "traceCode",
            }
        ];

        this.assignUILayoutDataSources( this.upperLevelFilterElements );
        this.assignUILayoutDataSources( this.lowerLevelEntryElements );
    }

    defaultAllSelected () {
        let rows = gridGetSelectedRowsDataAll( this.tcLowerLevelGridContainer );
        for ( let row of rows ) {
            if ( row.isConfigComplete !== 'T' ) {
                let changed = false;
                if ( this.snLowerLevelEntry.lotCode && this.snLowerLevelEntry.lotCode !== row.lotCode ) {
                    this.handleLotCodeChange(row, this.snLowerLevelEntry.lotCode);
                    row.lotCode = this.snLowerLevelEntry.lotCode;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.heatCode && this.snLowerLevelEntry.heatCode !== row.heatCode ) {
                    row.heatCode = this.snLowerLevelEntry.heatCode;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.dateCode && this.snLowerLevelEntry.dateCode !== row.dateCode ) {
                    row.dateCode = this.snLowerLevelEntry.dateCode;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.workOrder && this.snLowerLevelEntry.workOrder !== row.workOrder ) {
                    row.workOrder = this.snLowerLevelEntry.workOrder;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.receiverNumber && this.snLowerLevelEntry.receiverNumber !== row.receiverNumber ) {
                    row.receiverNumber = this.snLowerLevelEntry.receiverNumber;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.traceCode && this.snLowerLevelEntry.traceCode !== row.traceCode ) {
                    row.traceCode = this.snLowerLevelEntry.traceCode;
                    changed = true;
                }
                if ( changed ) {
                    this.clearQaConfirmedFields(row);
                    row.isModified = true;
                    this.defaultAllSelectedEdit = true;
                    this.updateModifiedRow( this.tcDetailService.convertRow( row, false, true, false ) );
                }
            }
        }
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
                    // [ "stepOrder", "=", null ],
                    // "or",
                    // [
                    [ "stepOrder", "=", currentOp.stepOrder ]
                    // ]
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
        if ( !self.massDataEntry ) {
            let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
            if ( dataGrid && comboFilter ) {
                dataGrid.filter( comboFilter );
            } else if ( dataGrid && dataGrid.getDataSource() && !comboFilter ) {
                dataGrid.clearFilter();
            }
        } else {
            if ( self.checkSnUpperLevelFilterChange() ) {
                self.updateOldSnUpperLevelFilter();
                let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
                if ( dataGrid ) {
                    dataGrid.filter( comboFilter );
                }
            } else {
                let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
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
            "dataSource":    this,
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
            "isViewOnly":          this.isScreenViewOnly,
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
            "isViewOnly":          this.isScreenViewOnly,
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
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_TC_CONFIGURATION;
            this.tipSharedService.uiRouter.stateService.go( 'error', { "data": this.warningMessage } );
        } else if (this.domain.accessType == "E" && !this.isDisabledFromSFE()) {
            this.isScreenViewOnly = false;
            this.userCanEditLower = !this.isScreenViewOnly && !this.configurationComplete && this.snUpperLevel && this.snUpperLevel.rstatus != 'D';
        } else if (this.domain.accessType == "V" || this.isDisabledFromSFE()) {
            this.isScreenViewOnly = true;
            this.userCanEditLower = false;
        }
        this.gridCanEdit = this.userCanEditLower;
    }

    getLowerAuditGridConfig ( lang, activateMassDataEntry?:any ) {
        let gridConfig = new GridController().getGridDefaultConfig();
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
        gridConfig.columns = this.tcDetailService.getLowerLevelGridColumns( lang, true /* this.gridCanEdit */, this.domain );
        gridConfig.columnAutoWidth = true;
        gridConfig.keyExpr = "id";
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.editing = {
            "mode": 'cell',
           'allowUpdating': this.gridCanEdit
        };
       
        var self = this;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();

            superOnContentReady( e );

            this.tcLowerLevelListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this),
            })
            this.tcLowerLevelListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
            });
                //TODO
            // let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );

            // if ( self.tcLowerLevelList.length > 0 && e.component._isReady ) {
            //     let filter = dataGrid.getCombinedFilter();
            //     let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            //     let lastSelectedRow = self.currentLowerRecord;
            //     let keys = dataGrid.getSelectedRowKeys();
            //     if ( keys.length == 0 && ( lastSelectedRow == null || angular.equals( lastSelectedRow, {} ) ) ) {
            //         e.component.selectRowsByIndexes( 0 );
            //         self.lowerRowData = e.component.getSelectedRowsData( 0 )[0];
            //         if ( self.lowerRowData ) {
            //             self.currentLowerRecord = self.lowerRowData;
            //             self.uidLowerEnabled = self.lowerRowData.llSerialNumber ? true : false;
            //         } else {
            //             self.uidLowerEnabled = false;
            //         }
            //     }

            //     self.mapSource.filter( filter ? filter : null );
            //     self.mapSource.sort( sortOptions ? sortOptions : null );

            //     self.lowerGridResults = self.mapSource.store()._array;

            //     if ( filter || sortOptions ) {
            //         self.mapSource.load()
            //             .done( function ( items ) {
            //                 self.lowerGridResults = items;
            //                 if ( self.firstLoad ) {
            //                     self.currentLowerIndex = 0;
            //                     self.uidLowerEnabled = items[0] ? (items[0].llSerialNumber ? true : false) : false;
            //                     self.changeSelectedRow();
            //                 } else {
            //                     self.firstLoad = false;
            //                 }
            //             } );
            //     }
            // }

             e.component.endUpdate();
        };

        // gridConfig.onCellPrepared = (e) => {
        //     if (e.key && e.row) {
        //         if (e.row.isSelected) {
        //             e.cellElement.css('backgroundColor', '#3693f8');
        //         }
        //     }
        // };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (this.hasEditData()) {
            //     event.preventDefault();
            //     self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
            //     angular.element('#warningMess').modal('show');
            // } else {
            let promise = new Promise((resolve)=>{
                resolve([]);
             })
            if (e.currentDeselectedRowKeys.length > 0) {
                this.targetRow = this.tcLowerLevelList.find(item => item.id == e.currentDeselectedRowKeys[0]);
                if (this.targetRow) {
                    promise = saveAttachmentBars([ this.lowerLevelAttachSettings ]).then(() => {
                        this.targetRow = null;
                    });
                }
            }
            promise.then(() => {
                setTimeout(() => {
                    if (e.selectedRowsData.length > 0) {
                        let row = this.getSelectedRow();
                        if (row) {
                            this.loadLowerLevelCommentAttachments(row);
                            this.enableConfirmRow = this.savedEnableConfirmRow;
                            this.showConfirmRow = this.allowShowConfirmRow && row.qaConfirmed !== 'T';
                            this.showUnconfirmRow = this.allowShowConfirmRow && row.qaConfirmed === 'T';
                            this.uidLowerEnabled = row.llSerialNumber ? true : false;
                        } else {
                            this.uidLowerEnabled = false;
                        }
                        this.currentLowerRecord = row;
                        this.currentRecordIndex = this.tcLowerLevelList.indexOf(e.selectedRowsData[0]);
                        this.currentLowerRecordOrig = angular.copy(this.currentLowerRecord);
                    } else {
                        this.loadLowerLevelCommentAttachments(null);
                    }
                }, 0);
            });
            // }
        };

        gridConfig.onEditorPreparing = (e) => {
            //$log.info('onEditorPreparing', e);
            const superOnValueChanged = e.editorOptions.onValueChanged;
            e.editorOptions.onValueChanged = function (args) {
                this.lowerEditingStart = true;
                this.enableApplyChanges = true;
                let barCodeString = args.value;
                if (barCodeString && ((typeof barCodeString === 'string' && barCodeString instanceof String) && barCodeString.startsWith('PN:'))) {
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
                    self.gridValueChanged('totalQuantity',  e.row.data.totalQuantity);
                }
                superOnValueChanged(args);
            };
            this.tcDetailService.onEditorPreparing( e );
            if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'llSerialNumber' ) {
                    e.editorOptions.onValueChanged = (args) => {
                        let value = args.value ? args.value.toUpperCase() : '';
                        this.handleLlSerialNumberChange(e.row.data, value);
                        e.row.data.llSerialNumber = value;
                        self.getWorkOrderForPNSN(e.row.data.llPartNumber, value, e.row.rowIndex);
                        this.domain.isRowUpdated = true;
                        e.row.data.isModified = true;
                        this.lockIfUnlocked();
                    };
                } else if (e.dataField == 'lotCode') {
                    e.editorOptions.onValueChanged = (args) => {
                        let value = args.value ? args.value.toUpperCase() : '';
                        this.handleLotCodeChange(e.row.data, value);
                        e.row.data.lotCode = value;
                        this.domain.isRowUpdated = true;
                        e.row.data.isModified = true;
                        this.lockIfUnlocked();
                    };
                }
            }
        };

        gridConfig.onEditingStart = (e) => {
            if (self.haveChangesBeenMade == true || e.component.hasEditData()) {
                if (e.data.id != self.currentLowerRecord.id) {
                    e.cancel = true;
                }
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

        gridConfig.onCellClick = (e) => {
            if (self.domain.isRowUpdated == false && !e.component.hasEditData()) {
                if (e.rowType != "header") {
                    this.newRec = self.lowerGridResults.indexOf(e.data);
                    if (e.column && e.column.type != "selection" && self.newRec >= 0) {
                        e.component.selectRows([ e.key ], false);
                        self.currentLowerRecord = e.data;
                    }
                    self.customEditField = e.data;
                    self.oldDataForCancel = angular.copy(e.data);
                }
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if (col.type === 'buttons') {
                    col.visible = false;
                } else if (col.dataField === 'llPartNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.llPartNumber) {
                            container.append(`${options.data.llPartNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.gridCanEdit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click = "vm.openPartNumberFindFormModalForGrid()">`;
                            template += `</i>`;
                            container.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.llPartNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    let params = {
                                        "partNumber":   e.value,
                                        "businessUnit": self.userData.businessUnit
                                    };
                                    self.tcDetailService.getPartData(params).subscribe(data => {
                                        if (data.message) {
                                            self.warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                                            //angular.element('#warningMessageTcDetail').modal('show');
                                            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                            console.log(data.message);
                                        } else {
                                            if (data.itemMaster) {
                                                options.data.partDesc = data.itemMaster.partDesc;
                                                options.data.partCriticality = data.itemMaster.partCriticalityCode;
                                                options.data.externallyManaged = data.itemMaster.externallyManaged;
                                                options.data.traceByTraceCode = data.itemMaster.traceByTraceCode;
                                                options.data.traceByLotCode = data.itemMaster.traceByLotCode;
                                                options.data.traceByHeatCode = data.itemMaster.traceByHeatCode;
                                                options.data.traceByDateCode = data.itemMaster.traceByDateCode;
                                                options.data.traceBySerialNumber = data.itemMaster.traceBySerialNumber;
                                                options.data.traceByWorkOrder = data.itemMaster.traceByWorkOrder;
                                                options.data.traceByShelfLife = data.itemMaster.traceByShelfLife;
                                                options.data.traceByUid = data.itemMaster.traceByUid;
                                                options.data.traceByReceiverNumber = data.itemMaster.traceByReceiverNumber;
                                                options.data.traceByInventoryItemNumber = data.itemMaster.traceByInventoryItemNumber;
                                                options.data.tcmOverConsumptionValid = data.itemMaster.tcmOverConsumptionValid;
                                                options.data.temperatureControlledItem = data.itemMaster.temperatureControlledItem;
                                                options.data.suppressMatAllocToHost = data.itemMaster.suppressMatAllocToHost;
                                                options.data.treatInventoryAsSingleItem = data.itemMaster.treatInventoryAsSingleItem;
                                                options.data.lifeCycleDuration = data.itemMaster.lifeCycleDuration;
                                                // let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
                                                // let i = dataGrid.getRowIndexByKey(options.key );
                                                // dataGrid.cellValue( i, "partDesc", data.itemMaster.partDesc );
                                                // dataGrid.cellValue( i, "partCriticality", data.itemMaster.partCriticalityCode );
                                                // dataGrid.cellValue( i, "traceByTraceCode", data.itemMaster.traceByTraceCode );
                                                // dataGrid.cellValue( i, "traceByLotCode", data.itemMaster.traceByLotCode );
                                                // dataGrid.cellValue( i, "traceByHeatCode", data.itemMaster.traceByHeatCode );
                                                // dataGrid.cellValue( i, "traceByDateCode", data.itemMaster.traceByDateCode );
                                                // dataGrid.cellValue( i, "traceBySerialNumber", data.itemMaster.traceBySerialNumber );
                                                // dataGrid.cellValue( i, "traceByWorkOrder", data.itemMaster.traceByWorkOrder );
                                                // dataGrid.cellValue( i, "traceByShelfLife", data.itemMaster.traceByShelfLife );
                                                // dataGrid.cellValue( i, "traceByUid", data.itemMaster.traceByUid );
                                                // dataGrid.cellValue( i, "traceByReceiverNumber", data.itemMaster.traceByReceiverNumber );
                                                // dataGrid.cellValue( i, "traceByInventoryItemNumber", data.itemMaster.traceByInventoryItemNumber );
                                            }
                                        }
                                    });
                                    self.getWorkOrderForPNSN(e.value, options.row.data.llSerialNumber, options.rowIndex);
                                },
                                "onFocusOut": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                },
                            });
                        if (self.gridCanEdit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openPartNumberFindFormModalForGrid()">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                } else if (col.dataField == 'llSerialNumber') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        container.append(options.data.llSerialNumber ? options.data.llSerialNumber : '');
                        // container.append('</span>');
                        if (options.data.traceBySerialNumber != 'F') {
                            container.addClass('tip-required-traceability-blue-background');
                        } else if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.llSerialNumber,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                } else if (col.dataField == 'lotCode') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        container.append(options.data.lotCode ? options.data.lotCode : '');
                        // container.append('</span>');
                        if (options.data.traceByLotCode != 'F') {
                            container.addClass('tip-required-traceability-blue-background');
                        } else if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.lotCode,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                } else if (col.dataField == 'heatCode') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        container.append(options.data.heatCode ? options.data.heatCode : '');
                        // container.append('</span>');
                        if (options.data.traceByHeatCode != 'F') {
                            container.addClass('tip-required-traceability-blue-background');
                        } else if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.heatCode,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                } else if (col.dataField == 'dateCode') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        container.append(options.data.dateCode ? options.data.dateCode : '');
                        // container.append('</span>');
                        if (options.data.traceByDateCode != 'F') {
                            container.addClass('tip-required-traceability-blue-background');
                        } else if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.dateCode,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                } else if (col.dataField == 'traceCode') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        container.append(options.data.traceCode ? options.data.traceCode : '');
                        // container.append('</span>');
                        if (options.data.traceByTraceCode != 'F') {
                            container.addClass('tip-required-traceability-blue-background');
                        } else if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.traceCode,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                } else if (col.dataField == 'inventoryItemNumber') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        container.append(options.data.inventoryItemNumber ? options.data.inventoryItemNumber : '');
                        // container.append('</span>');
                        if (options.data.traceByInventoryItemNumber != 'F') {
                            container.addClass('tip-required-traceability-blue-background');
                        } else if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        }
                    };

                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.inventoryItemNumber,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                } else if (col.dataField == 'container') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        container.append(options.data.container ? options.data.container : '');
                        // container.append('</span>');
                        if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.container,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                } else if (col.dataField == 'shelfLifeExpiration') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        container.append(options.data.shelfLifeExpiration ? options.data.shelfLifeExpiration : '');
                        // container.append('</span>');
                        if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.shelfLifeExpiration,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                } else if (col.dataField == 'shelfLifeWipExpiration') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        let formattedDateTime = '';
                        if (options.data.shelfLifeWipExpiration) {
                            let dateObj = frmtDateToDate(options.data.shelfLifeWipExpiration);
                            formattedDateTime = moment(dateObj).format("M/D/YYYY, h:mm A");
                        }

                        container.append(formattedDateTime);
                        // container.append('</span>');
                        if (self.isTraceabilityReadOnly(options.data)) {
                            container.addClass('readonly');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.shelfLifeWipExpiration,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                } else if (col.dataField == 'workOrder') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.workOrder) {
                            container.append(`${options.data.workOrder} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.gridCanEdit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click = "vm.openWorkOrderFindMoadlFromGrid()">`;
                            template += `</i>`;
                            container.append(self.$compile(template)(self.scope));
                        }
                        if (options.data.traceByWorkOrder == 'T') {
                            container.addClass('tip-light-blue-background');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.workOrder,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.currentLowerRecord.workOrder = (e.value ? e.value : '');
                                },
                                "onFocusOut": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                },
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                }
                            });
                        if (self.gridCanEdit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openWorkOrderFindMoadlFromGrid()">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                } else if (col.dataField == 'receiverNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.receiverNumber) {
                            container.append(`${options.data.receiverNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.traceByReceiverNumber != 'F') {
                            container.addClass('tip-required-traceability-blue-background');
                        }

                        if (self.gridCanEdit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click = "vm.openReceiverFindModlaFromGrid(${options.rowIndex})">`;
                            template += `</i>`;
                            container.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.receiverNumber,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    // options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.receiverNumber = (e.value ? e.value.toUpperCase() : '');
                                    self.evaluateReceiver(options.data);
                                },
                                "onFocusOut": (e) => {
                                    if (self.lowerRecordReturned) {
                                        self.evaluateReceiver(options.data);
                                    }
                                    this.checkAndClearQaConfirmedFields(options.data);
                                },
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                }
                            });
                        if (self.gridCanEdit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openReceiverFindModlaFromGrid(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                } else if (col.dataField == 'storedUid') {
                    col.cellTemplate = (container, options) => {
                        // container.append('<span style="color: white">');
                        container.append(options.data.storedUid ? options.data.storedUid : '');
                        // container.append('</span>');
                        if (options.data.traceByUid != 'F') {
                            container.addClass('tip-required-traceability-blue-background');
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.storedUid,
                                "onValueChanged": (e) => {
                                    this.checkAndClearQaConfirmedFields(options.data);
                                    options.setValue(e.value);
                                },

                            });
                    };
                }
            });
        };
        gridConfig.onRowUpdating = ( e ) => {
            $log.info( 'onRowUpdating', e );
            if ( this.newData && this.newData.rowId && this.newData.data && angular.equals( this.newData.rowId, e.oldData.id ) && angular.equals( this.newData.data, e.newData ) && !this.isApplyClicked) {
                e.cancel = true;
            } else {
                //this.removeRowConfirm(e.key);

                for (let column of gridConfig.columns) {
                    if (column.allowEditing) {
                        if (column.dataField === 'stepOrder') {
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
                        } else if ((!column.dataType || column.dataType === 'string') && column.dataField !== 'buildComment' && column.dataField !== 'whoConfirmed' && column.dataField !== 'whoQaConfirmed' && column.dataField !== 'llPartPlanner' && column.dataField !== 'rawUid' && column.dataField !== 'concatenatedUid') {
                            if (e.newData[column.dataField]) {
                                e.newData[column.dataField] = lodash.toUpper(e.newData[column.dataField]);
                            }
                        }
                    }
                }
                let tempData = angular.copy(e.oldData);
                let keys = Object.keys(e.newData);
                this.checkAndClearQaConfirmedFields(e.newData);
                for (let i = 0; i < keys.length; i++) {
                    tempData[keys[i]] = e.newData[keys[i]];
                }
                // if (!angular.equals(e.oldData, this.currentLowerRecord) || this.isApplyClicked) {
                // if (this.tcDetailService.needValidations(e, this.snSetupObj)) {
                this.newData.data = angular.copy(e.newData);
                this.newData.rowId = angular.copy(e.oldData.id);
                this.domain.isRowUpdated = true;
                this.performSnUpperLevelRevValidation();
                // thisScope.e = e;
                this.tcDetailService.rowUpdating(e, this);
                // } else {
                //     if ( !e.oldData.isInserted ) {
                //         e.newData.isModified = true;
                //     }
                // }
                // }
            }
            // if ( e.newData.llPartNumber ) {
            //     let params = {
            //         "partNumber":   e.newData.llPartNumber,
            //         "businessUnit": e.key.businessUnit
            //     };
            //     self.tcDetailService.getPartData( params ).then( data => {
            //         let message = data.message;
            //         if ( message ) {
            //             self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
            //             angular.element( '#warningMessageTcDetail' ).modal( 'show' );
            //         } else {
            //             let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
            //             let i = dataGrid.getRowIndexByKey( e.key );
            //             if(data.itemMaster) {
            //             dataGrid.cellValue( i, "partDesc", data.itemMaster.partDesc );
            //             dataGrid.cellValue( i, "partCriticality", data.itemMaster.partCriticalityCode );
            //         }
            //             this.removeRowConfirm(e.key);
            //         }
            //     } );
            // } else {
            //     this.removeRowConfirm(e.key);
            // }
        };

        gridConfig.onRowClick = ( e ) =>{
            $log.info( 'onRowClick', e );
        };

        gridConfig.onRowUpdated = ( e ) => {
            let rowdata: any = {};
            getGridInstance( this.tcLowerLevelGridContainer ).byKey( e.key ).then( result => {
                rowdata = result;
                this.checkAndClearQaConfirmedFields(result);
                if (!this.skipDupRowValidation) {
                    if ((rowdata.llSerialNumber) && (rowdata.llSerialNumber.trim())) { //JPC 8/2/16 ID#32909
                        this.tcDetailService.checkDoubles(rowdata).then(rtn => {
                            this.tcDetailService.checkDupCount(rtn, rowdata, this);
                        });
                    }
                }
                if (this.llSerialNumberChanged) {
                    this.tcDetailService.checkSnChars(rowdata, this.oldLlSerialNumber, this).then(() => {
                        e.component.refresh();
                        e.component.repaint();
                    });
                    this.llSerialNumberChanged = false;
                }
                if (this.llPartNumberChanged) {
                    this.tcDetailService.updateTraceByFields(rowdata).then(() => {
                        e.component.refresh();
                        e.component.repaint();
                    });
                    this.llPartNumberChanged = false;
                }
                this.haveChangesBeenMade = this.haveChangesBeenMade || rowdata.isModified;
            } );
        };
        // gridConfig.onInitNewRow = ( e ) => {
        //     this.setNewRowValues(e);
        // };
        gridConfig.onRowRemoved = ( e ) => {
            this.haveChangesBeenMade = true;
            getGridInstance(this.tcLowerLevelGridContainer).refresh();
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName, this.gridConfigList, this.vari[0] );
        };
        return gridConfig;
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
        this.domain.isRowUpdated = true;
        row.isModified = true;
        this.lockIfUnlocked();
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
                if (!this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration.sfetcdetail")) {
                    this.findFormLoaded.riTraceSelect = true;
                }
                setTimeout(() => {
                    openRiTraceSelect(this, this.evaluatedLowerRecord.llPartNumber, this.evaluatedLowerRecord.receiverNumber, 'beginningSn', this.evaluatedLowerRecord.llSerialNumber);
                }, 0);
            } else if (this.evaluatedLowerRecord.traceByInventoryItemNumber == 'T' && this.evaluatedLowerRecord.inventoryItemNumber) {
                if (!this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration.sfetcdetail")) {
                    this.findFormLoaded.riTraceSelect = true;
                }
                setTimeout(() => {
                    openRiTraceSelect(this, this.evaluatedLowerRecord.llPartNumber, this.evaluatedLowerRecord.receiverNumber, 'inventoryItemNumber', this.evaluatedLowerRecord.inventoryItemNumber);
                }, 0);
            } else if (this.evaluatedLowerRecord.traceByLotCode == 'T' && this.evaluatedLowerRecord.lotCode) {
                if (!this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration.sfetcdetail")) {
                    this.findFormLoaded.riTraceSelect = true;
                }
                setTimeout(() => {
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
                if (!this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration.sfetcdetail")) {
                    this.findFormLoaded.riTraceSelect = true;
                }
                setTimeout(() => {
                    openRiTraceSelect(this, this.evaluatedLowerRecord.llPartNumber, this.evaluatedLowerRecord.receiverNumber);
                }, 0);
            }
        }
    }

    riTraceSelectGridClickOK (row) {
        setTimeout(() => {
            if (row) {
                this.setTraceableFields(row);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('RECEIVER_IS_NOT_TRACEABLE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        this.editReceiverNumber();
                    }
                    this.domain.isRowUpdated = true;
                    this.evaluatedLowerRecord.isModified = true;
                    this.lockIfUnlocked();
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
        this.domain.isRowUpdated = true;
        this.evaluatedLowerRecord.isModified = true;
        this.lockIfUnlocked();
    }

    editReceiverNumber (lowerRecordReturned = true) {
        this.lowerRecordReturned = lowerRecordReturned;
        setTimeout(() => {
            let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
            let rowIndex = dataGrid.getRowIndexByKey(this.evaluatedLowerRecord.id);
            let cellElement = dataGrid.getCellElement(rowIndex, "receiverNumber");
            dataGrid.focus(cellElement);
            dataGrid.editCell(rowIndex, "receiverNumber");
        }, 250);
    }

    riTraceSelectGridClickCancel () {
        this.editReceiverNumber(false);
        this.domain.isRowUpdated = true;
        this.evaluatedLowerRecord.isModified = true;
        this.lockIfUnlocked();
    }

    gridValueChanged(field, value) {
        if (this.currentLowerRecord) {
            this.currentLowerRecord[field] = value;
        }
    }

    removeRowConfirm ( key ) {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let i = dataGrid.getRowIndexByKey( key );
        dataGrid.cellValue( i, "qaConfirmed", 'F' );
        dataGrid.cellValue( i, "whoQaConfirmed", null );
        dataGrid.cellValue( i, "dateQaConfirmed", null );
        this.updateModifiedRow( this.tcDetailService.convertRow( dataGrid.getVisibleRows()[i], false, true, false ) );
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;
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
        let deferred = $.Deferred();
        if ( !this.massDataEntry ) {
            this.isApplyClicked = false;
            if ( this.stateParams && this.stateParams.serialNum && this.stateParams.partNumber ) {
                let params = {
                    "serialNumber": this.stateParams.serialNum,
                    "partNumber":   this.stateParams.partNumber,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                return this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                    }
                } );
            } else if ( this.stateParams.ulsn ) {
                let params = {
                    "ulsn":         this.stateParams.ulsn,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                return this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            } else if ( this.stateParams && (this.stateParams.receiverNumber || this.stateParams.ipsn)) {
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
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            } else if ( this.stateParams && this.stateParams.workOrder && this.stateParams.partNumber ) {
                let params = {
                    "workOrder":    this.stateParams.workOrder,
                    "partNumber":   this.stateParams.partNumber,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                return this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            } else if ( this.domain.tcSelectedRow ) {
                let params = {
                    "ulsn":         this.domain.tcSelectedRow.ulsn,
                    "rStatus":      this.domain.tcSelectedRow.rstatus,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                return this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            }
            this.isApplyClicked = false;
            // let deferred = this.$q.defer();
            deferred.resolve( [] );
            return deferred.promise();
        } else {
            return this.getTcLowerLevelListForMassDataEntry();
        }
    }

    getTcLowerLevelListForMassDataEntry () {
        let deferred = ($).Deferred();
        let params = {
            "businessUnit":            this.userData.businessUnit,
            // "ulLotCode":        this.snUpperLevelFilter.ulLotCode ? this.snUpperLevelFilter.ulLotCode : null,
            // "ulSerialNumber":   this.snUpperLevelFilter.ulSerialNumber ? this.snUpperLevelFilter.ulSerialNumber : null,
            // "ulHeatCode":       this.snUpperLevelFilter.ulHeatCode ? this.snUpperLevelFilter.ulHeatCode : null,
            // "ulDateCode":       this.snUpperLevelFilter.ulDateCode ? this.snUpperLevelFilter.ulDateCode : null,
            "workOrder":               this.snUpperLevel.workOrder ? this.snUpperLevel.workOrder : null,
            "lowerLevelElementIdList": this.domain.lowerLevelCustomElementIds,
            // "ulReceiverNumber": this.snUpperLevelFilter.ulReceiverNumber ? this.snUpperLevelFilter.ulReceiverNumber : null,
            // "ulTraceCode":      this.snUpperLevelFilter.ulTraceCode ? this.snUpperLevelFilter.ulTraceCode : null,
            // "ulPartNumber":     this.snUpperLevelFilter.ulPartNumber ? this.snUpperLevelFilter.ulPartNumber : null
        };
        this.tcDetailService.filterTraceableConfiguration( params ).subscribe( data => {
            $log.info( "getTcLowerLevelList: ", data );
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                //angular.element( '#warningMessageTcMassDataEntry' ).modal( 'show' );
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tcModifiedLowerLevelList = [];
                this.tcDetailService.updateTcDetailData ( data.itemList, this );
                this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig( this.vari[0] );
                this.addCustomElementDataToLowerLevelRecords();
                this.addCustomElementColumnsToLowerLevelGrid();

                // wait to apply filter so all is prepped before we do
                setTimeout( this.filterChange, 1000, true, this );
                return deferred.resolve( [] );
            }
        } );
        return deferred.promise();
    }

    getDrillDownData () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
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
                    self.warningMessage = self.vari[0].LL_CONFIGURATION_NOT_FOUND;
                   //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                   this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.partNumberList.push( row.llPartNumber );
                    self.domain.partList.push({
                        "partNo":   self.snUpperLevel.ulPartNumber,
                        "ulsn":     self.snUpperLevel.ulsn,
                        "ulRev":    self.snUpperLevel.ulRev,
                        "partDesc": self.snUpperLevel.partDescription
                    });
                }
            } );
        }
    }

    getDrillUpData () {
        let drillUpLevel = 2; // to move up one level
        if (this.domain.partList && this.domain.partList.length >= drillUpLevel) {
            let upperLevelData = this.domain.partList[this.domain.partList.length - drillUpLevel];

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
                        self.warningMessage = self.vari[0].UL_CONFIGURATION_NOT_FOUND;
                        //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        self.domain.partList.splice( self.domain.partList.length - 1, 1 );
                    }
                } );
        }
    }

    onGetPart ( item ) {
        if ( item ) {
            let index = this.domain.partList.findIndex( d=> d == item );
            if ( this.domain.partList.length - 1 != index ) {
                let params = {
                    "ulsn":         item.ulsn,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        self.domain.partList.splice( index + 1, self.domain.partList.length - index - 1 );
                    }
                } );
            }
        }
    }

    tcShowData ( data ) {
        let self = this;
        $log.info( "getTcLowerLevelList: ", data );
        if ( data.message ) {
            return data.message;
        } else {
            self.currentLowerRecord = null;
            let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
            if (dataGrid) {
                // dataGrid.clearSelection();
            }
            self.tcLowerLevelList = data.lowerConfigurationList;
            self.tcLowerLevelList.forEach( function ( element ) {
                element.id = this.nextId++;
            }, this );
            self.tcOldLowerLevelList = self.tcLowerLevelList.slice( 0 );
            self.tcModifiedLowerLevelList = [];
            for ( let row of self.tcLowerLevelList ) {
                self.tcModifiedLowerLevelList.push( self.tcDetailService.convertRow( row, false, false, false ) );
            }
            if ( self.tcLowerLevelList.length > 0 ) {
                self.enableConfirmRow = self.savedEnableConfirmRow;
            } else {
                self.enableConfirmRow = false;
                self.showConfirmRow = self.allowShowConfirmRow;
                self.showUnconfirmRow = false;
            }
            //TODO
            // self.mapSource = new DevExpress.data.DataSource( {
            //     "store":    self.tcLowerLevelList,
            //     "paginate": false,
            //     "key":      "id"
            // } );
            self.snUpperLevel = data.snUpperLevel;
            self.assignUILayoutDataSources(self.upperLevelView);

            if (!lodash.size(self.domain.partList)) {
                self.domain.partList.push({
                    "partNo":   self.snUpperLevel.ulPartNumber,
                    "ulsn":     self.snUpperLevel.ulsn,
                    "ulRev":    self.snUpperLevel.ulRev,
                    "partDesc": self.snUpperLevel.partDescription
                });
            }
            self.configurationComplete = self.snUpperLevel.isConfigComplete == 'T';
            self.userCanEditLower = !self.isScreenViewOnly && !self.configurationComplete && this.snUpperLevel.rstatus != 'D';
            self.uidUpperEnabled = self.snUpperLevel.ulSerialNumber ? true : false;
            self.gridCanEdit = self.userCanEditLower;

            self.domain.snUpperLevel = self.snUpperLevel;

            let index = this.domain.partList.findIndex(row => row.partNo == self.snUpperLevel.ulPartNumber
                                                            && row.ulsn == self.snUpperLevel.ulsn);
            if (index != -1) {
                this.domain.partList[index].ulRev = self.snUpperLevel.ulRev;
            }

            if (!self.tcLowerLevelGridConfig) {
                self.tcLowerLevelGridConfig = self.getLowerLevelGridConfig( self.vari[0] );
            } else {
                let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
                dataGrid.refresh();
                dataGrid.repaint();
            }
            //setTimeout(() => {
            //     let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
            //     let lowerLevelData = dataGrid.getSelectedRowsData()[0];
            //     this.loadLowerLevelCommentAttachments(lowerLevelData);
            // }, 0);
            self.domain.tcSelectedRow = self.domain.snUpperLevel;
            // wait to apply filter so all is prepped before we do
           setTimeout(() => {
                let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
                
                this.filterChange();
                dataGrid.selectRowsByIndexes([ 0 ]);
            }, 1000, true, self );
            if (self.snUpperLevel && self.snUpperLevel.ulsn > 0) {
                if (!self.isScreenViewOnly || self.userCanEditLower) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    self.checkRecordLockStatus(self.snUpperLevel.ulsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                self.warningMessage = self.getVariMessage(data.message);
                                //angular.element('#warningMessageTcDetail').modal('show');
                                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                //Only two fields are editable in screen
                                self.setScreenViewOnly();
                                if (data.lockedBy != self.userData.loginId) {
                                    self.warningMessage = self.generateRecordLockInfoMessage(data);
                                    //angular.element('#warningMessageTcDetail').modal('show');
                                    this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                self.subscribeRecordLockUpdate(self.snUpperLevel);
                            }
                        }
                    });
                }
            }
            return "";
        }
    }

    allowChangeNontraceFields () {
        return ( ( this.domain.snPwadmin && this.domain.snPwadmin.allowChangeNontraceFields == 'T' ) && this.userCanEditLower );
    }

    getSelectedRow () {
        let rows = gridGetSelectedRowsDataAll( this.tcLowerLevelGridContainer );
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
        if ( this.massDataEntry ) {
            // this.toggleMassUpdateGridConfig( false );
            // this.tcLowerAuditGridConfig = this.getLowerAuditGridConfig( this.vari[0], false );
            this.massDataEntry = false;
            this.deletedLowerLevelList = [];
            $( "#massDataEntry" ).removeClass( "btn-info" );
            this.getTcLowerLevelList();
        }
    }

    loadUpperLevelCommentAttachments ( upperLevelData ) {
        this.upperLevelAttachSettings.isViewOnly = this.isUpperAttachReadOnly() || this.isFromUIConfig || upperLevelData.rstatus == "D";
        // $('#upperLevelCommentsContainer').dxHtmlEditor('instance').option('readOnly', this.isUpperCommentReadOnly());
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
                    } );
            } else {
                this.domain.upperLevelComments = '';
            }
        }
    }

    loadLowerLevelCommentAttachments ( lowerLevelData ) {
        this.lowerLevelAttachSettings.isViewOnly = this.isLowerAttachReadOnly() || this.isFromUIConfig;
        // $('#lowerLevelCommentsContainer').dxHtmlEditor('instance').option('readOnly', this.isLowerCommentReadOnly());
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
                        return saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            return this.saveGridChanges().then(() => {
                                // return this.clickApplyChanges().then(() => {
                                snUpperLevel.isUpperLevelCommentsChange = this.isUpperLevelCommentsChange;
                                snUpperLevel.businessUnit = this.userData.businessUnit;
                                //console.log( 'clickSave' );
                                return new Promise((resolve, reject) => {
                                    this.dataService.updateSnUpperLevel( snUpperLevel ).then( data =>{
                                        let message = data.data.message;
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
                                            this.isUpperLevelCommentsChange = true;
                                            this.continueWithoutSaving = true;
                                            // sfeTcDetailFrom.$pristine = true;
                                            this.snUpperLevel = data.data.snUpperLevel;
                                            this.updateGridIndex(this.snUpperLevel);
                                            this.domain.upperLevelComments = data.data.upperLevelComments;
                                            this.configurationComplete = data.data.snUpperLevel.isConfigComplete === 'T';
                                            this.domain.tcSelectedRow.deviceApproved = data.data.snUpperLevel.deviceApproved;
                                            this.uidUpperEnabled = data.data.snUpperLevel.ulSerialNumber ? true : false;
                                            //$("#saveSFETcDetailFrom").attr('disabled', 'disabled');
                                            this.isTcDetailFromChange = false;
                                            this.saveCustomElementsData().then(() => {
                                                this.updateRows().then(() => {
                                                    this.haveChangesBeenMade = false;
                                                    resolve([]);
                                                });
                                            });

                                            //angular.element('#tcModifyKeyDataModal').modal('hide');
                                        }
                                    });
                                });
                                // });
                            });
                        });
                    }
                });
            }
        });
    }

    updateGridIndex(upperLevelRc) {
        let index = -1;
        index = this.domain.tcList.findIndex(item => item.ulsn == upperLevelRc.ulsn  && item.businessUnit == upperLevelRc.businessUnit);
        if (index != -1) {
            this.domain.tcList[index] = upperLevelRc;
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
    changeState () {
        this.reallyContinueWithoutSaving = true;
        this.continueWithoutSaving = true;
        //angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        if ( this.goingToStateWithoutSaving ) {
            this.tipSharedService.uiRouter.stateService.go( this.goingToStateWithoutSaving, {} );
        }
    }

    cleanup ( eventType, transitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if ((getGridInstance(this.tcLowerLevelGridContainer) && getGridInstance(this.tcLowerLevelGridContainer).hasEditData() && !this.continueWithoutSaving)
                        || (this.isFromUIConfig && this.snParamsDomain.dataChanged)) {
                    this.goingToStateWithoutSaving = transitionInfo.getGoingToState();
                    event.preventDefault();
                    doLogout = false;
                    if (this.isFromUIConfig) {
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        //angular.element( '#warnOnUnSavedData' ).modal( 'show' );
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO);
                    }
                }
                if (this.snUpperLevel && this.snUpperLevel.ulsn) {
                    this.unlockRecord(this.snUpperLevel.ulsn);
                    this.domain.lockedByOther = false;
                    this.notificationService.unsubscribe("SN" + this.snUpperLevel.ulsn + this.userData.businessUnit, this);
                }
                super.cleanup();
                doLogout = false;
                break;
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
                this.notificationService.unsubscribe("SN" + this.snUpperLevel.ulsn + this.userData.businessUnit, this);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    upperLevelAudit () {
        this.tcUpperLevelAuditGridConfig = this.getUpperAuditGridConfig( this.vari[0] );
        let params: any = {};
        params.businessUnit = this.userData.businessUnit;
        params.ulSerialNumber = this.snUpperLevel.ulSerialNumber;
        params.ulPartNumber = this.snUpperLevel.ulPartNumber;
        params.ulsn = this.snUpperLevel.ulsn;
        var self = this;
        this.tcDetailService.getTcUpperLevelAudit( params ).subscribe ( data => {
            $log.info( "getTcUpperLevelAudit: ", data );
            let message = data.message;
            if ( message ) {
                self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.tcUpperLevelAuditList = data.tcList ? data.tcList : [];

                angular.element( '#upperLevelAuditModal' ).modal( 'show' );
            }
            this.tcLowerAuditGridConfig = this.getLowerLevelAuditGridConfig( this.vari[0] );
            this.onCurrentSelectedUpperLevelAuditRow( self.tcUpperLevelAuditList[0] );
        } );
    }

    getUpperAuditGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig();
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
                e.component.selectRowsByIndexes( 0 );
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
            params.businessUnit = this.snUpperLevel.businessUnit;
            params.ulsn = this.snUpperLevel.ulsn;
            params.ulRev = row.ulRev;
            params.partNumber = row.ulPartNumber;
            var self = this;

            this.tcDetailService.getTcLowerLevelAudit( params ).subscribe ( data => {
                $log.info( "getTcLowerAudit: ", data );
                let message = data.message;
                if ( message ) {
                    console.log( 'message', message );
                } else {
                    self.tcLowerAuditList = data.lowerLevelHistList ? data.lowerLevelHistList : [];
                    this.loadLowerLevelAuditCommentAttachments( self.tcLowerAuditList[0] );
                }
            } );
        }
    }
    getLowerLevelAuditGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig();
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
                e.component.selectRowsByIndexes( 0 );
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
            "ulsn":         this.domain.tcSelectedRow.ulsn,
        };

        this.tcDetailService.getTcManageIndentureList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;
                    //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.manageIndenturedList = data;
                    if ( this.domain.isShopFloorTc ) {
                        this.tipSharedService.uiRouter.stateService.go( "app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureconfig" );
                    } else {
                        this.tipSharedService.uiRouter.stateService.go( "app.traceableconfiguration.tcmanageindenture.tcmanageindentureconfig" );
                    }
                }
            } );
    }

    selectMassDataEntry () {
        // this.tcLowerLevelList = [];
        this.toggleMassUpdateGridConfig( true );
        $( "#shopView" ).removeClass( "btn-info" );
        $( "#fullView" ).removeClass( "btn-info" );
        $( "#massDataEntry" ).addClass( "btn-info" );
    }

    toggleMassUpdateGridConfig ( activateMassUpdate ) {
        let gridInstance = getGridInstance( this.tcLowerLevelGridContainer );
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
        gridInstance.columnOption( "lotCode", "caption", !activateMassUpdate ? this.vari[0].LOT_CODE : this.vari[0].LOWER_LEVEL_LOT_CODE );
        gridInstance.columnOption( "dateCode", "caption", !activateMassUpdate ? this.vari[0].DATE_CODE : this.vari[0].LOWER_LEVEL_DATE_CODE );
        gridInstance.columnOption( "receiverNumber", "caption", !activateMassUpdate ? this.vari[0].RECEIVER_NUMBER : this.vari[0].LOWER_LEVEL_RECEIVER_NUMBER );
        gridInstance.columnOption( "heatCode", "caption", !activateMassUpdate ? this.vari[0].HEAT_CODE : this.vari[0].LOWER_LEVEL_HEAT_CODE );
        gridInstance.columnOption( "traceCode", "caption", !activateMassUpdate ? this.vari[0].TRACE_CODE : this.vari[0].LOWER_LEVEL_TRACE_CODE );
        gridInstance.endUpdate();
        this.massDataEntry = true;
        this.deletedLowerLevelList = [];
        if ( activateMassUpdate ) {
            this.tcLowerLevelList = [];
        }
        this.getTcLowerLevelList();
    }

    getSnSetUp () {
        return this.tcDetailService.getSnSetup().subscribe( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                //angular.element( "#warningMessageTcDetail" ).modal( 'show' );
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.snSetupObj = data.snSetup;
                this.domain.snSetup = data.snSetup;
                this.domain.showTraceCodes = this.snSetupObj.activateTraceItemConfig == "T";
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
            if (!this.deviceApprovalListGridConfig) {
                this.deviceApprovalListGridConfig = this.getDeviceApprovalListGridConfig();
            }
            this.deviceApprovalListGridData = this.domain.attemptedUpperLevels;
            angular.element('#devicesNotApproved').modal('show');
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
                                                    this.snUpperLevel = angular.merge(this.snUpperLevel, response.snUpperLevel);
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
                            const warningMessage = this.vari[0].SKILL_LEVEL_REQUIRED_TO_PERFORM_DEVICE_APPROVAL.replace( "%1%", this.snSetupObj.deviceApprSkillLevel );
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
        return this.dataService.getapproveDeviceApproval(param)
            .then(result => result.data)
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
        $log.info('onclickExceptions Onclick');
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
        return this.dataService.getCheckDeviceApproval(param)
            .then(result => result.data)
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

    showWarningMessage(messageKey) {
        return this.messageDialogBoxService.show(this.getVariMessage(messageKey), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getDeviceApprovalListGridColumns (lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'completeSuccess',
                "dataType":  'boolean',
                "caption":   lang.COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'deviceApproved',
                "dataType":  'boolean',
                "caption":   lang.DEVICE_APPROVED
            }
        ];
        return columns;
    }

    getDeviceApprovalListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDeviceApprovalListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady');
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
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
            if (!this.massDataEntry) {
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
                this.getRealSelectedUpperLevels().then(upperLevels => {
                    this.domain.deviceApprovalForCompletion = false;
                    upperLevels = upperLevels.map(upperLevel => upperLevel.snUpperLevel);
                    this.promptForPasswordValidation(upperLevels);
                });
            }
            this.domain.listRefreshForDetail = true;
        } else {
            this.warningMessage = this.vari[0].SKILL_LEVEL_REQUIRED_TO_PERFORM_DEVICE_APPROVAL.replace( "%1%", this.snSetupObj.deviceApprSkillLevel );
            //angular.element( "#warningMessageTcDetail" ).modal( 'show' );
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    //get SN PwAdmin Data
    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getSnPwAdmin( params )
            .then( data => {
                $log.info( 'getSnPwAdmin: ', data.data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                   // angular.element( "#warningMessageTcDetail" ).modal( "show" );
                   this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.snPwadmin = data.data.snPwadmin;
                    this.domain.snPwadmin = this.snPwadmin;
                }
            } );
    }

    promptForPasswordValidation (upperLevels?:any) {
        if (!upperLevels || upperLevels.length > 0) {
            this.domain.upperLevelsToApprove = upperLevels;
            if ( this.snPwadmin.forcePwOnDeviceAppr == "T" ) {
                angular.element( "#forcePasswordModal" ).modal( "show" );
            } else {
                if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration")) {
                    this.tipSharedService.uiRouter.stateService.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval' );
                } else {
                    this.tipSharedService.uiRouter.stateService.go('app.traceableconfiguration.deviceapproval');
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
            this.dataService.supervisorAuthenticate( params ).then( data => {
                if ( data.data.message ) {
                    if ( data.data.message == "INVALID_LOGIN_PASS" ) {
                        this.warningMessage = this.vari[0].INVALID_LOGINID_PASSWORD_COMBINATION_FOR_DEVICE_APPR;
                    } else if ( data.data.message == "CONTACT_SYSTEM_ADMIN" ) {
                        this.warningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN;
                    } else if ( data.data.message ) {
                        this.warningMessage = data.data.message;
                    }
                    //angular.element( "#warningMessageTcDetail" ).modal( "show" );
                    this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //angular.element( "#forcePasswordModal" ).modal( "hide" );
                    if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetraceableconfiguration")) {
                        this.tipSharedService.uiRouter.stateService.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval' );
                    } else {
                        this.tipSharedService.uiRouter.stateService.go('app.traceableconfiguration.deviceapproval');
                    }
                }
            } );
        } else {
            this.warningMessage = this.vari[0].INVALID_LOGIN_PASS;
            //angular.element( "#warningMessageTcDetail" ).modal( "show" );
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    // clickAddLower () {
    //     $log.info( "clickAddLower" );
    // }

    // clickDeleteLower () {
    //     $log.info( "clickDeleteLower" );
    // }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        dataGrid.selectRows( [ this.currentLowerRecord.id ], false );
    }

    lowerLevelAudit () {
        // get selected rows
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        // error if none selected
        if ( !rows || rows.length == 0 ) {
            this.warningMessage = this.vari[0].AT_LEAST_ONE_ROW;
            //ular.element( '#warningMessageTcDetail' ).modal( 'show' );
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        //
        this.tcLowerAuditGridConfig = this.getLowerAuditGridConfig( this.vari[0] );
        // get data from server
        let row = rows[0];
        let params: any = {};
        params.businessUnit = row.businessUnit;
        params.ulsn = row.llUlsn;
        params.partNumber = row.llPartNumber;
        var self = this;
        this.tcDetailService.getTcLowerAudit( params ).subscribe ( data => {
            $log.info( "getTcLowerAudit: ", data );
            let message = data.message;
            if ( message ) {
                self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.tcLowerAuditList = data.lowerConfigurationList;
                angular.element( '#lowerAuditModal' ).modal( 'show' );
            }
        } );
    }

    cancel () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.getTcLowerLevelList();
            this.lowerEditingStart = false;
            this.enableApplyChanges = false;
            this.haveChangesBeenMade = false;
            this.confirmRowButtonClicked = false;
            // this.hasAddData = false;
            this.isTcDetailFromChange = false;
            if (this.snUpperLevel && this.snUpperLevel.ulsn > 0 && this.domain.lockedSn == this.snUpperLevel.ulsn) {
                this.unlockRecord(this.snUpperLevel.ulsn);
            }
            this.loadCustomElementsData();
        });
    }

    hasEditData () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        if (dataGrid) {
            return (dataGrid.hasEditData() || this.lowerLevelPartNumberEditingStart === true || this.defaultAllSelectedEdit === true || this.lowerLevelReceiverNumEditingStart
            || this.lowerLevelWorkOrderEditingStart || this.rowConfirmationChanged || this.domain.isRowUpdated === true || this.domain.isNewRow);
        } else {
            return false;
        }
    }

    cancelGridChanges () {
        cancelAttachmentBars([ this.lowerLevelAttachSettings ]).then(() => {
            let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
            if (this.lowerLevelPartNumberEditingStart === true || this.defaultAllSelectedEdit === true || this.lowerLevelReceiverNumEditingStart
                || this.lowerLevelWorkOrderEditingStart || this.rowConfirmationChanged || this.domain.isRowUpdated === true || this.domain.isNewRow) {
                if (this.domain.isNewRow) {
                    this.tcLowerLevelList.splice(this.currentRecordIndex, 1);
                    if (this.tcLowerLevelList.length > 0) {
                        let selectedRow: any = {};
                        if (this.currentRecordIndex == 0) {
                            selectedRow = this.tcLowerLevelList[this.currentRecordIndex];
                        } else {
                            selectedRow = this.tcLowerLevelList[this.currentRecordIndex - 1];
                        }
                        dataGrid.selectRows( [ selectedRow.id ], false );
                    }
                } else {
                    this.currentLowerRecord = angular.copy(this.currentLowerRecordOrig);
                    this.tcLowerLevelList[this.currentRecordIndex] = angular.copy(this.currentLowerRecordOrig);
                }

                // if (dataGrid.hasEditData()) {
                //     dataGrid.cancelEditData();
                //     this.currentLowerRecord.totalQuantity = this.oldDataForCancel.totalQuantity;
                //     dataGrid.refresh();
                // }

                if (this.lowerLevelPartNumberEditingStart == true || this.lowerLevelWorkOrderEditingStart || this.lowerLevelReceiverNumEditingStart) {
                    this.lowerLevelPartNumberEditingStart = false;
                    this.lowerLevelReceiverNumEditingStart = false;
                    this.lowerLevelWorkOrderEditingStart = false;
                    this.rowConfirmationChanged = false;
                    this.currentLowerRecord = angular.copy(this.originalCurrentLowerRecord);
                    let index = dataGrid.getSelectedRowKeys()[0];
                    if (index != -1) {
                        this.tcLowerLevelList[index] = this.currentLowerRecord;
                    }
                    this.originalCurrentLowerRecord = {};
                }
                this.defaultAllSelectedEdit = false;
                this.domain.isRowUpdated = false;
                this.domain.isNewRow = false;
                this.latestSnUpperLevel = null;
                this.haveChangesBeenMade = true;
                this.confirmRowButtonClicked = false;
                this.isFailedLowerLevelValidation = false;
            }
        });
    }

    confirmRow () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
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
            this.rowConfirmationChanged = true;
            this.showUnconfirmRow = this.allowShowConfirmRow;
            this.showConfirmRow = false;
            this.performSnUpperLevelRevValidation();
        }, () => {
        } );
        this.confirmRowButtonClicked = true;
    }

    unconfirmRow () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        for ( let row of rows ) {
            if ( row.qaConfirmed === 'T' ) {
                this.clearQaConfirmedFields(row);
                this.updateModifiedRow( this.tcDetailService.convertRow( row, false, true, false ) );
            }
        }
        this.rowConfirmationChanged = true;
        this.performSnUpperLevelRevValidation();
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;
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
            if (!this.massDataEntry) {
                this.tcOldLowerLevelList = this.tcLowerLevelList.slice(0);
                this.tcModifiedLowerLevelList = [];
                for (let row of this.tcLowerLevelList) {
                    let lowerLevelRow = this.tcDetailService.convertRow(row, row.isDeleted, row.isModified, row.isInserted);
                    lowerLevelRow.customElementDataMap = this.getUpdatedLowerLevelCustomElementData(row);
                    this.tcModifiedLowerLevelList.push(lowerLevelRow);
                }
                let lowerLevelList = angular.copy(this.tcModifiedLowerLevelList);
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
                    "ulsn":                   this.snUpperLevel.ulsn,
                    "ulRev":                  this.snUpperLevel.ulRev,
                    "lowerConfigurationList": lowerLevelList
                };
                this.tcDetailService.updateTcLowerLevel(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.success === 'T') {
                            this.snUpperLevel = data.snUpperLevel;
                            this.haveChangesBeenMade = false;
                            // this.hasAddData = false;
                            this.loadCustomElementsData().then(() => {
                                if (this.snUpperLevel && this.snUpperLevel.ulsn > 0 && this.domain.lockedSn == this.snUpperLevel.ulsn) {
                                    this.unlockRecord(this.snUpperLevel.ulsn);
                                }
                                resolve([]);
                            });
                        }
                    }
                });
            } else {
                this.tcModifiedLowerLevelList = [];
                for (let row of this.tcLowerLevelList) {
                    row.isModified = row.isModified || row.traceByModified;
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
                    // row.ulRev = this.snUpperLevel.ulRev;
                    let upperLevel = this.tcDetailService.findUpperLevel(upperLevels, this.userData.businessUnit, row.llUlsn, row.ulRev);
                    upperLevel.lowerConfigurationList.push(row);
                }
                let filteredUpperLevels = [];
                // if( this.massDataEntryDelete ) {
                //     for ( let upperLevel of upperLevels ) {
                //         for ( let lowerLevel of upperLevel.lowerConfigurationList ) {
                //             filteredUpperLevels.push( upperLevel );
                //         }
                //     }
                // } else {
                for (let upperLevel of upperLevels) {
                    for (let lowerLevel of upperLevel.lowerConfigurationList) {
                        if (lowerLevel.isDeleted || lowerLevel.isModified || lowerLevel.isInserted) {
                            upperLevel.lowerConfiguationList = upperLevel.lowerConfigurationList.filter(item => !item.isDeleted);
                            filteredUpperLevels.push(upperLevel);
                            break;
                        }
                    }
                }
                // if (this.snUpperLevel && this.snUpperLevel.ulsn > 0 && this.domain.lockedSn == this.snUpperLevel.ulsn) {
                //     this.unlockRecord(this.snUpperLevel.ulsn);
                // }
                this.filterLockedUpperLevels = [];
                this.actuallyUpdateRows(filteredUpperLevels, resolve);
                // this.massDataEntryDelete =false;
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
                            this.snUpperLevel = data.snUpperLevel;
                            upperLevels.splice( 0, 1 );
                            this.actuallyUpdateRows( upperLevels );
                        }
                    } );
                }
            });
        } else {
            this.haveChangesBeenMade = false;
            // this.hasAddData = false;
            this.getTcLowerLevelList().then(() => {
            });
        }
        this.lowerEditingStart = false;
        this.enableApplyChanges = false;
        this.isApplyClicked = false;
        if ( this.filterLockedUpperLevels.length > 0 ) {
            this.warningMessage =  this.vari[0].ONE_OR_MORE_RECORDS_LOCKED + "\n LL_ULSN :" + this.filterLockedUpperLevels;
            //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        return this.dataService.recordLockStatus(params).then( result => result.data );
    }

    completeTc () {
        if ( this.domain.isShopFloorTc  ) {
            let priorOpCompleted = this.priorStepOrdersIncomplete( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData );
            if ( priorOpCompleted ) {
                this.warningMessage = this.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE ;
                this.getOpCodeFailiedDataGridConfig("incompOpGridContainer");
                $("#incompOpGridContainer").dxDataGrid({
                    "dataSource": {
                        "store": {
                            "data": this.failedOpCodeList
                        }
                    }
                });
                angular.element( '#testInspectWarningMessWithGrid' ).modal( 'show' );
                return;
            }
        }
        var self = this;
        if ( this.massDataEntry || this.configurationComplete != true ) {
            if (!this.massDataEntry) {
                this.validateCustomElementRequiredFields(false, false, false, true).then(result => {
                    if (result) {
                        this.completeValidations(self, self.snUpperLevel, false, true).then( e => {
                            console.log( self.snUpperLevel );
                            let params = {
                                "snUpperLevel": self.snUpperLevel,
                                "businessUnit": self.userData.businessUnit
                            };
                            self.tcDetailService.completeTraceableConfigureation( params ).subscribe( data => {
                                $log.info( "getTcLowerLevelList: ", data );
                                let message = data.message;
                                if ( message ) {
                                    self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                                    //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                                    this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.tcLowerLevelList = data.lowerConfigurationList;
                                    self.tcLowerLevelList.forEach( row => {
                                        row.id = self.nextId++;
                                    });
                                    //TODO
                                    // self.mapSource = new DevExpress.data.DataSource( {
                                    //     "store":    self.tcLowerLevelList,
                                    //     "paginate": false
                                    // } );
                                    self.snUpperLevel = angular.merge(self.snUpperLevel, data.snUpperLevel);
                                    self.domain.tcSelectedRow = angular.merge(self.domain.tcSelectedRow, data.snUpperLevel);
                                    if ( self.snUpperLevel.isConfigComplete == 'T' ) {
                                        self.userCanEditLower = false;
                                        self.configurationComplete = true;
                                        self.uidUpperEnabled = self.snUpperLevel.ulSerialNumber ? true : false;
                                        self.gridCanEdit = self.userCanEditLower;
                                        self.domain.snUpperLevel = self.snUpperLevel;
                                    }
                                    this.domain.listRefreshForDetail = true;
                                    self.tcLowerLevelGridConfig = self.getLowerLevelGridConfig( self.vari[0] );
                                    this.userCanEditLower = !self.isScreenViewOnly && !this.configurationComplete;
                                    // self.isScreenViewOnly = true;
                                    // wait to apply filter so all is prepped before we do
                                   setTimeout( self.filterChange, 1000, true, self );
                                    // this.deviceApproveClick();
                                    if (!this.isNullOrEmpty(this.snUpperLevel.inventoryItemNumber) &&
                                        !this.isNullOrEmpty(this.snUpperLevel.ulPartNumber)) {
                                        this.triggerShelfLifeUpdateFromTcDetail(this.snUpperLevel);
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
                    let promises = results.map(upperLevel => {
                        return this.completeValidations(self, upperLevel.snUpperLevel, false, false).then(success => {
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
                               setTimeout( self.filterChange, 1000, true, self );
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
            return this.dataService.getTraceableConfig(params).then(result => result.data).then(data => {
                return {
                    "snUpperLevel":     data.snUpperLevel,
                    "isConfigComplete": data.snUpperLevel.isConfigComplete == 'T'
                };
            });
        });
        return Promise.all(promises);
    }

    handleUlValLlConfigsCompFail ( records, resolve ) {
        if ( this.domain.snSetup.validateLowerLevelComplete == "M" ) {
            this.warningMessage = this.vari[0].ONE_OR_MORE_LL_TC_IS_NOT_COMPLETED;
            this.warningMessage = this.warningMessage.replace( "%1%", records );
            this.modalYesEvent = this.llCompleteContinue;
            this.modalNoEvent = this.llCompleteCancel;
            angular.element( '#continueMessageTcDetail' ).modal( 'show' );
            //defer continue message click
            this.UlCompleteDefer.llCompleteDefer = $.Deferred();
            this.UlCompleteDefer.llCompleteDefer.done( e => {
                resolve( true );
            } );
        } else {
            this.warningMessage = this.vari[0].TC_LL_TC_NOT_COMPLETED;
            this.warningMessage = this.warningMessage.replace( "%1%", records );
            //angular.element( '#warningMessageTcDetail' ).modal( 'show' );
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            // reject( self.warningMessage );
        }
    }

    getValidationList () {
        if (!this.massDataEntry) {
            return this.tcLowerLevelList;
        }
        let rows = getGridInstance(this.tcLowerLevelGridContainer).getSelectedRowsData();
        let allRows = [];
        let ulsnMap = new Map();
        for (let row of rows) {
            if (!ulsnMap.has(row.llUlsn)) {
                ulsnMap.set(row.llUlsn, true);
                allRows = allRows.concat(this.tcLowerLevelList.filter(item => item.llUlsn == row.llUlsn));
            }
        }
        return allRows;
    }

    getValidationListForUpperLevel (snUpperLevel) {
        let list = [];
        for (let item of this.tcLowerLevelList) {
            if (item.llUlsn == snUpperLevel.ulsn) {
                list.push(item);
            }
        }
        return list;
    }

    getSelectedUpperLevels ( self?:any ) {
        if (!self) {
            self = this;
        }
        let rows = getGridInstance(self.tcLowerLevelGridContainer).getSelectedRowsData();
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

    llCompleteContinue () {
        //angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
        this.UlCompleteDefer.llCompleteDefer.resolve( true );
    }
    llCompleteCancel () {
        //angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
    }
    llInvokeTraceContinue () {
       // angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
        this.UlCompleteDefer.llInvokeTraceDefer.resolve( true );
    }
    llInvokeTraceCancel () {
        //angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
    }
    llSoftwareReqContinue () {
        //angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
        this.UlCompleteDefer.llSoftwareReqDefer.resolve( true );
    }
    llSoftwareReqCancel () {
        //angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
    }

    modelContinue () {
        this.modalYesEvent();
        this.modalYesEvent = null;
    }

    modelCancel () {
        this.modalNoEvent();
        this.modalNoEvent = null;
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

    clickYes () {
        let selectedRowData = this.failedRow ? this.failedRow : this.getSelectedRow();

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
        if ( this.warningMessageYesNo.includes( this.vari[0].THE_FOLLOWING_COMBINATIONS_OF_SN_PN_ARE_NOT_ON_FILE ) ) {
            selectedRowData.validateSerialNumber = false;
        }
        this.failedRow = null;
        this.latestSnUpperLevel = null;
        this.validateRowChanges().then(() => {
            this.isFailedLowerLevelValidation = false;
            if (this.hasEditData()) {
                this.saveGridChanges();
            }
        });
    }

    clickNo() {
        this.isFailedLowerLevelValidation = true;
    }

    updateLowerLevelCommentsText () {
        $log.info( 'updateTaskPlanText ' );
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.isModified = true;
            row.isLowerLevelTextRevised = true;
            row.llcustText = this.domain.lowerLevelComments;
        }
        //$("#saveSFETcDetailFrom").removeAttr("disabled");
        this.dataModified();
    }

    saveLowerLevelAttachments ( attachmentGrp ) {
        $log.info( 'updateTaskPlanText ' );
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if ( row != null ) {
            row.isModified = true;
            row.attachmentGrp = attachmentGrp;
        }
        this.dataModified();
    }

    updateUpperLevelCommentsText () {
        $log.info( 'updateUpperLevelCommentsText' );
        this.snUpperLevel.upperLevelComments = this.domain.upperLevelComments;
        this.isUpperLevelCommentsChange = true;
        console.log( this.snUpperLevel );
        //$("#saveSFETcDetailFrom").removeAttr("disabled");
        this.dataModified();
    }
    saveUpperLevelAttachments ( attachmentGrp ) {
        this.snUpperLevel.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    clickApplyChanges () {
        return this.validateCustomElementRequiredFields(true, false, this.domain.snSetup.validateConfigAfterChange !== 'T').then(result => {
            if (result) {
                return this.clickApplyChangesAction();
            }
        });
    }

    clickApplyChangesAction() {
        return saveAttachmentBars([ this.lowerLevelAttachSettings ]).then(() => {
            // 40219 - remove sub step order validation and allow null.
            // if (this.validateStepOrderSub()) {
            return this.validateSnUpperLevelRevision().then(passed => {
                if (passed) {
                    this.latestSnUpperLevel = null;
                    for (let row of this.tcLowerLevelList) {
                        row.validateSerialNumber = row.traceBySerialNumber == 'T';
                        this.checkAndClearQaConfirmedFields(row);
                    }
                    this.confirmRowButtonClicked = false;
                    return this.validateRowChanges();
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("CONFIG_HAS_BEEN_UPDATED_WARN"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
            // }
        });
    }

    async saveGridChanges() {
        let isSaveable = await this.isSaveable();
        if (!isSaveable) {
            return;
        }
        this.isFailedLowerLevelValidation = false;
        return saveAttachmentBars([ this.lowerLevelAttachSettings ]).then(() => {
            return getGridInstance(this.tcLowerLevelGridContainer).saveEditData().then(() => {
                this.isApplyClicked = true;
                this.skipDupRowValidation = true;
                // 40219 - remove sub step order validation and allow null.
                // if (this.validateStepOrderSub()) {
                return this.tcDetailService.commitRowChangesForValidate(this.tcLowerLevelGridContainer, this.skipDupRowValidation).then(() => {
                    this.currentLowerRecordOrig = angular.copy(this.currentLowerRecord);
                    this.lowerEditingStart = false;
                    this.lowerLevelPartNumberEditingStart = false;
                    this.lowerLevelReceiverNumEditingStart = false;
                    this.lowerLevelWorkOrderEditingStart = false;
                    this.defaultAllSelectedEdit = false;
                    this.domain.isRowUpdated = false;
                    this.domain.isNewRow = false;
                    this.haveChangesBeenMade = true;
                    this.rowConfirmationChanged = false;
                    if (!this.massDataEntry) {
                        this.lockIfUnlocked();
                    }
                    this.originalCurrentLowerRecord = {};
                    // }
                });
            });
        });
    }

    isSaveable () {
        if (!this.isFailedLowerLevelValidation) {
            return true;
        }
        return this.tcDetailService.validateChanges(false, this);
    }

    validateStepOrderSub () {
        for (let lower of this.tcLowerLevelList || []) {
            if ((lower.stepOrder || lower.stepOrder === 0) && !(lower.stepOrderSub || lower.stepOrderSub === 0)) {
                this.warningMessageOk = () => {
                    this.warningMessageOk = null;
                    let grid = getGridInstance(this.tcLowerLevelGridContainer);
                    let data = this.tcLowerLevelList || [];
                    for (let i = 0; i < data.length; i++) {
                        let lower = data[i];
                        if ((lower.stepOrder || lower.stepOrder === 0) && !(lower.stepOrderSub || lower.stepOrderSub === 0)) {
                            let rowIndex = grid.getRowIndexByKey(lower.id);
                            if (rowIndex != -1) {
                                grid.editRow(rowIndex);
                                grid.focus(grid.getCellElement(rowIndex, 'stepOrderSub'));
                                break;
                            }
                        }
                    }
                };
                this.warningMessage = this.vari[0].SUB_STEP_ORDER_REQUIRED_IF_STEP_ORDER_POPULATED;
                //angular.element("#warningMessageTcDetail").modal("show");
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    validateRowChanges() {
        return this.tcDetailService.validateChanges( false, this ).then( result =>{ //mob 7/15/16 #32909
            if ( result ) {
                // if ( !this.massDataEntry ) {
                //     $log.info( "clickApplyChanges" );
                //     this.tcOldLowerLevelList = this.tcLowerLevelList.slice(0);
                //     this.tcModifiedLowerLevelList = [];
                //     for (let row of this.tcLowerLevelList) {
                //         this.tcModifiedLowerLevelList.push(this.tcDetailService.convertRow(row, row.isDeleted, row.isModified, row.isInserted));
                //     }
                // }
                return this.updateRows();
            }
        } );
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.loadChangedTcRecord();
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.loadChangedTcRecord();
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.loadChangedTcRecord();
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.loadChangedTcRecord();
        }
    }

    loadChangedTcRecord() {
        this.domain.tcSelectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.configurationComplete = this.domain.tcSelectedRow.isConfigComplete === 'T';
        this.uidUpperEnabled = this.domain.tcSelectedRow.ulSerialNumber ? true : false;
        this.userCanEditLower = !this.isScreenViewOnly && !this.configurationComplete && this.domain.tcSelectedRow.rstatus != 'D';
        this.gridCanEdit = this.userCanEditLower;
        this.loadUpperLevelCommentAttachments(this.domain.tcSelectedRow);
        this.getTcLowerLevelList().then(() => {
            setTimeout(() => {
                let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
                dataGrid.selectRowsByIndexes([ 0 ]);
                let lowerLevelData = dataGrid.getSelectedRowsData()[0];
                this.loadLowerLevelCommentAttachments(lowerLevelData);
            }, 100);
            this.initializeUILayout();
        });
    }

    priorStepOrdersIncomplete(row, gridData) {
        let response = null;
        this.failedOpCodeList = [];
        if (row && gridData && gridData.length > 1) {
            let selectedRowIndex = gridData.indexOf(row);
            for (let i = 0; i < selectedRowIndex; i++) {
                if (gridData[i].operationStatus != "C") {
                    response = gridData[i].operationCode;
                    this.failedOpCodeList.push(this.buildfailedOpCode(gridData[i]));
                }
            }
        }
        return response;
    }

    openModifyKeyDataModal () {
        if ( this.domain.isShopFloorTc  ) {
            let priorOpCompleted = this.priorStepOrdersIncomplete( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData );
            if ( this.domain.externalDomain.currentOperationInfo.operation && this.domain.externalDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && priorOpCompleted != null ) {
                this.warningMessage = this.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE;
                this.getOpCodeFailiedDataGridConfig("incompOpGridContainer");
                $("#incompOpGridContainer").dxDataGrid({
                    "dataSource": {
                        "store": {
                            "data": this.failedOpCodeList
                        }
                    }
                });
                angular.element( '#testInspectWarningMessWithGrid' ).modal( 'show' );
                return;
            }
        }
        this.modifyTcRecord = angular.copy(this.snUpperLevel);
        this.initTcCreateUpdateFlags(this.modifyTcRecord);
        this.itemMasterRec = {};
        this.getItemMasterRecordData(true);
        angular.element("#tcModifyKeyDataModal").modal("show");
        setTimeout(() => {
            $('#modifyUpperLevelCommentsContainer').dxHtmlEditor('instance').option('readOnly', this.isScreenViewOnly || this.domain.snPwadmin.allowModifyKeyDataConfig != "T");
        });
    }

    modifyKeyDataOk () {
        if (this.validateModifyKeyData()) {
            if (this.modifyTcRecord.upperLevelComments != this.snUpperLevel.upperLevelComments) {
                this.isUpperLevelCommentsChange = true;
            }
            if (this.modifyTcRecord.isConfigComplete != this.snUpperLevel.isConfigComplete) {
                this.domain.listRefreshForDetail = true;
            }
            if (this.modifyTcRecord.deviceApproved != this.snUpperLevel.deviceApproved) {
                this.domain.listRefreshForDetail = true;
            }
            let updateOperation = this.modifyTcRecord.ulOperation != this.snUpperLevel.ulOperation;
            if (this.modifyTcRecord.workOrder) {
                this.dataService.addMRUEntry('workOrderMRU', this.modifyTcRecord.workOrder);
            }
            if (this.modifyTcRecord.ulPartNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.modifyTcRecord.ulPartNumber);
            }
            if (this.modifyTcRecord.ulReceiverNumber) {
                this.dataService.addMRUEntry('receiverNumberMRU', this.modifyTcRecord.ulReceiverNumber);
            }
            this.clickSave(this.modifyTcRecord).then(() => {
                if (updateOperation) {
                    let params = {
                        "ulsn":         this.snUpperLevel.ulsn,
                        "ulRev":        this.snUpperLevel.ulRev,
                        "ulOperation":  this.snUpperLevel.ulOperation,
                        "businessUnit": this.snUpperLevel.businessUnit
                    };
                    this.dataService.updateDrillDownOperations(params).then(data => {
                        if (data.data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        this.tipSharedService.uiRouter.stateService.go( "app.traceableconfiguration.tcdetail", {}, { "reload": 'app.traceableconfiguration.tcdetail' } );
    }

    validateModifyKeyData() {
        if (!this.modifyTcRecord.ulPartNumber) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_PART_NUMBER_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if ((this.domain.showTraceCodes && ((this.itemMasterRec.traceByDateCode == 'T' && !this.modifyTcRecord.ulDateCode) || (this.itemMasterRec.traceByHeatCode == 'T' && !this.modifyTcRecord.ulHeatCode)
                || (this.itemMasterRec.traceByLotCode == 'T' && !this.modifyTcRecord.ulLotCode) || (this.itemMasterRec.traceByTraceCode == 'T' && !this.modifyTcRecord.ulTraceCode)
                || (this.itemMasterRec.traceByWorkOrder == 'T' && !this.modifyTcRecord.workOrder) || (this.itemMasterRec.traceByReceiverNumber == 'T' && !this.modifyTcRecord.ulReceiverNumber)))) { // DDD 3/2/2019 : Added this.domain.showTraceCodes param-check in the validation otherwise it will fail validation even when fields are hidden
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_TRACEABLE_ELEMENT_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (this.itemMasterRec.traceByInventoryItemNumber == 'T' && !this.modifyTcRecord.inventoryItemNumber) {
            this.warningMessage2 = this.vari[0].PLEASE_ENTER_INVENTORY_ITEM_NUMBER_BEFORE_CONTINUING;
            //ngular.element("#warningMessageTcDetail2").modal("show");
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    cancelModifyKeyData() {
        this.haveChangesBeenMade = false;
        if (this.snUpperLevel && this.snUpperLevel.ulsn > 0 && this.domain.lockedSn == this.snUpperLevel.ulsn) {
            this.unlockRecord(this.snUpperLevel.ulsn);
        }
    }

    openCreateIndependentTcModal() {
        // this.isTcDetailFromChange = true;
        this.partSelectWarnMessage = "";
        this.newTcRecord = {};
        this.newTcRecord.businessUnit = this.userData.businessUnit;
        this.newTcRecord.quantity = 1;
        this.newTcRecord.traceBomPartRev = null;
        this.newTcRecord.useTraceBom = "F";
        this.initTcCreateUpdateFlags(this.newTcRecord);
        this.newTcRecord.skipBomUpperLevelValidation = false;
        this.newTcRecord.loginId = this.userData.loginId;
        this.ulPartRevFromServer = null;
        this.isTraceBomConfirmed = false;
        this.specifyUseTraceBom = true;
        this.newTcRecord.popLowerLvlUsingWoPickList = this.userData.businessUnitObj.usePickListCreateConfig == "T" ? true : false;
        if (this.userData.businessUnitObj.workOrderAsLotCode == "T") {
            this.newTcRecord.ulLotCode = angular.copy(this.newTcRecord.workOrder);
        }
        this.itemMasterRec = {};
        this.skipValidation = false;
        angular.element("#tcCreateModal").modal("show");
        this.checkForSessionVariable();
    }

    checkForSessionVariable() {
        if (localStorage.getItem('tcEnableSessionVar')  ==  'T' ) {
            if (localStorage.getItem('tcConfirmSessionVarUse') ==  'T') {
                this.warningMessageYesNo2 = this.vari[0].WOULD_YOU_LIKE_TO_TO_USE_OPERATION_CODE;
                this.warningMessageYesNo2 = this.warningMessageYesNo2.replace("%1%", localStorage.getItem('dfltOpCodeForTc'));
                //angular.element("#warningMessageYesNoModal2").modal("show");
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessageYesNo2, this.enums.MESSAGE_DIALOG_BOX.YESNO);
                this.softWarningClickYes2 = this.useDefaultOpCodeFromSessionVaribale;
                this.softWarningClickNo2 = null;
            } else {
                this.useDefaultOpCodeFromSessionVaribale();
            }
        } else {
            this.newTcRecord.ulOperation = this.domain.snSetup.defaultOpcodeConfig;
        }
    }

    useDefaultOpCodeFromSessionVaribale() {
        this.newTcRecord.ulOperation = localStorage.getItem('dfltOpCodeForTc');
        this.softWarningClickYes2 = null;
    }

    // Create Tc Find Form Start
    // openPartNumberFindFormModalForLower(index) {
    //     let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
    //     dataGrid.byKey(dataGrid.getKeyByRowIndex(index)).then(data => {
    //         if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == 'T') {
    //             this.setLowerLevel = true;
    //             this.lowerLevelToSet = data;
    //             this.lowerLevelToSetRowIndex = index;
    //             openPartNumberFindForm(this, true);
    //         } else {
    //             this.warningMessage = this.vari[0].SECURITY_GROUP_PREVILEGES_ITAR_RESTRICTED;
    //             angular.element("#warningMessageTcDetail").modal("show");
    //         }
    //     });
    // }

    // Create Tc Find Form Start
    openPartNumberFindFormModal(forModifyKeyData = false) {
        this.forModifyKeyData = forModifyKeyData;
        this.llPartNumberFindFormOpened = false;
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == 'T') {
            //this.setLowerLevel = false;
            this.findFormLoaded.partNumber = true;
            setTimeout(() => {
                openPartNumberFindForm(this, true);
            }, 0);
        } else {
            this.warningMessage = this.vari[0].SECURITY_GROUP_PREVILEGES_ITAR_RESTRICTED;
            //angular.element("#warningMessageTcDetail").modal("show");
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessageYesNo2, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }
    openPartNumberFindFormModalForGrid() {
        this.llPartNumberFindFormOpened = true;
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0]) {
            if (this.llPartNumberFindFormOpened) {
                if (this.lowerLevelPartNumberEditingStart === false) {
                    this.originalCurrentLowerRecord = angular.copy(this.currentLowerRecord);
                }

                let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
                let data = dataGrid.getSelectedRowsData()[0];
                let keys = gridGetSelectedRowKeys(this.tcLowerLevelGridContainer);
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                // dataGrid.cellValue(rowIndex, "llPartNumber", selectedRows[0].partNumber);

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
                this.lowerEditingStart = true;
                this.enableApplyChanges = true;
                this.lowerLevelPartNumberEditingStart = true;

                this.getWorkOrderForPNSN(data.llPartNumber, data.llSerialNumber, rowIndex);
            } else if (!this.forModifyKeyData) {
                this.newTcRecord.ulPartNumber = selectedRows[0].partNumber;
                this.newTcRecord.ulPartRevision = selectedRows[0].partRevision;
                this.itemMasterRec = selectedRows[0];
                if (this.lowerLevelToSet && this.lowerLevelToSet.llPartNumber != selectedRows[0].partNumber) {
                    let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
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
                this.modifyTcRecord.ulPartNumber = selectedRows[0].partNumber;
                this.itemMasterRec = selectedRows[0];
            }
        }
       //angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openOperationFindFormModal(forModifyKeyData) {
        this.forModifyKeyData = forModifyKeyData;
        let params = {
            "appliesTo": [ "APPLIES_TO_TC" ]
        };
        this.findFormLoaded.operation = true;
        setTimeout(() => {
            openOperationFindForm(this, params, false);
        }, 0);
    }

    selectOperationFind(selectedRows) {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].appliesToTc == 'T') {
                if (!this.forModifyKeyData) {
                    this.newTcRecord.ulOperation = selectedRows[0].operationCode;
                } else {
                    this.modifyTcRecord.ulOperation = selectedRows[0].operationCode;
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
        let params = {
            "operation":    newTcRecord ? this.newTcRecord.ulOperation : this.modifyTcRecord.ulOperation,
            "businessUnit": this.userData.businessUnit
        };
        if (params.operation && !this.skipValidation) {
            this.dataService.getOperation(params).then(result => result.data).then(data => {
                if (data && data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        if (newTcRecord) {
                            $('#newTcRecord_ulOperation').focus();
                        } else {
                            $('#modifyTcRecord_ulOperation').focus();
                        }
                    });
                } else if (data && data.appliesToTc != 'T') {
                    this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_TC'), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        if (newTcRecord) {
                            $('#newTcRecord_ulOperation').focus();
                        } else {
                            $('#modifyTcRecord_ulOperation').focus();
                        }
                    });
                }
            });
        }
    }

    openSerialAssignFindFormModal() {
        this.findFormLoaded.serialAssign = true;
        setTimeout(() => {
            angular.element("#serialAssignQuery").modal("show");
            openSerialAssignFindForm(this, this.newTcRecord.ulPartNumber, this.newTcRecord.workOrder);
        }, 0);
    }

    serialAssignFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.serialnum) {
            this.populateSerialNumberForNewTCRecord(selectedRow);
        }
    }

    populateSerialNumberForNewTCRecord(serialNumber) {
        this.newTcRecord.ulSerialNumber = serialNumber.serialnum;
        this.newTcRecord.workOrder = serialNumber.workOrder;
        if (this.newTcRecord.workOrder) {
            this.getWorkOrder(false, true);
        } else {
            this.newTcRecord.ulPartNumber = serialNumber.partNumber;
            this.newTcRecord.quantity = 1;
        }
    }

    getSerialNumbers() {
        if (this.newTcRecord.ulSerialNumber) {
            this.serialAssignListGridData = [];
            let params = {
                "internalSn":   this.newTcRecord.ulSerialNumber ? this.newTcRecord.ulSerialNumber.toUpperCase() : "",
                "partNumber":   this.newTcRecord.ulPartNumber ? this.newTcRecord.ulPartNumber : "",
                "workOrder":    this.newTcRecord.workOrder ? this.newTcRecord.workOrder : "",
                "businessUnit": this.userData.businessUnit

            };

            this.dataService.findSerialAssignList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    //ngular.element('#warningMessageTcDetail').modal('show');
                    this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessageYesNo2, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.serialAssignList.length > 0) {
                        this.populateSerialNumberForNewTCRecord(data.data.serialAssignList[0]);
                    }
                }
            });
        } else {
            this.newTcRecord.workOrder = "";
        }
    }

    openReceiverFindFormModal(forModifyKeyData = false) {
        this.forModifyKeyData = forModifyKeyData;
        this.findFormLoaded.receiver = true;
        setTimeout(() => {
            angular.element("#receiverQuery").modal("show");
            openReceiverFindForm(this);
        }, 0);
    }

    openReceiverFindModlaFromGrid(rowIndex) {
        this.receiverFindFromLowerLevelGrid = true;
        this.findFormLoaded.receiver = true;
        let row = getGridInstance(this.tcLowerLevelGridContainer).getVisibleRows()[rowIndex];
        if (row) {
            this.currentLowerRecord = row.data;
            setTimeout(() => {
                angular.element("#receiverQuery").modal("show");
                openReceiverFindForm(this);
            }, 0);
        }
    }

    receiverFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.receiverNum) {
            if (this.receiverFindFromLowerLevelGrid) {
                if (this.lowerLevelReceiverNumEditingStart === false) {
                    this.originalCurrentLowerRecord = angular.copy(this.currentLowerRecord);
                }
                this.currentLowerRecord.receiverNumber = selectedRow.receiverNum;
                this.lowerEditingStart = true;
                this.enableApplyChanges = true;
                this.lowerLevelReceiverNumEditingStart = true;
                this.receiverFindFromLowerLevelGrid = false;
                this.performSnUpperLevelRevValidation();
                this.evaluateReceiver(this.currentLowerRecord);
            } else if (!this.forModifyKeyData) {
                this.newTcRecord.ulReceiverNumber = selectedRow.receiverNum;
                this.newTcRecord.ulPartNumber = selectedRow.partNumber;
                if (this.domain.snSetup.revFromBomRecv == "R") {
                    this.newTcRecord.traceBomPartRev = selectedRow.partRevision;
                } else {
                    this.newTcRecord.traceBomPartRev = null;
                }
            } else {
                this.modifyTcRecord.ulReceiverNumber = selectedRow.receiverNum;
                this.modifyTcRecord.ulPartNumber = selectedRow.partNumber;
            }
        }
    }

    openWorkOrderFindFormModal(forModifyKeyData = false) {
        this.forModifyKeyData = forModifyKeyData;
        this.findFormLoaded.workOrder = true;
        setTimeout(() => {
            angular.element("#WorkOrderFind").modal("show");
            openWorkOrderFindForm(this, null, null);
        }, 0);
    }

    openWorkOrderFindMoadlFromGrid() {
        this.woFindFromLowerLevelGrid = true;
        this.findFormLoaded.workOrder = true;
        setTimeout(() => {
            angular.element("#WorkOrderFind").modal("show");
            openWorkOrderFindForm(this, null, null);
        }, 0);
    }

    selectWorkOrderFind(selectedRow) {
        if (selectedRow && selectedRow.workOrder) {
            if (this.woFindFromLowerLevelGrid) {
                if (this.lowerLevelWorkOrderEditingStart === false) {
                    this.originalCurrentLowerRecord = angular.copy(this.currentLowerRecord);
                }
                this.currentLowerRecord.workOrder = selectedRow.workOrder;
                this.lowerEditingStart = true;
                this.enableApplyChanges = true;
                this.lowerLevelWorkOrderEditingStart = true;
                this.woFindFromLowerLevelGrid = false;
                this.performSnUpperLevelRevValidation();
            } else if (!this.forModifyKeyData) {
                this.newTcRecord.workOrder = selectedRow.workOrder;
                this.newTcRecord.ulSerialNumber = null;
                this.populateWorkOrderForNewTCRecord(selectedRow);
            } else {
                this.modifyTcRecord.workOrder = selectedRow.workOrder;
            }
        }
        //angular.element("#WorkOrderFind").modal("hide");
    }

    populateWorkOrderForNewTCRecord(workOrder) {
        this.newTcRecord.ulPartNumber = workOrder.partNumber;
        this.newTcRecord.quantity = workOrder.orderQty;
        this.newTcRecord.ulPartRevision = workOrder.partRevision;
        this.newTcRecord.ulLotCode = workOrder.lotCode ? workOrder.lotCode
            : this.userData.businessUnitObj.workOrderAsLotCode == "T" ? this.newTcRecord.workOrder : null;
        if (this.domain.snSetup.revFromBomRecv == "R") {
            this.newTcRecord.traceBomPartRev = workOrder.partRevision;
        } else {
            this.newTcRecord.traceBomPartRev = null;
        }
        this.getItemMasterRecordData();

        if (!this.newTcRecord.ulSerialNumber) {
            this.getWorkOrderSerialNumber();
        } else {
            this.newTcRecord.quantity = 1;
        }
    }

    getWorkOrder (forModifyKeyData = false, isSnPopulated = false) {
        if (this.newTcRecord.workOrder) {
            let params = {
                "workOrder":    this.newTcRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.tcDetailService.getWorkOrder(params).subscribe(data => {
                if (data.workOrder) {
                    if (!forModifyKeyData) {
                        if (!isSnPopulated) {
                            this.newTcRecord.ulSerialNumber = null;
                        }
                        this.populateWorkOrderForNewTCRecord(data.workOrder);
                    } else {
                        this.modifyTcRecord.ulPartNumber = data.workOrder.partNumber;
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
        this.newTcRecord.ulSerialNumber = null;
        this.newTcRecord.ulLotCode = null;
        this.newTcRecord.quantity = 1;
    }

    getWorkOrderSerialNumber() {
        if (this.newTcRecord && this.newTcRecord.workOrder && this.newTcRecord.quantity > 0) {
            let params = {
                "workOrder":    this.newTcRecord.workOrder,
                "businessUnit": this.newTcRecord.businessUnit
            };
            this.tcDetailService.findSerialAssignList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    //angular.element("#warningMessageTcDetail").modal("show");
                    this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessageYesNo2, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.serialAssignList && data.serialAssignList.length == 1) {
                    this.newTcRecord.ulSerialNumber = data.serialAssignList[0].serialnum;
                    this.newTcRecord.quantity = 1;
                } else {
                    this.newTcRecord.ulSerialNumber = null;
                }
            });
        }
    }

    // Create Tc Find Form End

    validateCreateTcData() {
        if (!this.newTcRecord.ulPartNumber) {
            this.warningMessage2 = this.vari[0].PLEASE_ENTER_A_PART_NUMBER_BEFORE_CONTINUING;
            //ngular.element("#warningMessageTcDetail2").modal("show");
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if ((this.domain.showTraceCodes && ((this.itemMasterRec.traceByDateCode == 'T' && !this.newTcRecord.ulDateCode) || (this.itemMasterRec.traceByHeatCode == 'T' && !this.newTcRecord.ulHeatCode)
                || (this.itemMasterRec.traceByLotCode == 'T' && !this.newTcRecord.ulLotCode) || (this.itemMasterRec.traceByTraceCode == 'T' && !this.newTcRecord.ulTraceCode)
                || (this.itemMasterRec.traceByWorkOrder == 'T' && !this.newTcRecord.workOrder) || (this.itemMasterRec.traceByReceiverNumber == 'T' && !this.newTcRecord.ulReceiverNumber)))
                || (this.itemMasterRec.traceBySerialNumber == 'T' && !this.newTcRecord.ulSerialNumber)) { // DDD 3/2/2019 : Added this.domain.showTraceCodes param-check in the validation otherwise it will fail validation even when fields are hidden
            this.warningMessage2 = this.vari[0].PLEASE_ENTER_TRACEABLE_ELEMENT_BEFORE_CONTINUING;
            //angular.element("#warningMessageTcDetail2").modal("show");
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (this.itemMasterRec.traceByInventoryItemNumber == 'T' && !this.newTcRecord.inventoryItemNumber) {
            this.warningMessage2 = this.vari[0].PLEASE_ENTER_INVENTORY_ITEM_NUMBER_BEFORE_CONTINUING;
            //ngular.element("#warningMessageTcDetail2").modal("show");
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    promptTcBomWhenTcCreate() {
        if (!this.isTraceBomConfirmed && this.domain.snPwadmin.promptUserForBom == 'T' ) {
            this.warningMessageYesNo2 = this.vari[0].DO_YOU_WANT_TO_USE_BOM;
            //gular.element("#warningMessageYesNoModal2").modal("show");
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessageYesNo2, this.enums.MESSAGE_DIALOG_BOX.YESNO);
            this.softWarningClickYes2 = this.useTcBom;
            this.softWarningClickNo2 = this.doNotUseTcBom;
            return false;
        }
        // else if (this.domain.snPwadmin.promptUserForBom === 'F') {
        //     this.newTcRecord.useTraceBom = "T";
        //     this.isTraceBomConfirmed = true;
        // }
        return true;
    }

    useTcBom() {
        this.newTcRecord.useTraceBom = "T";
        this.isTraceBomConfirmed = true;
        //angular.element( '#warningMessageYesNoModal2' ).modal( 'hide' );
        this.createIndependentTc(  );
    }

    doNotUseTcBom() {
        this.newTcRecord.useTraceBom = "F";
        this.isTraceBomConfirmed = true;
        //angular.element( '#warningMessageYesNoModal2' ).modal( 'hide' );
        this.createIndependentTc(  );
    }

    specifyUseTraceBomChanged () {
        if (!this.specifyUseTraceBom) {
            this.isTraceBomConfirmed = false;
        }
    }

    createTcConfigValidate() {
        if (this.specifyUseTraceBom) {
            this.newTcRecord.useTraceBom = 'T';
            this.isTraceBomConfirmed = true;
        }
        if (this.newTcRecord && this.newTcRecord.popLowerLvlUsingWoPickList) {
            this.newTcRecord.usePickList = 'T';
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
        if (this.newTcRecord.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.newTcRecord.workOrder);
        }
        if (this.newTcRecord.ulPartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.newTcRecord.ulPartNumber);
        }
        if (this.newTcRecord.ulReceiverNumber) {
            this.dataService.addMRUEntry('receiverNumberMRU', this.newTcRecord.ulReceiverNumber);
        }
        let params = this.newTcRecord;
        params.configEffDate = params.configEffDate ? dateToFrmtDate(params.configEffDate) : null,
        this.tcDetailService.createIndependentTcRecord(params).subscribe(data =>{
            if (data.message) {
                if (data.message == 'TRACEABLE_CONFIGURATION_REACTIVATE_CONFIRM') {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.newTcRecord.reactivating = true;
                            this.createIndependentTc();
                        }
                    });
                } else {
                    this.newTcRecord.traceBomPartRev = data.ulPartRev ? data.ulPartRev : this.domain.snSetup.substPartRev;
                    this.errorMessageKeyValue = data.message;
                    let errorMessageTcCreate = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    if (data.message.includes("YES_NO") || data.message == 'SINGLE_TC_BOM_FOUND') {
                        this.warningMessageYesNo3 = errorMessageTcCreate;
                        this.fillDataInErrorMessage();
                        //angular.element( '#warningMessageYesNoModal3' ).modal( 'show' );
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessageYesNo3, this.enums.MESSAGE_DIALOG_BOX.YESNO);
                    } else if (data.message == 'NO_TC_BOM_FOUND') {
                        this.warningMessageYesNo3 = this.vari[0].YES_NO_NO_TRACEABLE_BOM_FOR_PN;
                        this.errorMessageKeyValue = 'YES_NO_NO_TRACEABLE_BOM_FOR_PN';
                        this.fillDataInErrorMessage();
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessageYesNo3, this.enums.MESSAGE_DIALOG_BOX.YESNO);
                    } else {
                        if (errorMessageTcCreate != "MULTIPLE_TRACEABLE_BOM_EXIST") {
                            this.warningMessage2 = errorMessageTcCreate;
                            this.fillDataInErrorMessage();
                            //angular.element( '#warningMessageTcDetail2' ).modal( 'show' );
                            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.ulPartRevFromServer = data.ulPartRev ? data.ulPartRev : this.domain.snSetup.substPartRev;
                            this.openBomPartRevModal(data.snBomUpperList);
                            if (this.snBOMUpperList.length > 0) {
                                getGridInstance(this.selectBOMPartRevContainer).selectRows(this.snBOMUpperList[0], false);
                            }
                        }
                    }
                }
            } else {
                if (reactivate) {
                    this.domain.tcList = this.domain.tcList ? this.domain.tcList : [];
                    this.domain.tcList.splice(this.domain.currentRecordIndex, 1);
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    this.domain.currentRecordIndex > 0 ? this.domain.currentRecordIndex-- : this.domain.currentRecordIndex;
                    if (this.domain.tcList.length > 0) {
                        this.loadChangedTcRecord();
                    }
                    this.tipSharedService.uiRouter.stateService.go( "app.traceableconfiguration.tclist");
                } else {
                    if (data.snUpperLevelList && data.snUpperLevelList.length > 0) {
                        this.domain.partNumberList = [];
                        this.domain.partList = [];
                        this.domain.tcSelectedRow = data.snUpperLevelList[0];
                        this.domain.tcList = this.domain.tcList ? this.domain.tcList : [];
                        this.domain.tcList.push(this.domain.tcSelectedRow);
                        this.domain.currentGridResults = this.domain.currentGridResults ? this.domain.currentGridResults : [];
                        this.domain.currentGridResults.push(this.domain.tcSelectedRow);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        this.domain.partNumberList.push( data.snUpperLevelList[0].ulPartNumber );
                        this.domain.partList.push({
                            "partNo":   data.snUpperLevelList[0].ulPartNumber,
                            "ulsn":     data.snUpperLevelList[0].ulsn,
                            "ulRev":    data.snUpperLevelList[0].ulRev,
                            "partDesc": data.snUpperLevelList[0].partDescription
                        });
                        setTimeout(() => {
                            this.tipSharedService.uiRouter.stateService.go( "app.traceableconfiguration.tcdetail", {}, { "reload": 'app.traceableconfiguration.tcdetail' } );
                        }, 0);
                    }
                    //angular.element('#tcCreateModal').modal('hide');
                }
            }
        });
    }

    fillDataInErrorMessage() {
        switch (this.errorMessageKeyValue) {
            case 'SINGLE_TC_BOM_FOUND':
                this.warningMessageYesNo3 = this.vari[0].SINGLE_TC_BOM_FIND_WANT_TO_YES_NO;
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace( "%1%", this.newTcRecord.traceBomPartRev );
                break;
            case "INVALID_RECIVER_PN_HEAT_CODE_COMBINATION":
            case "YES_NO_RECIVER_PN_HEAT_CODE_COMBINATION":
            case "INVALID_RECIVER_PN_TRACE_CODE_COMBINATION":
            case "YES_NO_RECIVER_PN_TRACE_CODE_COMBINATION":
            case "INVALID_RECIVER_PN_LOT_CODE_COMBINATION":
            case "YES_NO_RECIVER_PN_LOT_CODE_COMBINATION":
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace("%1%", this.newTcRecord.ulPartNumber);
                break;
            case "YES_NO_NO_TRACEABLE_BOM_FOR_PN":
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace("%1%", this.newTcRecord.ulPartNumber);
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace("%2%", this.newTcRecord.workOrder ? this.newTcRecord.workOrder : this.domain.snSetup.substWorkOrder );
                this.warningMessageYesNo3 = this.warningMessageYesNo3.replace("%3%", this.newTcRecord.traceBomPartRev ? this.newTcRecord.traceBomPartRev : this.domain.snSetup.substPartRev);
                break;
            default:
                break;
        }
    }

    softWarningClickYes3(isModifying) {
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
            this.modifyTcRecord = {
                ...this.modifyTcRecord,
                ...flagValues
            };
            if (recallMethod) {
                this.clickSave(this.modifyTcRecord);
            }
        } else {
            this.newTcRecord = {
                ...this.newTcRecord,
                ...flagValues
            };
            if (recallMethod) {
                this.createIndependentTc();
            }
        }
    }

    softWarningClickNo3() {
        switch (this.errorMessageKeyValue) {
            case "YES_NO_TC_PN":
                this.newTcRecord.isPnAccepted = false;
                //angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                break;
            case "YES_NO_RECIVER_PN_LOT_CODE_COMBINATION":
                this.newTcRecord.isLotCodePnCombAccepted = false;
                //angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "YES_NO_RECEIVER_LOT_CODE":
                this.newTcRecord.isLotCodeAccepted = false;
                //angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "YES_NO_RECIVER_PN_TRACE_CODE_COMBINATION":
                this.newTcRecord.isTraceCodePnCombAccepted = false;
               // angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "YES_NO_RECEIVER_TRACE_CODE":
                this.newTcRecord.isTraceCodeAccepted = false;
                //angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "YES_NO_RECIVER_PN_HEAT_CODE_COMBINATION":
                this.newTcRecord.isHeatCodePnCombAccepted = false;
                //angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "YES_NO_RECEIVER_HEAT_CODE":
                this.newTcRecord.isHeatCodeAccepted = false;
                //angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "YES_NO_RECIVER_PN_DATE_CODE_COMBINATION":
                this.newTcRecord.isDateCodePnCombAccepted = false;
               //angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "YES_NO_RECEIVER_DATE_CODE":
                this.newTcRecord.isDateCodeAccepted = false;
                angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "YES_NO_INVALID_PN_SN_COMBINATION":
                this.newTcRecord.isPnSnCombAccepted = false;
               // angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "YES_NO_NO_TRACEABLE_BOM_FOR_PN":
                this.newTcRecord.skipBomUpperLevelValidation = false;
                this.errorMessageKeyValue = "YES_NO_LOSE_SESSION_CHANGES_FOR_TC";
                this.warningMessageYesNo3 = this.vari[0].YES_NO_LOSE_SESSION_CHANGES_FOR_TC;
                break;
            case 'SINGLE_TC_BOM_FOUND':
                this.newTcRecord.skipBomUpperLevelValidation = false;
                //angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                // this.createIndependentTc();
                break;
            case "DELETE_TC_RECORD":
                //angular.element( '#warningMessageYesNoModal3' ).modal( 'hide' );
                break;
            default:
                break;
        }
    }

    openBomPartRevModal(gridData) {
        angular.element("#bomPartRevModal").modal("show");
        this.snBOMUpperList = gridData ? gridData : [];
    }

    getBomPartRevisionGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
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
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let BOMPartRevRowSelectedData = e.component.getSelectedRowsData( 0 )[0];
                if ( BOMPartRevRowSelectedData ) {
                    this.newTcRecord.traceBomPartRev = BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let BOMPartRevRowSelectedData = e.data;
                if ( BOMPartRevRowSelectedData ) {
                    this.newTcRecord.traceBomPartRev = BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        return gridConfig;
    }

    cancelBomPartRevModal() {
        this.newTcRecord.traceBomPartRev = null;
    }

    okBomPartRevModal() {
        if (this.newTcRecord.traceBomPartRev) {
            //angular.element("#bomPartRevModal").modal("hide");
            this.newTcRecord.skipBomUpperLevelValidation = true;
            this.createIndependentTc();
        } else {
            this.partSelectWarnMessage = this.vari[0].PLEASE_SELCET_A_PART_REVISION;
        }
    }

    getItemMasterRecordData(forModifyKeyData = false, recordCreate = false) {
        if (!forModifyKeyData && this.newTcRecord.ulPartNumber) {
            let params = {
                "partNumber":   this.newTcRecord.ulPartNumber,
                "businessUnit": this.newTcRecord.businessUnit
            };
            this.dataService.getItemMaster(params, true).then(data => {
                if (!data.data.message && data.data.itemMaster) {
                    this.itemMasterRec = data.data.itemMaster;
                    if (this.snSetupObj.revFromBomRecv == 'R') {
                        this.newTcRecord.traceBomPartRev = this.itemMasterRec.partRevision;
                    }
                    if (recordCreate) {
                        this.createIndependentTc(true);
                    }
                }
            });
        } else if (forModifyKeyData && this.modifyTcRecord.ulPartNumber) {
            let params = {
                "partNumber":   this.modifyTcRecord.ulPartNumber,
                "businessUnit": this.modifyTcRecord.businessUnit
            };
            this.dataService.getItemMaster(params, true).then(data => {
                if (!data.data.message && data.data.itemMaster) {
                    this.itemMasterRec = data.data.itemMaster;
                }
            });
        }
    }

    // Delete record
    promptForDeleteRecord() {
        if (this.domain.tcSelectedRow && this.domain.tcSelectedRow.ulsn) {
            this.errorMessageKeyValue = "DELETE_TC_RECORD";
            this.warningMessageYesNo3 = this.vari[0].DELETE_RECORD_CONFIRM;
            //angular.element("#warningMessageYesNoModal3").modal("show")
            this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessageYesNo3, this.enums.MESSAGE_DIALOG_BOX.YESNO);
        }
    }

    deleteTcRecord() {
        if (this.domain.tcSelectedRow && this.domain.tcSelectedRow.ulsn) {
            let params = {
                "ulsn":         this.domain.tcSelectedRow.ulsn,
                "businessUnit": this.domain.tcSelectedRow.businessUnit
            };
            this.tcDetailService.deleteTcRecord(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage2 = data.message;
                    //ngular.element("#warningMessageTcDetail2").modal("show");
                    this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage2, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.partNumberList = [];
                    this.domain.partList = [];
                    // let index = this.domain.tcList.indexOf(this.domain.tcSelectedRow);
                    // if (index != -1) {
                    //     this.domain.tcList.splice(index, 1);
                    // }
                    // index = this.domain.currentGridResults.indexOf(this.domain.tcSelectedRow);
                    // if (index != -1) {
                    //     this.domain.currentGridResults.splice(index, 1);
                    // }
                    this.domain.tcList.splice(this.domain.currentRecordIndex, 1);
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    this.domain.currentRecordIndex > 0 ? this.domain.currentRecordIndex-- : this.domain.currentRecordIndex;
                    if (this.domain.tcList.length > 0) {
                        this.loadChangedTcRecord();
                    }
                    this.domain.allSelectedListRows = [];
                    // this.domain.tcSelectedRow = null;
                    this.tipSharedService.uiRouter.stateService.go( "app.traceableconfiguration.tclist");
                }
            });
        }
    }

    clickAddLower() {
        $log.info("clickAddLower");
        let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
        dataGrid.saveEditData().then(() => {
            this.tcLowerLevelList.push(this.setNewRowValues());
            setTimeout(() => {
                dataGrid.selectRowsByIndexes([ this.tcLowerLevelList.length - 1 ]);
            }, 100);
            this.domain.isRowUpdated = true;
            this.domain.isNewRow = true;
            // this.hasAddData = true;
            this.lockIfUnlocked();
        });
    }

    clickDeleteLower() {
        $log.info("clickDeleteLower");
        // this.rowWasDeleted = true;
        // this.stopNav = true;
        let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
        let theKey = null;
        let rows = dataGrid.getSelectedRowsData();
        let indices = dataGrid.getSelectedRowKeys().map(function(key) {
            theKey = key;
            return dataGrid.getRowIndexByKey(key);
        });

        // let rows = gridGetSelectedRowsDataAll( this.tcLowerLevelGridContainer );
        dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
        // if (dataGrid && dataGrid.getSelectedRowsData() && dataGrid.getSelectedRowsData()[0]) {
        //     dataGrid.getSelectedRowsData()[0].isDeleted = true;
        // }
        // //angular.merge(this.rowDelta, theKey);
        dataGrid.saveEditData().then(() => {
            if (rows.length > 1 && this.massDataEntry) {
                this.messageDialogBoxService.show(this.getVariMessage('DELETE_LL_RECORDS_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        for (var i = 0; i < rows.length; i++) {
                            for (var j = 0; j < this.tcLowerLevelList.length; j++) {
                                if (rows[i].llsn == this.tcLowerLevelList[j].llsn) {
                                    rows[i].isDeleted = true;
                                    this.deletedLowerLevelList.push(rows[i]);
                                    this.tcLowerLevelList.splice(j, 1);
                                    break;
                                }
                            }
                        }
                        this.haveChangesBeenMade = true;
                        // this.massDataEntryDelete = true;
                    }
                });
            } else if (!this.massDataEntry) {
                dataGrid.deleteRow(indices[0]);
            }
        });

        //  dataGrid.refresh();
        // dataGrid.saveEditData();
    }

    setNewRowValues() {
        $log.info("setNewRowValues");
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
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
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
            this.handleLotCodeChange(this.tcLowerLevelList[index], decodedData['RR']);
            this.tcLowerLevelList[index].lotCode = decodedData['RR'];
            this.handleLlSerialNumberChange(this.tcLowerLevelList[index], decodedData['SN']);
            this.tcLowerLevelList[index].llSerialNumber = decodedData['SN'];
            this.tcLowerLevelList[index].inventoryItemNumber = decodedData['INV'];
            this.tcLowerLevelList[index].shelfLifeExpiration = decodedData['EXPIR'];
        }
    }

    getEditorConfigForUpperComm() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateUpperLevelCommentsText();
                }
            });
        };
        editorConfig.readOnly = this.isUpperCommentReadOnly();
        editorConfig.bindingOptions = {
            "value":    'vm.upperLevelComments',
            // "readOnly": 'vm.isUpperCommentReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isUpperAttachReadOnly() {
        return !this.domain.tcSelectedRow || this.configurationComplete || (this.domain.externalDomain == null && this.domain.accessType != 'E') || this.isScreenViewOnly;
    }

    isUpperCommentReadOnly() {
        return this.isUpperAttachReadOnly() || this.lockUlConfigCmnt(this.configurationComplete) || (!this.snUpperLevel || this.snUpperLevel.rstatus == 'D');
    }

    getEditorConfigForLowerComm() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateLowerLevelCommentsText();
                }
            });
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
        let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
        return !dataGrid || dataGrid.getSelectedRowKeys().length == 0 || this.configurationComplete || (this.domain.externalDomain == null && this.domain.accessType != 'E');
    }

    isLowerCommentReadOnly() {
        return this.isLowerAttachReadOnly() || !this.allowChangeNontraceFields();
    }

    getEditorConfigForUpperComm1() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'vm.upperLevelAuditComments',
            // "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForLowerComm1() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'vm.lowerLevelAuditComments',
            // "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForModifyUpperCom() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = this.isScreenViewOnly || (this.domain.snPwadmin && this.domain.snPwadmin.allowModifyKeyDataConfig != "T");
        editorConfig.bindingOptions = {
            "value":    'vm.modifyTcRecord.upperLevelComments',
            // "readOnly": 'vm.isScreenViewOnly  || vm.domain.snPwadmin.allowModifyKeyDataConfig != "T"',
            "disabled": 'false'
        };
        return editorConfig;
    }
    getEditorConfigForNewUpperCom() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = false;
        editorConfig.bindingOptions = {
            "value":    'vm.newTcRecord.upperLevelComments',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    dataModified() {
        this.isTcDetailFromChange = true;
        this.performSnUpperLevelRevValidation();
        this.lockIfUnlocked();
    }

    lockIfUnlocked() {
        if (this.snUpperLevel && this.snUpperLevel.ulsn && this.domain.lockedSn != this.snUpperLevel.ulsn) {
            this.lockRecord(this.snUpperLevel.ulsn);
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
            this.tipSharedService.angularDataService.unLockRecord( params, cleanup );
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
            this.dataService.lockRecord(params).then( result => {
                if (result && result.data && result.data.lockStatus) {
                    if (result.data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data.lockStatus);
                        if (result.data.lockStatus.lockedInOtherSession === 'T') {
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
        this.showInspectionText = false;
        getGridInstance(this.tcLowerLevelGridContainer).option('height', 750);
    }

    shrinkIPInspectGrid() {
        this.showInspectionText = true;
        getGridInstance(this.tcLowerLevelGridContainer).option('height', 500);
    }

    checkRecordLockStatus(lockSn) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "SN"
        };
        return this.dataService.recordLockStatus(params).then( result => {
            if (result && result.data) {
                if ( result.data.isLocked && result.data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                    this.updateLockStatus(0, true);
                } else if ( result.data.isLocked && result.data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                    if (result.data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("SN", lockSn).then(() => {
                                    return result.data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return result.data;
                        });
                    } else {
                        this.updateLockStatus(lockSn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                }
                return result.data;
            }

            return null;
        });
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly();
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = angular.copy(message);
            this.domain.lockedByOther = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "SN", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.updateLockStatus(data.lockSn, false);
                },
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly();
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.clearRecordChanged()
            });
        }
    }

    clearRecordChanged() {
        this.lowerEditingStart = false;
        this.enableApplyChanges = false;
        this.haveChangesBeenMade = false;
        this.isTcDetailFromChange = false;
    }

    setScreenViewOnly() {
        this.isScreenViewOnly = true;
        this.gridCanEdit = false;
        this.userCanEditLower = false;
        this.upperLevelAttachSettings.isViewOnly = true;
        this.lowerLevelAttachSettings.isViewOnly = true;
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        if ( dataGrid ) {
            dataGrid.option("editing.allowUpdating", false);
        }
    }

    unsetScreenViewOnly() {
        this.isScreenViewOnly = false;
        this.gridCanEdit = true;
        this.userCanEditLower = true;
        this.upperLevelAttachSettings.isViewOnly = false;
        this.lowerLevelAttachSettings.isViewOnly = false;
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        if ( dataGrid ) {
            dataGrid.option("editing.allowUpdating", true);
        }
    }

    canClickDone() {
        return this.domain.stateToReturn.includes("ipinspectresult") || this.domain.stateToReturn.includes("traceableresult") || this.domain.navigatingFromTcCompletionApprovalModal;
    }

    onDoneClick() {
        this.tipSharedService.uiRouter.stateService.go(this.domain.stateToReturn);
        this.domain.navigatingFromTcCompletionApprovalModal = false;
        this.domain.snUpperLevelFromModal = this.snUpperLevel;
        this.domain.stateToReturn = null;
    }

    openUidForm (upperLevel) {
        this.upperLevelUidForm = upperLevel;
        let rows;
        if (upperLevel) {
            rows = [ this.snUpperLevel.ulSerialNumber ];
        } else {
            let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
            rows = dataGrid.getSelectedRowsData().map(row => row.llSerialNumber);
        }
        for (let row of rows) {
            if (!row) {
                return;
            }
        }
        if (upperLevel) {
            let row = angular.copy(this.snUpperLevel);
            row.serialNumber = row.ulSerialNumber;
            row.partNumber = row.ulPartNumber;
            row.dateUidConfirmed = row.dateConfirmed;
            row.whoUidConfirmed = row.whoConfirmed;
            this.findFormLoaded.uid = true;
            setTimeout(() => {
                openUidForm(this, [ row ], true, null, null, null, this.isScreenViewOnly);
            }, 0);
        } else {
            let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
            let rows = dataGrid.getSelectedRowsData();
            if (rows && rows.length > 0) {
                rows = rows.map(row => angular.copy(row));
                for (let row of rows) {
                    row.partNumber = row.llPartNumber;
                    row.serialNumber = row.llSerialNumber;
                    row.dateUidConfirmed = row.dateConfirmed;
                    row.whoUidConfirmed = row.whoConfirmed;
                }
                this.findFormLoaded.uid = true;
                setTimeout(() => {
                    openUidForm(this, rows, true, null, null, null, this.isScreenViewOnly);
                }, 0);
            }
        }
    }

    uidFormGridClickOK () {
    }

    saveUidRow (row) {
        this.updateUidRows([ row ]);
    }

    updateUidRows (rows) {
        let serialMap = new Map();
        if (this.upperLevelUidForm) {
            serialMap.set(this.snUpperLevel.ulSerialNumber, this.snUpperLevel);
        } else {
            for (let row of this.tcLowerLevelList) {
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
                angular.merge(foundRow, rowPart);
                if (foundRow.qaConfirmed === 'T') {
                    foundRow.qaConfirmed = 'F';
                    unconfirmed = true;
                }
            }
        }
        if (this.upperLevelUidForm) {
            this.clickSave(this.snUpperLevel);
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

    getWorkOrderForPNSN(llPartNumber, llSerialNumber, rowIndex) {
        let Self = this;
        if (!Self.isNullOrEmpty(llPartNumber) && !Self.isNullOrEmpty(llSerialNumber)) {
            let params = {
                "partNumber": llPartNumber,
                "serialnum":  llSerialNumber
            };
            Self.tcDetailService.getWorkOrderForPNSN(params).subscribe(data => {
                if (data.message) {
                    Self.messageDialogBoxService.show(data.message, Self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let woList = data.list;
                    let dataGrid = getGridInstance(Self.tcLowerLevelGridContainer);
                    if (woList && woList.length > 0) {
                        dataGrid.cellValue(rowIndex, "workOrder", woList[0].workOrder);
                    } else {
                        dataGrid.cellValue(rowIndex, "workOrder", "");
                    }
                }
            });
        }
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return this.dataService.updateRecordLockWithNewSession(params).then(data => {
            if (data && data.data) {
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.recordLock) {
                    this.updateLockStatus(data.data.recordLock.lockSn, false);
                }
            }
        });
    }

    openInventoryItemNumberFindForm(forModifyKeyData = false) {
        this.forModifyKeyData = forModifyKeyData;
        this.findFormLoaded.invNumber = true;
        setTimeout(() => {
            openInventoryItemNumberFindForm(this);
        }, 0);
    }

    selectInventoryItemNumberFind(data) {
        if (this.forModifyKeyData) {
            this.modifyTcRecord.inventoryItemNumber = data.inventoryItemNumber;
        } else {
            this.newTcRecord.inventoryItemNumber = data.inventoryItemNumber;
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
            openAssetNumberFindForm(this, false, gtData);
            angular.element('#assetNumberQuery').modal('show');
            angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
                angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
                });
            });
        }, 0);
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0].toolNum && selectedRows[0].toolNum !== this.shelfLifeUpdateModalData.toolNum) {
            this.shelfLifeUpdateModalData.toolNum = selectedRows[0].toolNum;
            this.filterStockRoomLocationDropDownList(selectedRows[0]);
        }
      //angular.element('#assetNumberQuery').modal('hide');
    }

    deviceApprovalStatusChange() {
        if (this.modifyTcRecord
            && this.modifyTcRecord.isConfigComplete && this.modifyTcRecord.isConfigComplete === 'F'
            && this.modifyTcRecord.deviceApproved && this.modifyTcRecord.deviceApproved === 'T'
            && this.snUpperLevel.isConfigComplete && this.snUpperLevel.isConfigComplete === 'T'
            && this.snUpperLevel.deviceApproved && this.snUpperLevel.deviceApproved === 'T') {
            this.messageDialogBoxService.show(this.getVariMessage('UNCHECKING_CONFIGURATION_COMPLETE_FLAG_WARNING'), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.modifyTcRecord.deviceApproved = 'F';
                    } else {
                        this.modifyTcRecord.isConfigComplete = 'T';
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
        if (!this.latestSnUpperLevel || this.latestSnUpperLevel.ulsn != this.snUpperLevel.ulsn) {
            this.validateSnUpperLevelRevision().then(passed => {
                if (!passed) {
                    this.messageDialogBoxService.show(this.getVariMessage("CONFIG_HAS_BEEN_UPDATED_WARN"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    validateSnUpperLevelRevision() {
        let params = {
            "ulsn":         this.snUpperLevel.ulsn,
            "businessUnit": this.snUpperLevel.businessUnit
        };
        if (!this.latestSnUpperLevel || this.latestSnUpperLevel.ulsn != this.snUpperLevel.ulsn) {
            return firstValueFrom(this.tcDetailService.getTraceableConfig(params)).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.latestSnUpperLevel = data.snUpperLevel;
                    return this.snUpperLevel.ulRev == this.latestSnUpperLevel.ulRev;
                }
            });
        } else {
            //return Promise.resolve(this.snUpperLevel.ulRev == this.latestSnUpperLevel.ulRev);
            return new Promise((resolve)=>{
                resolve(this.snUpperLevel.ulRev == this.latestSnUpperLevel.ulRev);
            })
        }
    }

    //////  UI LAYOUT CODE STARTS FROM HERE

    initializeUILayout() {
        this.defaultFieldsForUILayout();
        this.loadUILayout().then(() => {
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.upperLevelView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.lowerLevelView);
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            // this.enableDisableField();
            if (this.isFromUIConfig) {
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData();
            }
            this.domain.upperLevelCustomElementIds = this.getElementIdsFromView(this.upperLevelView);
            this.domain.lowerLevelCustomElementIds = this.getElementIdsFromView(this.lowerLevelView);
            if (this.isTcDetailViewOnly()) {
                this.setUiConfigScreenViewOnly();
            }
        });
    }

    loadUILayout() {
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
                    if (result && angular.isString(result.layoutObject)) {
                        let uiLayoutObj = angular.fromJson(result.layoutObject);
                        this.domain.uiLayout = result;
                        if (uiLayoutObj) {
                            $log.info("Loading custom layout from server");
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                            $log.warn("Error from server on uiLoad: ", result.message);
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
                        }
                    }
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    /** Call this function for each custom element **/
    prepareElementToDisplay(elementToView, isReadOnly) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.width = "col-xs-8 col-sm-4 col-md-4";
        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateSnParams(this);
            };
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8";
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            // Doing this so that validation is done based on Tolerance
            lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
            lData.tempNumMinValue = angular.copy(lData.numMinValue);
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
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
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
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.upperLevelView, uiLayoutObj.lowerLevelView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.upperLevelView, this.lowerLevelView ]);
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

         //TODO: THIS FUCTION WAS EXITS IN components.controller but doesn't exits in BaseComponent controller.
        //super.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent() {
        //TODO: THIS FUCTION WAS EXITS IN components.controller but doesn't exits in BaseComponent controller.
        //super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateSnParams);
    }

    loadCustomElementsData() {
        let upperLevelElementIdList = [];
        let lowerLevelElementIdList = [];
        if (this.lookUpUIElementById) {
            for (let key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    let upperLevelElement = this.upperLevelView.find(item => item.elementId && item.elementId == key);
                    let lowerLevelElement = this.lowerLevelView.find(item => item.elementId && item.elementId == key);
                    if (upperLevelElement) {
                        upperLevelElementIdList.push(this.lookUpUIElementById[key].elementId);
                    }
                    if (lowerLevelElement) {
                        lowerLevelElementIdList.push(this.lookUpUIElementById[key].elementId);
                    }
                }
            }
        }
        if (this.snUpperLevel && this.snUpperLevel.ulsn) {
            let params = {
                "upperLevelElementIdList": upperLevelElementIdList,
                "lowerLevelElementIdList": lowerLevelElementIdList,
                "ulsn":                    this.snUpperLevel.ulsn,
                "ulRev":                   this.snUpperLevel.ulRev,
                "screenName":              this.name,
                "businessUnit":            this.snUpperLevel.businessUnit,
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
                    this.tcLowerLevelList = data.lowerLevelList ? data.lowerLevelList : [];
                    this.tcLowerLevelList.forEach(row => {
                        row.id = this.nextId++;
                    });
                    this.addCustomElementDataToLowerLevelRecords();
                    this.addCustomElementColumnsToLowerLevelGrid();
                    //TODO
                    // this.mapSource = new DevExpress.data.DataSource({
                    //     "store":    this.tcLowerLevelList,
                    //     "paginate": false,
                    //     "key":      "id"
                    // });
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
                for (let key in this.lookUpUIElementById) {
                    if (dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId) {
                        switch (this.lookUpUIElementById[key].elementType) {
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
                                        this.lookUpUIElementById[key].prevMtsn = dataFromDb[i].textMtsn;
                                        this.lookUpUIElementById[key].memoTextOriginal = angular.copy(this.customElementData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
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
                }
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
                    this.updateSnParams(this);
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
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "snUpperLevel",
                "width":          'col-xs-8 col-sm-4 col-md-4',
                "bindValue":      value,
                "helpdoc_key":    key
            });
        }
        this.upperLevelView.push({
            "id":                      "upperLevelComments",
            "elementType":             "attachmentbarWithTextarea",
            "displayLabelID":          "UPPER_LEVEL_COMMENTS",
            "isVisible":               true,
            "isReadOnly":              this.isUpperCommentReadOnly(),
            "attachmentSettingsName":  "upperLevelAttachSettings",
            "attachmentSaveEventName": "saveUpperLevelAttachments",
            "dataSourceName":          "domain",
            "bindValue":               "upperLevelComments",
            "ngChangeEventName":       "updateUpperLevelCommentsText",
            "width":                   'col-xs-12 col-sm-6 col-md-6',
            "zoomMemoEventName":       "openZoomMemoForm",
            "helpdoc_key":             "COMMENTS_GLOBAL"
        },
        {
            "id":                      "lowerLevelComments",
            "elementType":             "attachmentbarWithTextarea",
            "displayLabelID":          "LOWER_LEVEL_COMMENTS",
            "isVisible":               true,
            "isReadOnly":              this.isLowerCommentReadOnly(),
            "attachmentSettingsName":  "lowerLevelAttachSettings",
            "attachmentSaveEventName": "saveLowerLevelAttachments",
            "dataSourceName":          "domain",
            "bindValue":               "lowerLevelComments",
            "ngChangeEventName":       "updateLowerLevelCommentsText",
            "width":                   'col-xs-12 col-sm-6 col-md-6',
            "zoomMemoEventName":       "openZoomMemoForm",
            "helpdoc_key":             "COMMENTS_GLOBAL"
        });

        if (this.isFromUIConfig && this.snParamsDomain) {
            [ ...this.upperLevelView, ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "snParamsDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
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

    addDataSegment() {
        let findFormParams = {
            "appliesTo": "SN"
        };
        openDataSegmentFindForm(this, false, findFormParams);
    }

    /** Called when user click on Ok button in data segment find form **/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.showWarningMessage("DUPLICATE_DATA_SEGMENT_IN_TAB");
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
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
            for (let key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key].isCustomElement) {
                    if (this.lookUpUIElementById[key].isRequired != this.lookUpUIElementById[key].forceRequired) {
                        this.lookUpUIElementById[key].isRequired = this.lookUpUIElementById[key].forceRequired;
                        this.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    updateSnParams(scope) {
        let self = scope;
        self.removeInvalidElementFromLowerLevelView();
        if (self.isWebAdminAndFromUiConfig()) {
            self.updateCustomElementsValidations();
            self.snParamsDomain.dataChanged = true;
            self.snParamsDomain.saveDataDisable = false;
            self.snParamsDomain.recordNotEditing = false;
            self.snParamsDomain.isFromUIConfig = true;
        }
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView);
        let upperLevelView = uiLayoutUtils.getViewWithoutDataSources(this.upperLevelView);
        let lowerLevelView = uiLayoutUtils.getViewWithoutDataSources(this.lowerLevelView);
        let uiLayout = { "adminDrawerView": adminDrawerView, "upperLevelView": upperLevelView, "lowerLevelView": lowerLevelView };
        let uiLayoutString = angular.toJson(uiLayout);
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
                let warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec: any = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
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
            this.tcDetailService.updateRecordsToElementsRelation(params).subscribe(data => {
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
        return this.isFromUIConfig || this.isScreenViewOnly;
    }

    /**  Set all fields of the scrren in view only mode **/
    setUiConfigScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    removeInvalidElementFromLowerLevelView() {
        if (this.movedFromView) {
            let invalidElement = this.lowerLevelView.find(item => this.isElementInvalidForLowerLevel(item) === true);
            let index = this.lowerLevelView.indexOf(invalidElement);
            if (!this.isNullOrEmpty(invalidElement) && index > -1) {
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
        if (this.snUpperLevel && this.snUpperLevel.ulsn) {
            let params = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "ulsn":               this.snUpperLevel.ulsn,
                "ulRev":              this.snUpperLevel.ulRev,
                "screenName":         this.name
            };
            return firstValueFrom(this.tcDetailService.saveCustomElementDataForTraceableConfig(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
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
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            this.setRequiredCustomElementFieldLabelForWarning(data.textValue, key);
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            this.setRequiredCustomElementFieldLabelForWarning(data.memoText, key);
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            } else {
                                data.textMtsn = this.lookUpUIElementById[key].prevMtsn;
                            }
                            if (this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            this.setRequiredCustomElementFieldLabelForWarning(data.numberValue, key);
                            this.toleranceValidation(data.numberValue, key);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? frmtDateDetailedToDate(this.customElementData[key], true) : null;
                            this.setRequiredCustomElementFieldLabelForWarning(data.dateValue, key);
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
        let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
        let columns = this.tcDetailService.getLowerLevelGridColumns(this.vari[0], true, this.domain);

        if (this.lowerLevelView) {
            let customElementIds = this.domain.lowerLevelCustomElementIds;
            customElementIds.forEach(key => {
                let columnObj = null;
                switch (this.lookUpUIElementById[key].elementType) {
                    case 'input':
                        columnObj = {
                            "alignment":    'center',
                            "dataField":    this.lookUpUIElementById[key].elementId.toString(),
                            "caption":      this.lookUpUIElementById[key].label,
                            "allowEditing": true,
                            "visible":      true
                        };
                        break;
                    case 'number':
                        columnObj = {
                            "alignment":    'center',
                            "dataType":     'number',
                            "dataField":    this.lookUpUIElementById[key].elementId.toString(),
                            "caption":      this.lookUpUIElementById[key].label,
                            "allowEditing": true,
                            "visible":      true
                        };
                        break;
                    case 'date':
                        columnObj = {
                            "alignment":    'center',
                            "dataType":     'date',
                            "dataField":    this.lookUpUIElementById[key].elementId.toString(),
                            "caption":      this.lookUpUIElementById[key].label,
                            "allowEditing": true,
                            "visible":      true
                        };
                        break;
                    case 'dropdown':
                        columnObj = {
                            "alignment":    'center',
                            "dataField":    this.lookUpUIElementById[key].elementId.toString(),
                            "caption":      this.lookUpUIElementById[key].label,
                            "allowEditing": true,
                            "visible":      true,
                            "lookup":       {
                                "dataSource": this.lookUpUIElementById[key].dropdownselection
                            }
                        };
                        break;
                    case 'checkbox':
                        columnObj = {
                            "alignment":          'center',
                            "dataType":           'boolean',
                            "dataField":          this.lookUpUIElementById[key].elementId.toString(),
                            "caption":            this.lookUpUIElementById[key].label,
                            "allowEditing":       true,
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
                let editorOptions: any = {};
                if (!isNullOrUndefined(this.lookUpUIElementById[key].maxlength)) {
                    editorOptions.maxLength = this.lookUpUIElementById[key].maxlength;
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
        dataGrid.refresh();
    }

    getElementIdsFromView(view) {
        return lodash.filter(view, (row)=>{
            return row.isCustomElement;
        }).map(element => element.elementId);
    }

    addCustomElementDataToLowerLevelRecords() {
        let elementIds = this.domain.lowerLevelCustomElementIds;
        for (let i = 0; i < this.tcLowerLevelList.length; i++) {
            elementIds.forEach(key => {
                switch (this.lookUpUIElementById[key].elementType) {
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

    getUpdatedLowerLevelCustomElementData(lowerLevel) {
        if (!lowerLevel.customElementDataMap) {
            lowerLevel.customElementDataMap = {};
        }
        let elementIds = this.domain.lowerLevelCustomElementIds;
        elementIds.forEach(key => {
            if (!lowerLevel.customElementDataMap[key]) {
                lowerLevel.customElementDataMap[key] = {};
            }
            switch (this.lookUpUIElementById[key].elementType) {
                case 'input':
                case 'checkbox':
                case 'dropdown':
                    lowerLevel.customElementDataMap[key].textValue = lowerLevel[key];
                    break;
                case 'number':
                    lowerLevel.customElementDataMap[key].numberValue = lowerLevel[key];
                    break;
                case 'date':
                    lowerLevel.customElementDataMap[key].dateValue = frmtDateDetailedToDate(lowerLevel[key], true);
                    break;
                default:
                    break;
            }
            lowerLevel.customElementDataMap[key].screenName = this.name;
            lowerLevel.customElementDataMap[key].elementId = this.lookUpUIElementById[key].elementId;
            lowerLevel.customElementDataMap[key].guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
        });
        return lowerLevel.customElementDataMap;
    }

    setRequiredCustomElementFieldLabelForWarning(value, key) {
        if (this.lookUpUIElementById[key] &&
            this.lookUpUIElementById[key].isRequired &&
            isNullOrEmptyZeroAsNotNull(value) &&
            this.requiredCustomElementWarningMessage != null
            && !this.onlyToleranceVal) {
            let str = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD").replace("%1%", this.lookUpUIElementById[key].label);
            if (!this.requiredCustomElementWarningMessage.includes(str)) {
                this.requiredCustomElementWarningMessage += str + '\n';
            }
        }
    }

    toleranceValidation(value, key) {
        if (!this.validateToleranceLevel(value, this.lookUpUIElementById[key].tempNumMinValue, this.lookUpUIElementById[key].tempNumMaxValue) && !this.onlyRequiredVal) {
            if (this.lookUpUIElementById[key].toleranceValidation === 'P') {
                let msg = this.vari[0].PREVENT_ACCEPTABLE_TOLERANCE_MESSAGE;
                let replaceString = "for Data Segment " + this.lookUpUIElementById[key].label;
                msg = msg.replace("(%1%)", replaceString);
                if (!this.requiredCustomElementWarningMessage.includes(msg)) {
                    this.requiredCustomElementWarningMessage += msg + '\n';
                }
            } else if (this.lookUpUIElementById[key].toleranceValidation === 'M') {
                let msg = this.vari[0].WARN_ACCEPTABLE_TOLERANCE_MESSAGE;
                let replaceString = "for Data Segment " + this.lookUpUIElementById[key].label;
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

    validateCustomElementRequiredFields(onlyLowerLevel, onlyUpperLevel, onlyToleranceVal, onlyRequiredVal?:any) {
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
            for (let id in this.tcLowerLevelList) {
                for (let key in this.tcLowerLevelList[id]) {
                    this.setRequiredCustomElementFieldLabelForWarning(this.tcLowerLevelList[id][key], key);
                    if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].elementType == "number") {
                        this.toleranceValidation(this.tcLowerLevelList[id][key], key);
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

    showToleranceWarningMessages() {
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

    filterStockRoomLocationDropDownList(gtMaster) {
        if (gtMaster && gtMaster.useAssetStockLocRel === "T") {
            let params = {
                "businessUnit": gtMaster.businessUnit,
                "toolNum":      gtMaster.toolNum
            };
            this.dataService.getAssetToStockRoomLocationRelList(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        let stockRoomLocationRelationList = data.assetToStockRoomLocationList.map(row =>
                            row.location + "#" + row.gtype + "#" + row.stockRoom);
                        this.gtLocationList = this.domain.gtLocationList.filter(row =>
                            stockRoomLocationRelationList.includes(row.location + "#" + row.gtype + "#" + row.stockRoom));
                        if (this.gtLocationList.length === 1) {
                            this.shelfLifeUpdateModalData.stockRoomLocation = this.gtLocationList[0].location;
                        } else {
                            this.shelfLifeUpdateModalData.stockRoomLocation = null;
                        }
                        this.gtLocationList.unshift({});
                    }
                });
        } else if (gtMaster) {
            this.gtLocationList = this.domain.gtLocationList.filter(row => row.gtype == gtMaster.gtype && row.stockRoom == gtMaster.stockRoom);
            this.gtLocationList.unshift({});
            this.shelfLifeUpdateModalData.stockRoomLocation = null;
        } else {
            this.gtLocationList = [];
            this.shelfLifeUpdateModalData.stockRoomLocation = null;
        }
    }

    reactivateTc() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TRACEABLE_CONFIGURATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.newTcRecord = angular.copy(this.snUpperLevel);
                    this.newTcRecord.reactivating = true;
                    this.getItemMasterRecordData(false, true);
                }
            });
    }

    clearQaConfirmedFields(row) {
        row.qaConfirmed = 'F';
        row.whoQaConfirmed = null;
        row.dateQaConfirmed = null;
        this.domain.isRowUpdated = true;
    }

    checkAndClearQaConfirmedFields(row) {
        if (row.qaConfirmed === 'T' && !this.confirmRowButtonClicked) {
            this.clearQaConfirmedFields(row);
        }
    }

    partNumberValueChanged(e,options){

        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value ? e.value.toUpperCase() : '');
        let params = {
            "partNumber":   e.value,
            "businessUnit": DmTypeHistoryModule.userData.businessUnit
        };
        this.tcDetailService.getPartData(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                //angular.element('#warningMessageTcDetail').modal('show');
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                console.log(data.message);
            } else {
                if (data.itemMaster) {
                    options.data.partDesc = data.itemMaster.partDesc;
                    options.data.partCriticality = data.itemMaster.partCriticalityCode;
                    options.data.externallyManaged = data.itemMaster.externallyManaged;
                    options.data.traceByTraceCode = data.itemMaster.traceByTraceCode;
                    options.data.traceByLotCode = data.itemMaster.traceByLotCode;
                    options.data.traceByHeatCode = data.itemMaster.traceByHeatCode;
                    options.data.traceByDateCode = data.itemMaster.traceByDateCode;
                    options.data.traceBySerialNumber = data.itemMaster.traceBySerialNumber;
                    options.data.traceByWorkOrder = data.itemMaster.traceByWorkOrder;
                    options.data.traceByShelfLife = data.itemMaster.traceByShelfLife;
                    options.data.traceByUid = data.itemMaster.traceByUid;
                    options.data.traceByReceiverNumber = data.itemMaster.traceByReceiverNumber;
                    options.data.traceByInventoryItemNumber = data.itemMaster.traceByInventoryItemNumber;
                    options.data.tcmOverConsumptionValid = data.itemMaster.tcmOverConsumptionValid;
                    options.data.temperatureControlledItem = data.itemMaster.temperatureControlledItem;
                    options.data.suppressMatAllocToHost = data.itemMaster.suppressMatAllocToHost;
                    options.data.treatInventoryAsSingleItem = data.itemMaster.treatInventoryAsSingleItem;
                    options.data.lifeCycleDuration = data.itemMaster.lifeCycleDuration;
                    // let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
                    // let i = dataGrid.getRowIndexByKey(options.key );
                    // dataGrid.cellValue( i, "partDesc", data.itemMaster.partDesc );
                    // dataGrid.cellValue( i, "partCriticality", data.itemMaster.partCriticalityCode );
                    // dataGrid.cellValue( i, "traceByTraceCode", data.itemMaster.traceByTraceCode );
                    // dataGrid.cellValue( i, "traceByLotCode", data.itemMaster.traceByLotCode );
                    // dataGrid.cellValue( i, "traceByHeatCode", data.itemMaster.traceByHeatCode );
                    // dataGrid.cellValue( i, "traceByDateCode", data.itemMaster.traceByDateCode );
                    // dataGrid.cellValue( i, "traceBySerialNumber", data.itemMaster.traceBySerialNumber );
                    // dataGrid.cellValue( i, "traceByWorkOrder", data.itemMaster.traceByWorkOrder );
                    // dataGrid.cellValue( i, "traceByShelfLife", data.itemMaster.traceByShelfLife );
                    // dataGrid.cellValue( i, "traceByUid", data.itemMaster.traceByUid );
                    // dataGrid.cellValue( i, "traceByReceiverNumber", data.itemMaster.traceByReceiverNumber );
                    // dataGrid.cellValue( i, "traceByInventoryItemNumber", data.itemMaster.traceByInventoryItemNumber );
                }
            }
        });
        this.getWorkOrderForPNSN(e.value, options.row.data.llSerialNumber, options.rowIndex);
    }

    partNumberFocusOut(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
    }

    serialNumberValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    lotCodeValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    heatCodeValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    dateCodeValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    traceCodeValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    inventoryItemNumberValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    containerValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    shelfLifeExpirationValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    workOrderValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.currentLowerRecord.workOrder = (e.value ? e.value : '');
    }

    workOrderFocusOut(){
        this.checkAndClearQaConfirmedFields(options.data);
    }

    receiverNumberValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    storedUidValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }

    shelfLifeWipExpirationValueChanged(e, options){
        this.checkAndClearQaConfirmedFields(options.data);
        options.setValue(e.value);
    }


}


