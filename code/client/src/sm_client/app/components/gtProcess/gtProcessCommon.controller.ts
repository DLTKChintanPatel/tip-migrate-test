
import { StateParams, UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import $log from 'hlog';
import { GetAssetStatusListRequestDTO } from '../../common/dataservice/dto/getAssetStatusListRequestDTO.model';
import { GtTypeGetRequestDTO } from '../../common/dataservice/dto/gtTypeGetRequestDTO.model';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import BaseComponentController from '../baseComponent.controller';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../common/enums-angular';
import { GtProcessService } from './gtProcess.service';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { SaveUpdateGtProcessRequestDTO } from '../../common/dataservice/dto/saveUpdateGtProcessRequestDTO.model';
import { GtProcessRequestDTO } from '../../common/dataservice/dto/gtProcessRequestDTO.model';
import { GtPreventMaintenanceRequestDTO } from '../../common/dataservice/dto/gtPreventMaintenanceRequestDTO.model';
import { map } from 'rxjs/operators';
import { pwAdminRequestDTO } from '../../common/dataservice/dto/pwAdminRequestDTO.model';
import { GtReverseRequestDTO } from '../../common/dataservice/dto/gtReverseRequestDTO.model';
import { ViewChild } from '@angular/core';
import { TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { firstValueFrom } from '../../utils/observableUtils';
import { GtProcessDomain } from './gtProcess.domain';
import { DownloadAttachmentHttpParams } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { NotificationService } from '../../common/notification/notification.service';
import { GtPreventMaintenance } from '../../common/dataservice/domain/gtPreventMaintenance.model';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { TipGridConfig } from '../tipBasicComponents/grid/grid.types';
import { Subscription } from 'rxjs';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RecordLockingRequestDTO } from '../../common/dataservice/dto/recordLockingRequestDTO.model';
import { GtProcessReportRequestDTO } from '../../common/dataservice/dto/gtProcessReportRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';
import { dateToFrmtDate } from '../../utils/dateUtils';
import { isNullOrEmpty, isNullOrUndefined } from '../../utils/objectUtils';

 
type PmType = {
    id?: string; name?: string; selected?: boolean;available?: boolean;alreadyStarted?: boolean
};

export class GtProcessCommonController extends BaseComponentController {
    domain: GtProcessDomain;
    procedureCodeGridContainer: string;
    calibrationTypeList: { id: string; name: string; }[];
    defaultPmType: PmType;
    temperature: number;
    humidity: number;
    allPreventMaintenanceData: GtPreventMaintenance[];
    procedureCodeList: GtPreventMaintenance[];
    pmTypeList: PmType[];
    messageDialogBoxService: MessageDialogBoxService;
    isInit: boolean;
    assetNumber: string;
    dynamicPrefixType: { id: string; name: string; };
    initModalLabel: string;
    typeLabel: string;
    procedureListGridConfig: TipGridConfig<GtPreventMaintenance>;
    enableInitOk: boolean;
    processReport: any = {};
    gtPreviewCritGridContainer: string;
    gtPreviewCritGridConfig:  TipGridConfig<any>;
    gtInspectMessage: string;
    gtProcessYesNoMessage: string;
    ynSelect: string;
    detailedMeasurementDisable: boolean;
    stateParams: StateParams;
    recordLockIsProcessing: boolean = false;
    
    self: GtProcessCommonController;
    downloadParams: DownloadAttachmentHttpParams;
    procedureCodeGridGenericName: string;
    procedureCodeGridGridHelper: GridHelper;
    gtPreviewCritGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    procedureListGridComponent: GridComponent;
 
    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, tipSharedService: TipSharedService,public gtProcessService: GtProcessService,gtProcessDomain : GtProcessDomain,public notificationService: NotificationService) {
        super(name, angularDataService, uiRouter, null, tipSharedService);
        this.domain = gtProcessDomain;
    }

    onInit() : void {
        super.onInit();
        
        if (isNullOrEmpty(this.domain.gtData.gtype) || this.userData.gtData.gtTypeChanged) {
            this.domain.gtData.gtype = this.userData.gtData.gtype;
            this.domain.gtData.stockroom = this.userData.gtData.stockRoom;
            this.userData.gtData.gtTypeChanged = false;
        }
        this.name = "gtProcess";
        this.domain.allAttachmentBarSettings = [];
        this.procedureCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_CODE_LIST_GRID_CONTAINER;
        this.procedureCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_CODE_LIST_GENERIC_NAME;
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;
        if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        if (this.domain.accessType == "E") {
            this.domain.viewOnlyUser = false;
        } else {
            this.domain.viewOnlyUser = true;
        }

        this.getNcPwadmin();
        this.activate();
    }

    init() : void {
        this.calibrationTypeList = [
            { "id": 'I', "name": this.vari[0].INSPECTION_CALIBRATION },
            { "id": 'N', "name": this.vari[0].NEW_ARTICLE },
        ];
        this.resetPmTypeList();
        this.defaultPmType = null;
        this.temperature = null;
        this.humidity = null;
        this.allPreventMaintenanceData = [];
        this.procedureCodeList = [];
        this.dynamicPrefixType = {"name": "","id": ""};
    }

    resetPmTypeList() : void {
        this.pmTypeList = [
            { "id": 'newArticle', "name": 'New Article' },
            { "id": 'semiAnnual', "name": 'Semi-Annual' },
            { "id": 'weekly', "name": 'Weekly' },
            { "id": 'annual', "name": 'Annual' },
            { "id": 'monthly', "name": 'Monthly' },
            { "id": 'uses', "name": 'Uses' },
            { "id": 'quarterly', "name": 'Quarterly' },
            { "id": 'interval', "name": 'Interval' }
        ];
    }

    activate() : void {
        super.activate();
        this.init();
        this.getGtType();
        this.getToolStatusList();
    }

    getGtType() : Subscription {
        if (this.domain.gtData && this.domain.gtData.gtype) {
            let params : GtTypeGetRequestDTO = {
                "gtType":       this.domain.gtData.gtype,
                "businessUnit": this.userData.businessUnit
            };
            return this.gtProcessService.getGtType(params).subscribe(data => {
                data = lodash.cloneDeep(data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.gtType = data.gtType;
                    this.domain.criteriaTabName = this.domain.gtType && this.domain.gtType.calScreenDesc
                        ?  (this.domain.gtType.calScreenDesc + " " + this.vari[0].CRITERIA) : this.vari[0].TOOL_CRITERIA;
                    this.domain.resultTabName = this.domain.gtType && this.domain.gtType.calScreenDesc
                        ?  (this.domain.gtType.calScreenDesc + " " + this.vari[0].RESULTS) : this.vari[0].CALIBRATION_RESULTS;
                }
            });
        }
    }

    getToolStatusList() : void {
        if (!this.domain.statusList || this.domain.statusList.length == 0) {
            let params : GetAssetStatusListRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.gtProcessService.getAssetStatusList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.statusList = data.statusList || [];
                    if (this.domain.statusList && this.domain.statusList.length) {
                        this.domain.statusList.sort((a, b) => (a.gtStatusCode > b.gtStatusCode) ? 1 : -1);
                        this.domain.listOfPreventStatusCode = this.domain.statusList.filter(row =>  row.preventCalib == 'T').map(ele => ele.gtStatusCode);
                    }
                }
            });
        }
    }

    canInitiate() : boolean {
        return (this.domain && this.domain.gtSelectRow && this.domain.gtSelectRow.toolNum && this.domain.gtSelectRow.inspStatus == 'W' && !this.domain.viewOnlyUser);
    }

    initiate() : void {
        this.init();
        this.isInit = true;
        this.assetNumber = this.domain.gtSelectRow.toolNum;
        if (this.domain.processChoice == 'C') { //Calibration
            if (this.checkIfCalibrationAllowed()) {
                this.dynamicPrefixType = this.calibrationTypeList.find(x => x.id === 'I');
                this.initModalLabel = this.vari[0].SET_DYNAMIC_PARAMETERS.replace( "%1%", this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc : "" );
                this.typeLabel = (this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc + " " : "") + this.vari[0].TYPE;
                showModal('#initCalModal');
            }
        } else { //PM
            this.defaultPmType = this.pmTypeList.find(x => x.name === this.domain.gtSelectRow.pmType);
            this.procedureListGridConfig = this.getProcedureListGridConfigs();
            this.getMasterPreventiveMaintenance().then(data => {
                //Prepare the procedure code list
                this.procedureCodeList = this.allPreventMaintenanceData.filter(item => item.pmStatus == 'N');
                this.enableDisablePmType();
            });
            showModal('#initPmModal');
        }
    }

    checkIfCalibrationAllowed() : boolean{
        let gtTypeCalibParam = this.domain.gtType.manageCalibByStatus;
        let gtStatusIn = [ 'IE', 'IS', 'IC' ];
        if (gtTypeCalibParam == "N" || !gtTypeCalibParam) {
            return true;
        } else if (gtTypeCalibParam == "I" && !gtStatusIn.includes(this.domain.gtSelectRow.gtStatusCode)) {
            let warning = this.vari[0].CANNOT_PERFORM_CALIBRATION_NOT_IN_STATUS;
            this.messageDialogBoxService.show(warning, MESSAGE_DIALOG_BOX.OK);
            return false;
        }  else if (gtTypeCalibParam == "P" && this.domain.listOfPreventStatusCode.includes(this.domain.gtSelectRow.gtStatusCode)) {
            let warning = this.vari[0].CANNOT_PERFORM_CALIBRATION_FOR_PREVENT_STATUS;
            this.messageDialogBoxService.show(warning.replace("%1%", this.domain.gtSelectRow.gtStatusCode), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    initOkClick() : void {
        let params : SaveUpdateGtProcessRequestDTO = {
            "isInit":       this.isInit,
            "businessUnit": this.userData.businessUnit,
            "assetNumber":  this.assetNumber,
            "processInit":  {
                "calType":     this.domain.processChoice,
                "temperature": this.temperature,
                "humidity":    this.humidity,
            }
        };
        if (this.domain.processChoice == 'C') { //Calibration
            hideModal('#initCalModal');
            params.processInit.toolsType = this.dynamicPrefixType.id;
            if (!this.isInit) {
                this.runPreviewCrit(params);
                return;
            }
        } else {
            hideModal('#initPmModal');
            let dataGrid: dxDataGrid = this.procedureListGridComponent.getGridInstance();
            params.processInit.prevMaintenanceList = dataGrid ? dataGrid.getSelectedRowsData() : [];
            for (let i = 0; i < this.pmTypeList.length; i++) {
                params.processInit[this.pmTypeList[i].id] = this.pmTypeList[i].selected;
            }
        }
        let self = this;
        this.gtProcessService.saveUpdateGtProcess(params).subscribe( data => {
            $log.info("saveUpdateGtProcess: ", data);
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.warning && data.warning.length > 0) {
                    let warnings = [];
                    for (let warning of data.warning) {
                        if (warning && warning.includes("STD_TOOL_INVALID_FAILED=")) {
                            warnings.push(this.formatFailedValidation(warning, this.vari[0].FOLLOWING_TOOLS_ARE_INVALID_PLEASE_ENTER_VALID_TOOL_NUM));
                        } else if (warning && warning.includes("STD_TOOL_DUE_DATE_FAILED=")) {
                            warnings.push(this.formatFailedValidation(warning, this.vari[0].STD_TOOL_OVERDUEW_OR_ASSET_STATUS_MARKED_PREVENT_USAGE));
                        }
                    }
                    this.messageDialogBoxService.show(warnings.join("\n"), MESSAGE_DIALOG_BOX.OK);
                }
                self.domain.toolCriteria = data.toolCriteria;
                self.domain.selectedGtProcessData = data;
                self.domain.gtCalRecord = data.gtCalRecord;
                
                self.domain.setToolCriteria(data.toolCriteria);
                this.domain.gtSelectRow.inspStatus = "S";
                this.domain.gtSelectRow.gtsn = data.gtCalRecord.gtsn;
                
                // Set PM-specific fields for PM records
                if (this.domain.processChoice === 'P') {
                    this.domain.gtSelectRow.pmStatus = "S";
                }
                
                // Update gridStateInfo.pageData to keep it synchronized with the updated record
                if (this.domain.gridStateInfo?.pageData && !isNullOrUndefined(this.domain.gridStateInfo.currentPageIndex)) {
                    const currentPageData = this.domain.gridStateInfo.pageData.get(this.domain.gridStateInfo.currentPageIndex);
                    if (currentPageData && this.domain.currentGtRecordIndex !== undefined && this.domain.currentGtRecordIndex < currentPageData.length) {
                        currentPageData[this.domain.currentGtRecordIndex] = this.domain.gtSelectRow;
                    }
                }
                
                // Update allSelectedRows to keep status in sync
                // CRITICAL FIX: Use query context to determine OLD key format instead of NEW record state
                const identifierKey = this.getKeyBasedOnCurrentQueryContext();
                console.log('DEBUG_INITIATION_FIX: About to update allSelectedRows with:');
                console.log('DEBUG_INITIATION_FIX: - Record state:', {
                    toolNum: this.domain.gtSelectRow.toolNum,
                    gtsn: this.domain.gtSelectRow.gtsn,
                    inspStatus: this.domain.gtSelectRow.inspStatus,
                    pmStatus: this.domain.gtSelectRow.pmStatus,
                    pmType: this.domain.gtSelectRow.pmType
                });
                console.log('DEBUG_INITIATION_FIX: - Using query context key:', identifierKey);
               console.log('DEBUG_INITIATION_FIX: - Current query keyExpr should be:', this.getDynamicKeyConfiguration());
                this.updateAllSelectedRowsStatus(identifierKey, this.domain.gtSelectRow);
                
                // if (data.toolCriteria.length > 0) {
                //     this.reloadData(data.toolCriteria[0]);
                // }
                this.domain.dispatchEvent('GT_PROCESS_CHANGED');
                if (this.isInit) {
                    this.isInit = false;
                    this.navigateToState('app.gtprocess.gtprocesstoolcriteria', {}, true);
                }
            }
        });
    }

    formatFailedValidation(message: string , warningLangValue: string ) : string {
        let failedValueString = message.split("=")[1];
        let errorMessage = "";
        errorMessage = warningLangValue;
        errorMessage = errorMessage.replace("%1%", failedValueString);
        return errorMessage;
    }

    // reloadData(crit) {
    //     let self = this;
    //     let request : GtProcessRequestDTO = {
    //         "businessUnit": self.userData.businessUnit,
    //         "gtsn":         crit.gtsn,
    //     };
    //     this.gtProcessService.getgtProcessData(request)
    //         .subscribe(data => {
    //             if ( data.message ) {
    //                 this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 self.domain.selectedGtProcessData = data;
    //                 self.domain.gtCalRecord = data.gtCalRecord;
    //                 self.domain.setToolCriteria(data.toolCriteria);
    //                 self.domain.setOperationStatusList(data.operationStatusList);
    //                 self.domain.gtToolUsageData = data.gtToolUsage == null ? [] : data.gtToolUsage;
    //                 self.domain.gtCritRequiredTools = data.requiredTools == null ? [] : data.requiredTools;
    //                 this.domain.gtSelectRow.inspStatus = "S";
    //                 this.domain.gtSelectRow.gtsn = crit.gtsn;
    //                 //this.navigateToState('app.gtprocess.gtprocessident');
    //                 this.navigateToState('app.gtprocess.gtprocesstoolcriteria', null, true);
    //             }
    //         });
    // }

    getProcedureListGridConfigs () : TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessService.getProcedureListGridColumns( this.vari[0] );
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            let selectedKeys = e.selectedRowKeys;
            let pmTypesToBeCheckedSet = new Set(selectedKeys.map(item => item.pmType));
            let pmTypesToBeChecked = [ ...pmTypesToBeCheckedSet ];
            this.checkPmTypes(pmTypesToBeChecked);
        };
        gridConfig.height = 260;
        return gridConfig;
    }

    enableDisablePmType() : void {
        for (let i = 0; i < this.allPreventMaintenanceData.length; i++) {
            for (let j = 0; j < this.pmTypeList.length; j++) {
                if (this.pmTypeList[j].name == this.allPreventMaintenanceData[i].pmType && (this.allPreventMaintenanceData[i].pmStatus == 'N' || this.allPreventMaintenanceData[i].pmStatus == 'C')) {
                    this.pmTypeList[j].available = true;
                } else if (this.pmTypeList[j].name == this.allPreventMaintenanceData[i].pmType && this.allPreventMaintenanceData[i].pmStatus == 'S') {
                    this.pmTypeList[j].alreadyStarted = true;
                }
            }
        }
        for (let i = 0; i < this.pmTypeList.length; i++) {
            if (this.pmTypeList[i].name == this.defaultPmType.name) {
                this.pmTypeList[i].selected = true;
            }
        }
        this.changeSelectionForInitGird();
    }

    performAllPmDue() : void {
        for (let i = 0; i < this.pmTypeList.length; i++) {
            if (this.pmTypeList[i].available) {
                this.pmTypeList[i].selected = true;
            }
        }
        this.changeSelectionForInitGird();
    }

    resetToSelectedPm() : void {
        this.resetPmTypeList();
        this.enableDisablePmType();
    }

    changeSelectionForInitGird() : void {
        let selectedRowsInInitModal = [];
        let hasCheckedPmType = false;
        this.pmTypeList.forEach(pmType => {
            if (pmType.selected) {
                let matchedPMs = this.allPreventMaintenanceData.filter(item => item.pmType == pmType.name);
                selectedRowsInInitModal.push(...matchedPMs);
            }
            hasCheckedPmType = hasCheckedPmType || pmType.selected;
        });
        this.enableInitOk = hasCheckedPmType;
        let dataGrid: dxDataGrid = this.procedureListGridComponent.getGridInstance();
        if (dataGrid) {
            dataGrid.selectRows(selectedRowsInInitModal, false);
        }
    }

    checkPmTypes(pmTypesToBeChecked) {
        this.pmTypeList.forEach(pmType => {
            let found = pmTypesToBeChecked.find(item => item == pmType.name);
            pmType.selected = found ? true : false;
        });
        this.changeSelectionForInitGird();
    }

    getMasterPreventiveMaintenance() : Promise<void> {
        let params : GtPreventMaintenanceRequestDTO = {
            "toolNum":      this.domain.gtSelectRow.toolNum,
            "businessUnit": this.domain.gtSelectRow.businessUnit
        };
        return firstValueFrom(this.gtProcessService.getgtMasterPreventiveMaintenance(params))
            .then(data=>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.allPreventMaintenanceData = data.gtPreventMaintenanceList;
                }
            });
    }

    cancelData() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBar).then(() => {
            if (this.domain.newRecord) {
                if (this.domain.gtSelectRow) {
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('CANCEL_DATA');
                } else {
                    this.domain.saveCancel();
                    this.navigateToState('app.gtprocess.gtprocesslist');
                }
            } else {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_DATA');
            }
            if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                this.unlockRecord(this.domain.gtSelectRow.gtsn);
            }
        });
    }

    subscribeRecordLockUpdate(gtRecord: any): void {
        //GT process is implemented differently than other module.
        if (this.notificationService) {
            if (gtRecord && gtRecord.gtsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("GT" + gtRecord.gtsn + this.userData.businessUnit, this);
            }
            this.manageSubscription("GT" + gtRecord.gtsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
        }
    }

    triggerSave() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBar).then(() => {
            this.domain.dispatchEvent('SAVE_DATA');
        });
    }

    saveGtProcessDataToDb() {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("gtprocess.gtprocesspmresults") || this.tipSharedService.stateInfoService.getCurrentState().includes("gtprocess.gtprocesscaliresults")) {
            this.domain.dispatchEvent('SAVE_DATA');
        } else {
            if (this.domain.recordEdited && this.domain.gtSelectRow.toolNum) {
                let gtProcessParams : SaveUpdateGtProcessRequestDTO = {};
                gtProcessParams.businessUnit = this.domain.gtSelectRow.businessUnit;
                gtProcessParams.gtCalRecord = this.domain.gtProcessIdent;
                gtProcessParams.gtCalRecord.calDueDate = dateToFrmtDate(gtProcessParams.gtCalRecord.calDueDate);
                gtProcessParams.assetNumber = this.domain.gtSelectRow.toolNum;
                this.gtProcessService.saveUpdateGtProcess(gtProcessParams).subscribe(data => {
                    $log.info("saveUpdateGtProcess: ", data);
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.toolCriteria) {
                            this.domain.toolCriteria = data.toolCriteria;
                        } else if (data.gtCalRecord) {
                            this.domain.gtCalRecord = data.gtCalRecord;
                            
                        }
                        this.domain.recordEdited = false;
                        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                            this.unlockRecord(this.domain.gtSelectRow.gtsn);
                        }
                    }
                });
            }
        }
    }

    navigateToState(stateName, params?, reloadPage?) {
        if (reloadPage) {
            this.uiRouter.stateService.go(stateName,params,{ "reload": stateName });
        } else {
            this.uiRouter.stateService.go(stateName,params);
        }
    }

    getNcPwadmin() {
        if (this.objectIsEmpty(this.domain.ncPwadmin)) {
            let params : pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.getNcPwAdmin(params).pipe(
                map(response => response.body)
                ).subscribe(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.ncPwadmin = data.ncPwAdmin;
                }
            });
        }
    }

    getPreviewCrit() {
        if (!this.objectIsEmpty(this.domain.gtSelectRow)) {
            if (this.domain.processChoice == 'C') { //Calibration
                this.isInit = false;
                this.assetNumber = this.domain.gtSelectRow.toolNum;
                this.dynamicPrefixType = this.calibrationTypeList.find(x => x.id === 'I');
                this.initModalLabel = this.vari[0].SET_DYNAMIC_PARAMETERS.replace( "%1%", this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc : "" );
                this.typeLabel = (this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc + " " : "") + this.vari[0].TYPE;
                showModal('#initCalModal');
            } else {
                this.runPreviewCrit();
            }
        }
    }

    runPreviewCrit(iobj?) {
        this.processReport = {
            'reportOption':                           'currentToolNumber',
            'measurements':                           'printWithCriteria',
            'includeDetailedMeasurement':             false,
            'includeInspectionCriteria':              true,
            'includeImageOnHeader':                   true,
            'printRelatedAttachments':                false,
            'showSqlQueryOnReport':                   false,
            'printResGrpBoxBeforeInspectionCriteria': false,
            'calType':                                this.domain.processChoice,
            'previewCriteria':                        true,
            'toolsType':                              iobj ? iobj.processInit.toolsType : null
        };
        this.downloadReport();
    }

    IsCritSelected() {
        if (!this.objectIsEmpty(this.domain.gtSelectRow)) {
            return true;
        } else {
            return false;
        }
    }

    getGtPreviewCritGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = self.gtProcessService.getGtCriteriaColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;
        gridConfig.width = "100%";
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid: dxDataGrid = e.component;
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows(self.domain.gtPreviewCriteria[0], false);
            }
        };

        return gridConfig;
    }

    openPreviewCriteriaModal() {
        if (this.domain.gtSelectRow.inspStatus == 'W') {
            this.gtPreviewCritGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_PREVIEW_CRIT_GRID_CONTAINER;
            this.gtPreviewCritGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_PREVIEW_CRIT_GRID_GENERIC_NAME;
            this.gtPreviewCritGridConfig = this.getGtPreviewCritGridConfig(this);
            this.getPreviewCrit();
        } else {
            this.gtInspectMessage = this.vari[0].ONLY_WAITING_INSP_PREVIEW_WARRING;
            this.messageDialogBoxService.show(this.getVariMessage(this.gtInspectMessage), MESSAGE_DIALOG_BOX.OK);
        }
    }

    allowPrevGT() {
        if (this.domain.recordEdited) {
            return false;
        }else{
            return true;
        }   
    }

    allowNextGT() {
        if (this.domain.recordEdited) {
            return false;
        }
        else{
            return true;
        }
    }

    //navigation
    prevGT() {
        if (this.domain.currentGtGridResults && this.domain.currentGtGridResults.length > 1 && this.domain.currentGtRecordIndex > 0) {
            this.domain.currentGtRecordIndex--;
            this.changeRecord();
        }
    }

    nextGT() {
        if (this.domain.currentGtGridResults && this.domain.currentGtGridResults.length > 1 && this.domain.currentGtRecordIndex < this.domain.currentGtGridResults.length - 1) {
            this.domain.currentGtRecordIndex++;
            this.changeRecord();
        }
    }

    firstGT() {
        if (this.domain.currentGtGridResults && this.domain.currentGtGridResults.length > 1) {
            this.domain.currentGtRecordIndex = 0;
            this.changeRecord();
        }
    }

    lastGT() {
        if (this.domain.currentGtGridResults && this.domain.currentGtGridResults.length > 1) {
            this.domain.currentGtRecordIndex = this.domain.currentGtGridResults.length - 1;
            this.changeRecord();
        }
    }

    unlockRecord ( gtsn, cleanup?, hideLoadPanel? ) {
        if (gtsn != 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       gtsn,
                "moduleCode":   "GT"
            };
            this.tipSharedService.angularDataService.unLockRecord( params, cleanup).subscribe();
            this.updateLockStatus(0, false);
        }
    }

    lockRecord( lockSn ): void {
        if(this.domain.lockedSn != lockSn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            this.lockGtRecord(lockSn).then(() => {
                this.recordLockIsProcessing = false;
            })
        }
    }

    lockGtRecord ( lockSn ): Promise<void> {
        if (lockSn) {
            let params : RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "GT"
            };
            return firstValueFrom(this.gtProcessService.lockGtRecord(params)).then( result => {
                if (result && result && result.lockStatus) {
                    if (result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.lockStatus);
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("GT", lockSn,{updateMethod: null, messageDialogBoxService: this.messageDialogBoxService});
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

    checkRecordLockStatus(lockSn: any): Promise<any> {
        let previouslock = (lodash.cloneDeep(this.domain.lockedByOther) || this.domain.wasRecordLockbyOther) ? true : false;
        this.domain.lockedByOther = false;
        this.domain.wasRecordLockbyOther = false;
        this.domain.recordLockStatusMessage = "";
        let params : RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "GT"
        };
        return firstValueFrom(this.tipSharedService.angularDataService.recordLockStatus(params).pipe(
            map(response => response.body)
            )).then( result => {
            if (result && result) {
                if ( result.isLocked && result.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result);
                    this.updateLockStatus(0, true);
                } else if ( result.isLocked && result.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result);
                    if (result.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("GT", lockSn,{updateMethod: null, messageDialogBoxService: this.messageDialogBoxService}).then(() => {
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
                    if(previouslock) {
                        this.refreshSelectedRecord();
                    }
                    this.updateLockStatus(0, false);
                }
                return result;
            }

            return null;
        });
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther = true;
            this.tipSharedService.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "GT", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.clearRecordChanged()
            });
        }
    }

    clearRecordChanged() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    reverseGT() {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.inspStatus) {
            if (this.domain.gtSelectRow.inspStatus == "C") {
                this.gtInspectMessage = this.vari[0].COMPLETED_CALIBRATION_REVERSE_WARN;
                this.messageDialogBoxService.show(this.gtInspectMessage, MESSAGE_DIALOG_BOX.OK);
                return;
            } else if (this.domain.gtSelectRow.inspStatus == "S") {
                if (this.domain.gtSelectRow.ncsn) {
                    this.gtInspectMessage = this.vari[0].LINKED_NC_REVERSE_WARN;
                    this.messageDialogBoxService.show(this.gtInspectMessage, MESSAGE_DIALOG_BOX.OK);
                    return;
                } else if (this.domain.gtSelectRow.ncsn == null || this.domain.gtSelectRow.ncsn == 0) {
                    this.gtProcessYesNoMessage = this.vari[0].REVERSE_CALIBRATION_TO_W_WARNING;
                    this.ynSelect = "statusSToWWarn";
                    this.messageDialogBoxService.show(this.gtProcessYesNoMessage, MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            this.clickWarningYes();
                        } else {
                            this.clickWarningNo();
                        }
                    });
                    return;
                }
            }
        }
    }

    clickWarningYes () {
        switch ( this.ynSelect ) {
            case "statusSToWWarn":
                this.statusChange("W");
                break;
            default: {
                var self = this;
                break;
            }
        }
        this.ynSelect = "";
    }

    clickWarningNo () {
        switch ( this.ynSelect ) {
            case "statusSToWWarn":
                break;
            default:
                //this.doFocus();
                break;
        }
        this.ynSelect = "";
    }

    statusChange(gtStatusChange) {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn) {
            let params : GtReverseRequestDTO = {
                "gtRecordNewStatus": gtStatusChange,
                "calType":           this.domain.currentProcessChoice,
                "gtsn":              this.domain.gtSelectRow.gtsn,
                "toolNum":           this.domain.gtSelectRow.toolNum,
                "businessUnit":      this.domain.gtSelectRow.businessUnit
            };
            this.gtProcessService.reverseCalibrationRecord(params).subscribe(data =>{
                if (data.message) {
                    this.gtInspectMessage = data.message;
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.tipSharedService.stateInfoService.getCurrentState().includes("app.gtprocess")) {
                        let gtsn = lodash.cloneDeep(this.domain.gtSelectRow.gtsn);
                        this.domain.gtProcessListGridData = this.domain.gtProcessListGridData.filter(element => element.gtsn != gtsn);
                        
                        // Update allSelectedRows with reverted status (W) without modifying gtSelectRow
                        // gtSelectRow will be refreshed by the reload anyway
                        const revertedRecord = { ...this.domain.gtSelectRow, inspStatus: "W", gtsn: null };
                        
                        // Clear PM-specific fields for PM records
                        if (this.domain.processChoice === 'P') {
                            revertedRecord.pmStatus = "W";
                        }
                        
                        // Use query context key instead of generateCurrentRecordKey to find record with OLD key
                        const identifierKey = this.getKeyBasedOnCurrentQueryContext();
                        console.log('DEBUG_INITIATION_FIX: Revert - Using query context key:', identifierKey);
                        this.updateAllSelectedRowsStatus(identifierKey, revertedRecord);
                        
                        // this.domain.gtSelectRow.inspStatus = "W";
                        // this.domain.gtSelectRow.gtsn = "";
                        this.uiRouter.stateService.go( "app.gtprocess.gtprocesslist", {},  { "reload": 'app.gtprocess.gtprocesslist' } );
                    }
                }
            });
        }
    }

    changeRecord() {
        let self = this;
        this.domain.gtSelectRow = this.domain.currentGtGridResults[this.domain.currentGtRecordIndex];

        let request : GtProcessRequestDTO = {
            "businessUnit": self.userData.businessUnit,
            "gtsn":         this.domain.gtSelectRow.gtsn,
        };
        this.gtProcessService.getgtProcessData(request)
            .subscribe(data => {
                $log.info("changeRecord getgtProcessData: ", data);
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.selectedGtProcessData = data;
                    self.domain.gtCalRecord = data.gtCalRecord;
                    self.domain.gtToolUsageData = data.gtToolUsage == null ? [] : data.gtToolUsage;
                    self.domain.gtCritRequiredTools = data.requiredTools == null ? [] : data.requiredTools;
                    //self.domain.toolCriteria = data.toolCriteria;
                    self.domain.setToolCriteria(data.toolCriteria);
                    self.domain.setOperationStatusList(data.operationStatusList);
                    // super.setHeaderInfo(data.ncRecord, this.parentScope);
                    self.domain.dispatchEvent('GT_PROCESS_CHANGED');
                }
            });
    }

    loadGtProcessData(): void {
        let self = this;
        
        // Clear cached data to ensure fresh load
        this.domain.selectedGtProcessData = null;
        this.domain.gtCalRecord = null;
        
        if (this.domain.gtSelectRow) {
            // Initialize gtProcessIdent for identification tab
            this.initializeGtProcessIdent();
            
            // Only make server call if we have a gtsn (records in "Waiting Calibration" state don't have gtsn yet)
            if (this.domain.gtSelectRow.gtsn) {
                let request: GtProcessRequestDTO = {
                    businessUnit: this.userData.businessUnit,
                    gtsn: this.domain.gtSelectRow.gtsn
                };
                
                this.gtProcessService.getgtProcessData(request)
                    .subscribe(data => {
                        $log.info("loadGtProcessData getgtProcessData: ", data);
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                        } else {
                            // Store the detailed data in domain for use by other components
                            self.domain.selectedGtProcessData = data;
                            if (!lodash.isEmpty(data.gtCalRecord)) {
                                self.domain.gtCalRecord = data.gtCalRecord;
                                self.domain.gtCalRecord.businessUnit = self.userData.businessUnit;
                            }
                            self.domain.setToolCriteria(data.toolCriteria);
                            self.domain.setOperationStatusList(data.operationStatusList);
                            self.domain.gtToolUsageData = lodash.isEmpty(data.gtToolUsage) ? [] : data.gtToolUsage;
                            self.domain.gtCritRequiredTools = lodash.isEmpty(data.requiredTools) ? [] : data.requiredTools;
                            
                            // Re-initialize gtProcessIdent with the detailed data
                            self.initializeGtProcessIdent();
                            
                            // Dispatch event to notify all tab components
                            self.domain.dispatchEvent('GT_PROCESS_CHANGED');
                        }
                    });
            } else {
                // For records without gtsn (Waiting Calibration), clear data and dispatch event
                self.domain.setToolCriteria([]); // Clear tool criteria for records without gtsn
                self.domain.setOperationStatusList([]); // Clear operation status options
                self.domain.gtToolUsageData = []; // Clear tool usage data
                self.domain.gtCritRequiredTools = []; // Clear required tools data
                self.domain.dispatchEvent('GT_PROCESS_CHANGED');
            }
        }
    }

    public initializeGtProcessIdent(): void {
        if (this.domain.gtSelectRow) {
            if (this.domain.gtCalRecord) {
                this.domain.gtProcessIdent = lodash.cloneDeep(this.domain.gtCalRecord);
            } else {
                // Initialize as empty object first, then assign properties
                this.domain.gtProcessIdent = {};
                this.domain.gtProcessIdent.gtsn = this.domain.gtSelectRow.gtsn;
                this.domain.gtProcessIdent.toolNum = this.domain.gtSelectRow.toolNum;
                this.domain.gtProcessIdent.businessUnit = this.domain.gtSelectRow.businessUnit;
                this.domain.gtProcessIdent.calDueDate = this.domain.gtSelectRow.calDueDate;
            }
            this.domain.gtProcessIdent.priority = this.domain.gtSelectRow.priority;
            this.domain.gtProcessIdent.toolCriticalityCode = this.domain.gtSelectRow.toolCriticalityCode;
            this.domain.gtProcessIdent.gtStatusCode = this.domain.gtSelectRow.gtStatusCode;
            this.domain.gtProcessIdent.owningDepartment = this.domain.gtSelectRow.owningDepartment;
            this.domain.gtProcessIdent.modelNum = this.domain.gtSelectRow.modelNum;
            this.domain.gtProcessIdent.toolFamily = this.domain.gtSelectRow.toolFamily;
            this.domain.gtProcessIdent.custodian = this.domain.gtSelectRow.custodian;
            this.domain.gtProcessIdent.calStatus = this.domain.gtSelectRow.calStatus;
            this.domain.gtProcessIdent.commRefNum = this.domain.gtSelectRow.commRefNum;
            this.domain.gtProcessIdent.locationCode = this.domain.gtSelectRow.locationCode;
            this.domain.gtProcessIdent.category = this.domain.gtSelectRow.category;
            this.domain.gtProcessIdent.location = this.domain.gtSelectRow.location;
            this.domain.gtProcessIdent.toolNumDesc = this.domain.gtSelectRow.toolNumDesc;
            if (this.domain.gtProcessIdent.gtsn
                && (this.domain.gtSelectRow.inspStatus != 'C'
                || (this.domain.currentProcessChoice == 'P' && this.domain.gtSelectRow.inspStatus == 'C' && this.domain.gtData.gtPwadmin?.allowEditClosedPm == 'T')
                || (this.domain.currentProcessChoice == 'C' && this.domain.gtSelectRow.inspStatus == 'C' && this.domain.gtData.gtPwadmin?.editClosedCal == 'T'))) {
                // Note: sro (readonly) flag is handled by individual components
            }
        }
    }

    openReportModal() {
        this.processReport = {
            'reportOption':                           'currentToolNumber',
            'measurements':                           'printWithCriteria',
            'includeDetailedMeasurement':             true,
            'includeInspectionCriteria':              true,
            'includeImageOnHeader':                   true,
            'printRelatedAttachments':                false,
            'showSqlQueryOnReport':                   false,
            'printResGrpBoxBeforeInspectionCriteria': false,
            'calType':                                this.domain.currentProcessChoice
        };
        this.includeInspectionCriteriaChanged();
        showModal('#GtProcessReportModal');
    }

    includeInspectionCriteriaChanged() {
        if (this.processReport.includeInspectionCriteria == false) {
            this.processReport.includeDetailedMeasurement = false;
            this.detailedMeasurementDisable = true;
        } else {
            this.detailedMeasurementDisable = false;
        }
    }

    async downloadReport() {
        if (this.validateRequestData() && await this.isReportRequestValid()) {
            // Handle async loading for allToolNumbers and listOfAllToolNumbers
            if (this.processReport.reportOption == "allToolNumbers" || 
                this.processReport.reportOption == "listOfAllToolNumbers") {
                this.loadDataForReportAndDownload();
            } else {
                // For other report options, use synchronous prepParamsForReport
                let params : GtProcessReportRequestDTO = this.prepParamsForReport();
                if (params && params.toolNumList && params.toolNumList.length) {
                    const listContainer = (params.reportOption != "listOfAllToolNumbers") ? "toolNumList" : null;
                    this.domain.tipDownloadFileComponent
                    .downloadFileFromServer({method: 'POST', name: 'gt/getGtProcessReport', fields: params, listContainer: listContainer});
                }
            }
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        }
        return isValid;
    }

    async emailReport() {
        if (await this.isReportRequestValid()) {
            // Handle async loading for allToolNumbers and listOfAllToolNumbers
            if (this.processReport.reportOption == "allToolNumbers" || 
                this.processReport.reportOption == "listOfAllToolNumbers") {
                this.loadDataForReportAndEmail();
            } else {
                // For other report options, use synchronous prepParamsForReport
                let params : GtProcessReportRequestDTO = this.prepParamsForReport();
                const listContainer = (params.reportOption != "listOfAllToolNumbers") ? "toolNumList" : null;
                this.domain.tipEmailReportComponent.openEmailReport({emailClass: "GtProcessReportRequestDTO", emailParams: params, listContainer: listContainer});
            }
        }
    }

    async loadListForGtReportDownload(query: any): Promise<any[]> {
        try {
            // Create a copy of the query without pagination to get all records
            let reportQuery = lodash.cloneDeep(query);
            reportQuery.exportingData = true;
            // reportQuery.skip = 0;
            // reportQuery.take = null; // Get all records for report
            
            const response =  await firstValueFrom(this.angularDataService.queryGtProcessList(reportQuery).pipe(map(result => result.body)));
            
            if (response && response.records) {
                $log.info("loadListForGtReportDownload loaded", response.records.length, "records");
                return response.records;
            } else {
                $log.warn("loadListForGtReportDownload: No data received");
                return [];
            }
        } catch (error) {
            $log.error("Error loading GT list for report download:", error);
            return [];
        }
    }

    async loadDataForReportAndDownload() {
        if (this.domain.lastQuery) {
            try {
                this.domain.gtListForReportDownload = await this.loadListForGtReportDownload(this.domain.lastQuery);
                let params : GtProcessReportRequestDTO = this.prepParamsForReport();
                if (params && params.toolNumList && params.toolNumList.length) {
                    const listContainer = (params.reportOption != "listOfAllToolNumbers") ? "toolNumList" : null;
                    this.domain.tipDownloadFileComponent.downloadFileFromServer(
                        {method: 'POST', name: 'gt/getGtProcessReport', fields: params, listContainer: listContainer});
                }
            } catch (error) {
                $log.error("Error loading data for report download:", error);
            }
        }
    }

    async loadDataForReportAndEmail() {
        if (this.domain.lastQuery) {
            try {
                this.domain.gtListForReportDownload = await this.loadListForGtReportDownload(this.domain.lastQuery);
                let params : GtProcessReportRequestDTO = this.prepParamsForReport();
                const listContainer = (params.reportOption != "listOfAllToolNumbers") ? "toolNumList" : null;
                this.domain.tipEmailReportComponent.openEmailReport(
                    {emailClass: "GtProcessReportRequestDTO", emailParams: params, listContainer: listContainer});
            } catch (error) {
                $log.error("Error loading data for report email:", error);
            }
        }
    }

    prepParamsForReport() {
        let params : GtProcessReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        if (this.processReport.reportOption == "currentToolNumber") {
            // For current tool printing, use the header row directly
            const headerRowData = !isNullOrUndefined(this.domain.gridStateInfo?.selectedHeaderRow?.rowData) ? this.domain.gridStateInfo?.selectedHeaderRow?.rowData :  this.domain?.gtSelectRow;
            params.toolNumList = [];
            if(headerRowData?.toolNum) {  
                params.toolNumList.push(headerRowData.toolNum);
            }
            params.gtsnList = [];
            if(headerRowData?.gtsn){
                params.gtsnList.push(headerRowData.gtsn);
            }
            return params;
        } else if (this.processReport.reportOption == "selectedToolNumbers") {
            let selectedRows = this.domain.gridStateInfo?.allSelectedRows;
            params.toolNumList = selectedRows.map(item => item.rowData.toolNum);  
            if (this.domain.gridStateInfo?.selectedHeaderRow?.rowData.inspStatus != 'W') {
                params.gtsnList = selectedRows.map(item => item.rowData.gtsn);
            }
            return params;
         } else if (this.processReport.reportOption == "allToolNumbers" || 
                   this.processReport.reportOption == "listOfAllToolNumbers") {
            // For these options, data should be pre-loaded by calling methods
            // Use the pre-loaded data from domain
            if (this.domain.gtListForReportDownload && this.domain.gtListForReportDownload.length > 0) {
                params.toolNumList = this.domain.gtListForReportDownload.map(item => item.toolNum);
                // Backend handles gtsn logic based on reportOption and inspection status
                if (this.domain.gtListForReportDownload[0].inspStatus != 'W') {
                    params.gtsnList = this.domain.gtListForReportDownload.map(item => item.gtsn).filter(gtsn => gtsn);
                } else {
                    params.gtsnList = [];
                }
            } else {
                params.toolNumList = [];
                params.gtsnList = [];
            }
            return params;
        }    
        return params;
    }

    isReportRequestValid = async (): Promise<boolean> => {
        const reportOption = this.processReport.reportOption;
        
        // Define validation flags
        const isPrintCurrentTool = reportOption === "currentToolNumber";
        const isPrintSelectedTools = reportOption === "selectedToolNumbers";  
        const isPrintAllTools = reportOption === "allToolNumbers" || reportOption === "listOfAllToolNumbers";
        
        // Check data availability
        const noCurrentRecord = !this.domain.gtSelectRow?.toolNum;
        const noSelectedRows = !this.domain.gridStateInfo?.allSelectedRows?.length;
        const noGridData = !this.domain.gridStateInfo?.totalCount;
        
        // Combined condition - both scenarios require record selection
        if ((noCurrentRecord && isPrintCurrentTool) || (noSelectedRows && isPrintSelectedTools)) {
            this.messageDialogBoxService.show(this.getVariMessage('RECORD_SELECTION_REQUIRED_TO_PRINT_REPORT'), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        
        if (noGridData && isPrintAllTools) {
            this.messageDialogBoxService.show(this.getVariMessage('NO_DATA_TO_PRINT'), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        
        return true;
    }

    clearStatusList() {
        this.domain.statusList = [];
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updatePwAdminForGt() {
        // Check if required data is available before making API call
        if (!this.userData.businessUnit || !this.domain.gtData.gtype || !this.domain.gtData.stockroom) {
            $log.warn('Skipping getGtPwadmin call - missing required data:', {
                businessUnit: this.userData.businessUnit,
                gtype: this.domain.gtData.gtype, 
                stockroom: this.domain.gtData.stockroom
            });
            return Promise.resolve(); // Skip the call and return resolved promise
        }
        
        let params: any = {};
        params.businessUnit = this.userData.businessUnit;
        params.gtype = this.domain.gtData.gtype;
        params.stockRoom = this.domain.gtData.stockroom;
        return firstValueFrom(this.angularDataService.getGtPwadmin(params)).then(data => {
            $log.info("updatePwAdminForGt: ", data);
            if (data?.message) {
                this.uiRouter.stateService.go('error', { "data": data.message });
            } else {
                this.domain.gtData.gtPwadmin = data.gtPwadmin;
            }
        });
    }

    //update selected row after unlock from another user.
    refreshSelectedRecord(): void {
        
        let self = this;
        this.domain.isRecordRefreshing = true;
        this.domain.gtSelectRow = this.domain.currentGtGridResults[this.domain.currentGtRecordIndex];

        let request : GtProcessRequestDTO = {
            "businessUnit": self.userData.businessUnit,
            "gtsn":         this.domain.gtSelectRow.gtsn,
        };

        this.gtProcessService.getgtProcessData(request)
        .subscribe(data => {
            $log.info("changeRecord getgtProcessData: ", data);
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.selectedGtProcessData = data;
                self.domain.gtCalRecord = data.gtCalRecord;
                self.domain.gtToolUsageData = data.gtToolUsage == null ? [] : data.gtToolUsage;
                self.domain.gtCritRequiredTools = data.requiredTools == null ? [] : data.requiredTools;
                //self.domain.toolCriteria = data.toolCriteria;
                self.domain.setToolCriteria(data.toolCriteria);
                self.domain.setOperationStatusList(data.operationStatusList);
                // super.setHeaderInfo(data.ncRecord, this.parentScope);
                self.domain.dispatchEvent('GT_PROCESS_CHANGED');
                self.domain.dispatchEvent('RECORD_REFRESHED');
            }
        });
    }

    /**
     * Get the key property name that should be used based on current query context
     * This determines what key format records should have in allSelectedRows
     */
    protected getKeyBasedOnCurrentQueryContext(): string {
        const currentStatus = this.domain.processChoice === 'C' ? this.domain.calStatus : this.domain.pmStatus;
        
        console.log('DEBUG_INITIATION_FIX: getKeyBasedOnCurrentQueryContext - processChoice:', this.domain.processChoice, 'currentStatus:', currentStatus);
        
        if (currentStatus === 'W') {
            // Currently querying waiting records
            if (this.domain.processChoice === 'P') {
                console.log('DEBUG_INITIATION_FIX: getKeyBasedOnCurrentQueryContext - Waiting PM, using gtPmSn from record:', this.domain.gtSelectRow.gtPmSn);
                return this.domain.gtSelectRow.gtPmSn;
            } else {
                console.log('DEBUG_INITIATION_FIX: getKeyBasedOnCurrentQueryContext - Waiting Calibration, using toolNum from record:', this.domain.gtSelectRow.toolNum);
                return this.domain.gtSelectRow.toolNum;
            }
        } else {
            // Currently querying started/completed records  
            console.log('DEBUG_INITIATION_FIX: getKeyBasedOnCurrentQueryContext - Started/Completed, using gtsn from record:', this.domain.gtSelectRow.gtsn);
            return this.domain.gtSelectRow.gtsn;
        }
    }

    // CLIENT-SIDE RECONCILIATION: Update status in allSelectedRows when record status changes
    // PHASE 3.2: Enhanced with composite key support - updated method signature
    updateAllSelectedRowsStatus(identifierKey: string | any[], updatedRecord: any): void {
        console.log('DEBUG_INITIATION_FIX: updateAllSelectedRowsStatus - Starting with identifierKey:', identifierKey);
        console.log('DEBUG_INITIATION_FIX: updateAllSelectedRowsStatus - allSelectedRows before update:', 
            this.domain.gridStateInfo?.allSelectedRows?.map(row => ({key: row.rowKey, status: row.rowData?.inspStatus})));
        
        if (this.domain.gridStateInfo?.allSelectedRows) {
            // Use the provided identifierKey to find the record in allSelectedRows
            const selectedRowIndex = this.domain.gridStateInfo.allSelectedRows.findIndex(row => {
                const matches = this.compareRowKeys(row.rowKey, identifierKey);
                console.log('DEBUG_INITIATION_FIX: updateAllSelectedRowsStatus - Comparing row.rowKey:', row.rowKey, 'with identifierKey:', identifierKey, 'matches:', matches);
                return matches;
            });
            
            console.log('DEBUG_INITIATION_FIX: updateAllSelectedRowsStatus - Found selectedRowIndex:', selectedRowIndex);
            
            if (selectedRowIndex !== -1) {
                // Update the rowData with new status information  
                this.domain.gridStateInfo.allSelectedRows[selectedRowIndex].rowData = { ...updatedRecord };
                
                // COMMENTED OUT: This line breaks started calibration single selection by changing rowKey 
                // from toolNum to gtsn, but clientSideReconciliation expects keys in current query context format.
                // The rowKey should remain in the format that matches the current query (toolNum for started records)
                // while only the rowData gets updated with new status information.
                // const newRecordKey = this.generateCurrentRecordKey(updatedRecord);
                // this.domain.gridStateInfo.allSelectedRows[selectedRowIndex].rowKey = newRecordKey;
                
                console.log('DEBUG_INITIATION_FIX: updateAllSelectedRowsStatus - Successfully updated record:', 
                    this.keyToString(identifierKey), 'status:', updatedRecord.inspStatus);
            } else {
                console.warn('DEBUG_INITIATION_FIX: updateAllSelectedRowsStatus - Could not find selected row with key:', 
                    this.keyToString(identifierKey), 'in allSelectedRows');
            }
        } else {
            console.warn('DEBUG_INITIATION_FIX: updateAllSelectedRowsStatus - No allSelectedRows found in gridStateInfo');
        }
        
        console.log('DEBUG_INITIATION_FIX: updateAllSelectedRowsStatus - allSelectedRows after update:', 
            this.domain.gridStateInfo?.allSelectedRows?.map(row => ({key: row.rowKey, status: row.rowData?.inspStatus})));
    }

    // PHASE 3.1: Composite Key-Aware Comparison Utilities
    /**
     * Compare two row keys that may be single values or composite key arrays
     * @param rowKey First key (string, number, or array)
     * @param targetKey Second key (string, number, or array)
     * @returns true if keys are equal
     */
    protected compareRowKeys(rowKey: any, targetKey: any): boolean {
        // Handle null/undefined cases
        if (rowKey === targetKey) return true;
        if (!rowKey || !targetKey) return false;
        
        // Both are arrays (composite keys)
        if (Array.isArray(rowKey) && Array.isArray(targetKey)) {
            if (rowKey.length !== targetKey.length) return false;
            return rowKey.every((val, index) => val === targetKey[index]);
        }
        
        // One is array, other is not - not equal
        if (Array.isArray(rowKey) || Array.isArray(targetKey)) return false;
        
        // Both are single values
        return rowKey === targetKey;
    }

    /**
     * Generate the current record key using existing getDynamicKeyConfiguration logic
     * @param record Record object containing key fields
     * @returns Single value or composite array key
     */
    protected generateCurrentRecordKey(record: any): any {
        if (!record) {
            console.log('DEBUG_INITIATION_FIX: generateCurrentRecordKey - Record is null/undefined');
            return null;
        }
        
        try {
            console.log('DEBUG_INITIATION_FIX: generateCurrentRecordKey - Input record state:', {
                inspStatus: record.inspStatus,
                pmStatus: record.pmStatus,
                pmType: record.pmType,
                toolNum: record.toolNum,
                gtsn: record.gtsn,
                gtPmSn: record.gtPmSn
            });
            
            // Use the existing dynamic key configuration from gtProcessList
            if (record.inspStatus === 'S' || record.inspStatus === 'C') {
                console.log('DEBUG_INITIATION_FIX: generateCurrentRecordKey - Record is Started/Completed, using gtsn:', record.gtsn);
                return record.gtsn;
            }
            if (record.inspStatus === 'W') {
                if (record.pmType && !isNullOrEmpty(record.pmType)) {
                    // PHASE 3.2: Using GT_PM_SN as unique key for waiting PM records
                    console.log('DEBUG_INITIATION_FIX: generateCurrentRecordKey - Record is Waiting PM, using gtPmSn:', record.gtPmSn);
                    return record.gtPmSn;
                    
                    // COMPOSITE KEY LOGIC - PRESERVED FOR FUTURE TESTING - COMMENTED OUT
                    // return [record.toolNum, record.pmType];
                } else {
                    console.log('DEBUG_INITIATION_FIX: generateCurrentRecordKey - Record is Waiting Calibration, using toolNum:', record.toolNum);
                    return record.toolNum;
                }
            }
            console.log('DEBUG_INITIATION_FIX: generateCurrentRecordKey - Fallback case, using toolNum || gtsn:', record.toolNum || record.gtsn);
            return record.toolNum || record.gtsn;
        } catch (error) {
            console.error('DEBUG_INITIATION_FIX: generateCurrentRecordKey - Error generating record key:', error);
            return record.toolNum || record.gtsn;
        }
    }

    /**
     * Check if a key exists in an array of keys (handles composite keys)
     * @param targetKey Key to search for
     * @param keyArray Array of keys to search in
     * @returns true if key is found
     */
    protected keyExistsInArray(targetKey: any, keyArray: any[]): boolean {
        return keyArray.some(key => this.compareRowKeys(key, targetKey));
    }

    /**
     * Convert key to string for logging purposes
     * @param key Key to convert (single value or array)
     * @returns String representation of the key
     */
    protected keyToString(key: any): string {
        if (Array.isArray(key)) {
            return `[${key.join(', ')}]`;
        }
        return String(key);
    }

    getDynamicKeyConfiguration(): string | string[] {
        const currentStatus = this.domain.processChoice === 'C' ? this.domain.calStatus : this.domain.pmStatus;
        
        if (currentStatus === 'W') { // Waiting status
            if (this.domain.processChoice === 'P') { // PM process
                // PHASE 3.2: Using GT_PM_SN as unique key for waiting PM records
                // GT_PM_SN is auto-generated unique identifier for each PM record
                return "gtPmSn"; 
                
                // COMPOSITE KEY LOGIC - PRESERVED FOR FUTURE TESTING - COMMENTED OUT
                // return ["toolNum", "pmType"]; // Composite key for PM (same tool, different PM types)
            } else { // Calibration process  
                return "toolNum"; // Single key for Calibration
            }
        } else { // Started/Completed status
            return "gtsn"; // Single key for Started/Completed records
        }
    }
}
