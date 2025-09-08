
import * as lodash from 'lodash';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetAssetStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import BaseComponentController from '../baseComponent.controller';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GtProcessService } from './gtProcess.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { SaveUpdateGtProcessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveUpdateGtProcessRequestDTO.model';
import { GtProcessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessRequestDTO.model';
import { GtPreventMaintenanceRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model';
import { map } from 'rxjs/operators';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { GtReverseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtReverseRequestDTO.model';
import { ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TipEmailReportComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component';
import { firstValueFrom } from '../../utils/observableUtils';
import { GtProcessDomain } from './gtProcess.domain';
import { DownloadAttachmentHttpParams } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { GtPreventMaintenance } from 'src/sm_client/app/common/dataservice/domain/gtPreventMaintenance.model';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { Subscription } from 'rxjs';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { GtProcessReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessReportRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';
import { dateToFrmtDate } from '../../utils/dateUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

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
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    recordLockIsProcessing: boolean = false;
    
    self: GtProcessCommonController;
    downloadParams: DownloadAttachmentHttpParams;
    procedureCodeGridGenericName: string;
    procedureCodeGridGridHelper: GridHelper;
    gtPreviewCritGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    procedureListGridComponent: GridComponent;
 
    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, tipSharedService: TipSharedService, public gtProcessService: GtProcessService, gtProcessDomain : GtProcessDomain, public notificationService: NotificationService, protected router: Router) {
        super(name, angularDataService, navigationService, null, tipSharedService, router);
        this.domain = gtProcessDomain;
    }

    onInit() : void {
        super.onInit();
        
        if (isNullOrEmpty(this.domain.gtData.gtype)) {
            this.domain.gtData.gtype = this.userData.gtData.gtype;
            this.domain.gtData.stockroom = this.userData.gtData.stockRoom;
        }
        this.name = "gtProcess";
        this.domain.allAttachmentBarSettings = [];
        this.procedureCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_CODE_LIST_GRID_CONTAINER;
        this.procedureCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_CODE_LIST_GENERIC_NAME;
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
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
            { "id": 'N', "name": this.vari[0].NEW_ARTICLE }];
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
            // TODO: Fix hlog usage - $log.info("saveUpdateGtProcess: ", data);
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
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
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
                    // TODO: Fix hlog usage - $log.info("saveUpdateGtProcess: ", data);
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
            this.router.navigate([this.convertStateToRoute(stateName)], { queryParams: { ...params, "reload": stateName } }).then(() => window.location.reload());
        } else {
            this.router.navigate([this.convertStateToRoute(stateName)], { queryParams: params });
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
                // TODO: Fix hlog usage - $log.info('get pwadmin: ', data);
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
            // TODO: Fix hlog usage - $log.info('onContentReady');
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
        }
        let result = (this.domain.currentGtRecordIndex > 0 ? true : false);
        return result;
    }

    allowNextGT() {
        if (this.domain.recordEdited) {
            return false;
        }
        let result = false;
        if ( this.domain.currentGtGridResults ) {
            result = (this.domain.currentGtRecordIndex < (this.domain.currentGtGridResults.length - 1) ? true : false);
        }
        return result;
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
                        // this.domain.gtSelectRow.inspStatus = "W";
                        // this.domain.gtSelectRow.gtsn = "";
                        this.router.navigate(['/app/gtprocess/gtprocesslist'], { queryParams: { "reload": 'app.gtprocess.gtprocesslist' } });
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
                // TODO: Fix hlog usage - $log.info("changeRecord getgtProcessData: ", data);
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

    downloadReport() {
        if (this.validateRequestData()) {
            let params : GtProcessReportRequestDTO = this.prepParamsForReport();
            if (params && params.toolNumList && params.toolNumList.length) {
                this.domain.tipDownloadFileComponent
                .downloadFileFromServer({method: 'POST', name: 'gt/getGtProcessReport', fields: this.prepParamsForReport()});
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

    emailReport() {
        this.domain.tipEmailReportComponent.openEmailReport({emailClass: "GtProcessReportRequestDTO", emailParams: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        let params : GtProcessReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        if (this.processReport.reportOption == "currentToolNumber") {
            params.toolNumList = [];
            params.toolNumList.push(this.domain.gtSelectRow.toolNum);
            params.gtsnList = [];
            params.gtsnList.push(this.domain.gtSelectRow.gtsn);
        } else if (this.processReport.reportOption == "selectedToolNumbers") {
            let selectedRows = this.domain.allSelectedListRows;
            params.toolNumList = selectedRows.map(item => item.toolNum);
            if (this.domain.gtSelectRow.inspStatus != 'W') {
                params.gtsnList = selectedRows.map(item => item.gtsn);
            }
        } else {
            params.toolNumList = this.domain.allSelectedListRows.map(item => item.toolNum);
            if (this.domain.gtSelectRow.inspStatus != 'W') {
                params.gtsnList = this.domain.allSelectedListRows.map(item => item.gtsn);
            }
        }
        return params;
    }

    clearStatusList() {
        this.domain.statusList = [];
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updatePwAdminForGt() {
        let params: any = {};
        params.businessUnit = this.userData.businessUnit;
        params.gtype = this.domain.gtData.gtype;
        params.stockRoom = this.domain.gtData.stockroom;
        return firstValueFrom(this.angularDataService.getGtPwadmin(params)).then(data => {
            // TODO: Fix hlog usage - $log.info("updatePwAdminForGt: ", data);
            if (data?.message) {
                this.router.navigate(['error'], { queryParams: { "data": data.message } });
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
            // TODO: Fix hlog usage - $log.info("changeRecord getgtProcessData: ", data);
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
     * Convert UI-Router state names to Angular Router paths
     * Converts dots to slashes following the directive pattern
     */
    protected convertStateToRoute(stateName: string): string {
        if (!stateName) return '';
        
        // Convert dots to slashes and ensure it starts with /
        return stateName.replace(/\./g, '/').replace(/^(?!\/)/, '/');
    }
}
