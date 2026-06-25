
import lodash from 'lodash';
import { NavigationService } from '../../services/navigation.service';
import $log from 'hlog';
import { signal, viewChild, WritableSignal } from '@angular/core';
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
import { isNullOrEmpty, isNullOrUndefined } from '../../utils/objectUtils';

type PmType = {
    id?: string; name?: string; selected?: boolean;available?: boolean;alreadyStarted?: boolean
};

export class GtProcessCommonController extends BaseComponentController {
    domain: GtProcessDomain;
    procedureCodeGridContainer: string;
    calibrationTypeList = signal<{ id: string; name: string; }[]>([]);
    defaultPmType: PmType;
    defaultPmSn: number;
    temperature = signal<number>(null);
    humidity = signal<number>(null);
    allPreventMaintenanceData: GtPreventMaintenance[];
    procedureCodeList = signal<GtPreventMaintenance[]>([]);
    pmTypeList = signal<PmType[]>([]);
    messageDialogBoxService: MessageDialogBoxService;
    isInit: boolean;
    assetNumber = signal<string>('');
    dynamicPrefixType = signal<{ id: string; name: string; }>({ id: '', name: '' });
    initModalLabel = signal<string>('');
    typeLabel = signal<string>('');
    procedureListGridConfig = signal<TipGridConfig<GtPreventMaintenance>>(null);
    enableInitOk = signal<boolean>(false);
    processReport = signal<any>({});
    gtPreviewCritGridContainer: string;
    gtPreviewCritGridConfig = signal<TipGridConfig<any>>(null);
    gtInspectMessage: string;
    gtProcessYesNoMessage: string;
    ynSelect: string;
    detailedMeasurementDisable = signal<boolean>(false);
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    recordLockIsProcessing: boolean = false;

    self: GtProcessCommonController;
    downloadParams: DownloadAttachmentHttpParams;
    procedureCodeGridGenericName: string;
    procedureCodeGridGridHelper = signal<GridHelper>(null);
    gtPreviewCritGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    procedureListGridComponent: any;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, tipSharedService: TipSharedService, public gtProcessService: GtProcessService, gtProcessDomain : GtProcessDomain, public notificationService: NotificationService, protected router: Router) {
        super(name, angularDataService, navigationService, null, tipSharedService, router);
        this.domain = gtProcessDomain;
    }

    // Helper functions for signal updates
    updateAssetNumber(value: string): void {
        this.assetNumber.set(value);
    }

    updateTemperature(value: number): void {
        this.temperature.set(value);
    }

    updateHumidity(value: number): void {
        this.humidity.set(value);
    }

    updateDynamicPrefixTypeId(id: string): void {
        const selected = this.calibrationTypeList().find(x => x.id === id);
        if (selected) {
            this.dynamicPrefixType.set(selected);
        }
    }

    updateProcessReportProperty(property: string, value: any): void {
        this.processReport.update(r => ({ ...r, [property]: value }));
    }

    updatePmTypeSelection(index: number, value: boolean): void {
        const pmList = this.pmTypeList();
        if (pmList[index]) {
            pmList[index].selected = value;
            this.pmTypeList.set(pmList);
            this.changeSelectionForInitGird();
        }
    }

    onInit() : void {
        super.onInit();

        if (isNullOrEmpty(this.domain.gtData().gtype) || this.userData.gtData.gtTypeChanged) {
            this.domain.gtData.update(data => ({ ...data, gtype: this.userData.gtData.gtype }));
            this.domain.gtData.update(data => ({ ...data, stockroom: this.userData.gtData.stockRoom }));
            this.userData.gtData.gtTypeChanged = false;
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
            this.domain.viewOnlyUser.set(false);
        } else {
            this.domain.viewOnlyUser.set(true);
        }

        this.getNcPwadmin();
        this.activate();
    }

    init() : void {
        this.calibrationTypeList.set([
            { "id": 'I', "name": this.lang().INSPECTION_CALIBRATION },
            { "id": 'N', "name": this.lang().NEW_ARTICLE }]);
        this.resetPmTypeList();
        this.defaultPmType = null;
        this.temperature.set(null);
        this.humidity.set(null);
        this.allPreventMaintenanceData = [];
        this.procedureCodeList.set([]);
        this.dynamicPrefixType.set({"name": "","id": ""});
    }

    resetPmTypeList() : void {
        this.pmTypeList.set([
            { "id": 'newArticle', "name": 'New Article' },
            { "id": 'semiAnnual', "name": 'Semi-Annual' },
            { "id": 'weekly', "name": 'Weekly' },
            { "id": 'annual', "name": 'Annual' },
            { "id": 'monthly', "name": 'Monthly' },
            { "id": 'uses', "name": 'Uses' },
            { "id": 'quarterly', "name": 'Quarterly' },
            { "id": 'interval', "name": 'Interval' }
        ]);
    }

    activate() : void {
        super.activate();
        this.init();
        this.getGtType();
        this.getToolStatusList();
    }

    getGtType() : Subscription {
        if (this.domain.gtData() && this.domain.gtData().gtype) {
            let params : GtTypeGetRequestDTO = {
                "gtType":       this.domain.gtData().gtype,
                "businessUnit": this.userData.businessUnit
            };
            return this.gtProcessService.getGtType(params).subscribe(data => {
                data = lodash.cloneDeep(data);
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.gtType = data.gtType;
                    this.domain.criteriaTabName = this.domain.gtType && this.domain.gtType.calScreenDesc
                        ?  (this.domain.gtType.calScreenDesc + " " + this.lang().CRITERIA) : this.lang().TOOL_CRITERIA;
                    this.domain.resultTabName = this.domain.gtType && this.domain.gtType.calScreenDesc
                        ?  (this.domain.gtType.calScreenDesc + " " + this.lang().RESULTS) : this.lang().CALIBRATION_RESULTS;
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
        return (this.domain && this.domain.gtSelectRow() && this.domain.gtSelectRow().toolNum && this.domain.gtSelectRow().inspStatus == 'W' && !this.domain.viewOnlyUser() && !this.domain.lockedByOther());
    }

    initiate() : void {
        this.init();
        this.isInit = true;
        this.assetNumber.set(this.domain.gtSelectRow().toolNum);
        if (this.domain.processChoice == 'C') { //Calibration
            if (this.checkIfCalibrationAllowed()) {
                this.dynamicPrefixType.set(this.calibrationTypeList().find(x => x.id === 'I'));
                this.initModalLabel.set(this.lang().SET_DYNAMIC_PARAMETERS.replace( "%1%", this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc : "" ));
                this.typeLabel.set((this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc + " " : "") + this.lang().TYPE);
                showModal('#initCalModal');
            }
        } else { //PM
            this.defaultPmType = this.pmTypeList().find(x => x.name === this.domain.gtSelectRow().pmType);
            this.defaultPmSn = this.domain.gtSelectRow().gtPmSn;
            this.procedureListGridConfig.set(this.getProcedureListGridConfigs());
            this.getMasterPreventiveMaintenance().then(data => {
                //Prepare the procedure code list
                this.procedureCodeList.set(this.allPreventMaintenanceData.filter(item => item.pmStatus == 'N'));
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
        } else if (gtTypeCalibParam == "I" && !gtStatusIn.includes(this.domain.gtSelectRow().gtStatusCode)) {
            let warning = this.lang().CANNOT_PERFORM_CALIBRATION_NOT_IN_STATUS;
            this.messageDialogBoxService.show(warning, MESSAGE_DIALOG_BOX.OK);
            return false;
        }  else if (gtTypeCalibParam == "P" && this.domain.listOfPreventStatusCode.includes(this.domain.gtSelectRow().gtStatusCode)) {
            let warning = this.lang().CANNOT_PERFORM_CALIBRATION_FOR_PREVENT_STATUS;
            this.messageDialogBoxService.show(warning.replace("%1%", this.domain.gtSelectRow().gtStatusCode), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    initOkClick() : void {
        let params : SaveUpdateGtProcessRequestDTO = {
            "isInit":       this.isInit,
            "businessUnit": this.userData.businessUnit,
            "assetNumber":  this.assetNumber(),
            "processInit":  {
                "calType":     this.domain.processChoice,
                "temperature": this.temperature(),
                "humidity":    this.humidity(),
            }
        };
        if (this.domain.processChoice == 'C') { //Calibration
            hideModal('#initCalModal');
            params.processInit.toolsType = this.dynamicPrefixType().id;
            if (!this.isInit) {
                this.runPreviewCrit(params);
                return;
            }
        } else {
            hideModal('#initPmModal');
            let dataGrid: dxDataGrid = this.procedureListGridComponent().getGridInstance();
            params.processInit.prevMaintenanceList = dataGrid ? dataGrid.getSelectedRowsData() : [];
            for (let i = 0; i < this.pmTypeList().length; i++) {
                params.processInit[this.pmTypeList()[i].id] = this.pmTypeList()[i].selected;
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
                            warnings.push(this.formatFailedValidation(warning, this.lang().FOLLOWING_TOOLS_ARE_INVALID_PLEASE_ENTER_VALID_TOOL_NUM));
                        } else if (warning && warning.includes("STD_TOOL_DUE_DATE_FAILED=")) {
                            warnings.push(this.formatFailedValidation(warning, this.lang().STD_TOOL_OVERDUEW_OR_ASSET_STATUS_MARKED_PREVENT_USAGE));
                        }
                    }
                    this.messageDialogBoxService.show(warnings.join("\n"), MESSAGE_DIALOG_BOX.OK);
                }
                self.domain.toolCriteria = data.toolCriteria;
                self.domain.selectedGtProcessData = data;
                self.domain.gtCalRecord = data.gtCalRecord;

                self.domain.setToolCriteria(data.toolCriteria);
                this.domain.gtSelectRow.update(row => ({ ...row, inspStatus: "S" }));
                this.domain.gtSelectRow.update(row => ({ ...row, gtsn: data.gtCalRecord.gtsn }));

                // Set PM-specific fields for PM records
                if (this.domain.processChoice === 'P') {
                    this.domain.gtSelectRow.update(row => ({ ...row, pmStatus: "S" }));
                }

                // Update gridStateInfo.pageData to keep it synchronized with the updated record
                if (this.domain.gridStateInfo?.pageData && !isNullOrUndefined(this.domain.gridStateInfo.currentPageIndex)) {
                    const currentPageData = this.domain.gridStateInfo.pageData.get(this.domain.gridStateInfo.currentPageIndex);
                    if (currentPageData && this.domain.currentGtRecordIndex !== undefined && this.domain.currentGtRecordIndex < currentPageData.length) {
                        currentPageData[this.domain.currentGtRecordIndex] = this.domain.gtSelectRow();
                    }
                }

                // Update allSelectedRows to keep status in sync
                // Use server-provided compositeKey which reflects the query context (before status change)
                const identifierKey = this.domain.gtSelectRow().compositeKey;
                console.log('DEBUG_INITIATION_FIX: About to update allSelectedRows with:');
                console.log('DEBUG_INITIATION_FIX: - Record state:', {
                    toolNum: this.domain.gtSelectRow().toolNum,
                    gtsn: this.domain.gtSelectRow().gtsn,
                    inspStatus: this.domain.gtSelectRow().inspStatus,
                    pmStatus: this.domain.gtSelectRow().pmStatus,
                    pmType: this.domain.gtSelectRow().pmType
                });
                console.log('DEBUG_INITIATION_FIX: - Using query context key:', identifierKey);
                this.updateAllSelectedRowsStatus(identifierKey, this.domain.gtSelectRow());

                if (this.isInit) {
                    // During initiation, we already have all the data from the init response
                    // Lock the newly-created record first, then navigate so the lock is
                    // registered (and WebSocket notification broadcast) before the component unmounts
                    this.isInit = false;
                    this.lockGtRecord(data.gtCalRecord.gtsn).then(() => {
                        this.loadGtProcessData();
                        this.navigateWithReload('/app/gtprocess/gtprocesstoolcriteria', {});
                    });
                } else {
                    // For other operations (not initiation), reload data and notify components
                    this.loadGtProcessData();
                    this.domain.dispatchEvent('GT_PROCESS_CHANGED');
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
    //                 this.domain.gtSelectRow().gtsn = crit.gtsn;
    //                 //this.navigateToState('app.gtprocess.gtprocessident');
    //                 this.navigateToState('app.gtprocess.gtprocesstoolcriteria', null, true);
    //             }
    //         });
    // }

    getProcedureListGridConfigs () : TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessService.getProcedureListGridColumns( this.lang() );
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
        const pmList = this.pmTypeList();
        for (let i = 0; i < this.allPreventMaintenanceData.length; i++) {
            for (let j = 0; j < pmList.length; j++) {
                if (pmList[j].name == this.allPreventMaintenanceData[i].pmType && (this.allPreventMaintenanceData[i].pmStatus == 'N' || this.allPreventMaintenanceData[i].pmStatus == 'C')) {
                    pmList[j].available = true;
                } else if (pmList[j].name == this.allPreventMaintenanceData[i].pmType && this.allPreventMaintenanceData[i].pmStatus == 'S') {
                    pmList[j].alreadyStarted = true;
                }
            }
        }
        this.pmTypeList.set(pmList);
        // Select only the specific PM record the user chose from the list, identified by gtPmSn.
        // Previously this selected ALL PMs sharing the same pmType, making it impossible to
        // initiate individual PMs when two same-type PMs (e.g. two Annual PMs) exist on one asset.
        const initialPm = this.allPreventMaintenanceData.find(item => item.gtPmSn === this.defaultPmSn);
        const dataGrid: dxDataGrid = this.procedureListGridComponent().getGridInstance();
        if (dataGrid) {
            dataGrid.selectRows(initialPm ? [initialPm] : [], false);
        }
    }

    performAllPmDue() : void {
        const pmList = this.pmTypeList();
        for (let i = 0; i < pmList.length; i++) {
            if (pmList[i].available) {
                pmList[i].selected = true;
            }
        }
        this.pmTypeList.set(pmList);
        this.changeSelectionForInitGird();
    }

    resetToSelectedPm() : void {
        this.resetPmTypeList();
        this.enableDisablePmType();
    }

    changeSelectionForInitGird() : void {
        let selectedRowsInInitModal = [];
        let hasCheckedPmType = false;
        const pmList = this.pmTypeList();
        pmList.forEach((pmType: PmType) => {
            if (pmType.selected) {
                let matchedPMs = this.allPreventMaintenanceData.filter(item => item.pmType == pmType.name);
                selectedRowsInInitModal.push(...matchedPMs);
            }
            hasCheckedPmType = hasCheckedPmType || pmType.selected;
        });
        this.enableInitOk.set(hasCheckedPmType);
        let dataGrid: dxDataGrid = this.procedureListGridComponent().getGridInstance();
        if (dataGrid) {
            dataGrid.selectRows(selectedRowsInInitModal, false);
        }
    }

    checkPmTypes(pmTypesToBeChecked) {
        const pmList = this.pmTypeList();
        pmList.forEach((pmType: PmType) => {
            let found = pmTypesToBeChecked.find(item => item == pmType.name);
            pmType.selected = found ? true : false;
        });
        this.pmTypeList.set(pmList);
        // Do NOT call changeSelectionForInitGird here. This method is called when the user
        // changes grid row selection directly; the grid already reflects what the user wants.
        // Calling changeSelectionForInitGird would re-expand the selection to all rows of the
        // checked PM type, making it impossible to deselect individual same-type PM records.
        this.enableInitOk.set(pmTypesToBeChecked.length > 0);
    }

    getMasterPreventiveMaintenance() : Promise<void> {
        let params : GtPreventMaintenanceRequestDTO = {
            "toolNum":      this.domain.gtSelectRow().toolNum,
            "businessUnit": this.domain.gtSelectRow().businessUnit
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
                if (this.domain.gtSelectRow()) {
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('CANCEL_DATA');
                } else {
                    this.domain.saveCancel();
                    this.navigate(['/app/gtprocess/gtprocesslist']);
                }
            } else {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_DATA');
            }
            if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
                this.unlockRecord(this.domain.gtSelectRow().gtsn);
            }
        });
    }

    subscribeRecordLockUpdate(gtRecord: any): void {
        //GT process uses toolNum-based topic so notifications work across gtsn changes (e.g. initiation)
        if (this.notificationService) {
            let toolNum = this.domain.gtSelectRow()?.toolNum || gtRecord?.toolNum;
            if (toolNum) {
                let newTopic = "GT" + toolNum + this.userData.businessUnit;
                // Unsubscribe and remove stale subscriptions for this scope before subscribing to the new topic.
                // This prevents old tool subscriptions from firing when the user navigates between records.
                for (let i = this.domain.topicSubscribers.length - 1; i >= 0; i--) {
                    let s = this.domain.topicSubscribers[i];
                    if (s.topic !== newTopic && s.scope === this) {
                        this.notificationService.unsubscribe(s.topic, this);
                        this.domain.topicSubscribers.splice(i, 1);
                    }
                }
                this.manageSubscription(newTopic, this, this.domain.topicSubscribers, this.notificationService);
            }
        }
    }

    triggerSave() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBar).then(() => {
            this.domain.dispatchEvent('SAVE_DATA');
        });
    }

    saveGtProcessDataToDb() {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("/app/gtprocess/gtprocesspmresults") || this.tipSharedService.stateInfoService.getCurrentState().includes("/app/gtprocess/gtprocesscaliresults")) {
            this.domain.dispatchEvent('SAVE_DATA');
        } else {
            if (this.domain.recordEdited() && this.domain.gtSelectRow().toolNum) {
                let gtProcessParams : SaveUpdateGtProcessRequestDTO = {};
                gtProcessParams.businessUnit = this.domain.gtSelectRow().businessUnit;
                gtProcessParams.gtCalRecord = this.domain.gtProcessIdent;
                gtProcessParams.gtCalRecord.calDueDate = dateToFrmtDate(gtProcessParams.gtCalRecord.calDueDate);
                gtProcessParams.assetNumber = this.domain.gtSelectRow().toolNum;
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
                        this.domain.recordEdited.set(false);
                        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
                            this.unlockRecord(this.domain.gtSelectRow().gtsn);
                        }
                    }
                });
            }
        }
    }

    // MIGRATION: Removed navigateToState - use direct Angular Router navigation
    // Legacy state names mapped to Angular routes:
    // 'app.gtprocess.gtprocesslist' -> '/app/gtprocess/gtprocesslist'
    // 'app.gtprocess.gtprocessident' -> '/app/gtprocess/gtprocessident'
    // 'app.gtprocess.gtprocesstoolcriteria' -> '/app/gtprocess/gtprocesstoolcriteria'
    // 'app.gtprocess.gtprocesscaliresults' -> '/app/gtprocess/gtprocesscaliresults'
    // 'app.gtprocess.gtprocesspmresults' -> '/app/gtprocess/gtprocesspmresults'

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
        if (!this.objectIsEmpty(this.domain.gtSelectRow())) {
            if (this.domain.processChoice == 'C') { //Calibration
                this.isInit = false;
                this.assetNumber.set(this.domain.gtSelectRow().toolNum);
                this.dynamicPrefixType.set(this.calibrationTypeList().find(x => x.id === 'I'));
                this.initModalLabel.set(this.lang().SET_DYNAMIC_PARAMETERS.replace( "%1%", this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc : "" ));
                this.typeLabel.set((this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc + " " : "") + this.lang().TYPE);
                this.temperature.set(null);
                this.humidity.set(null);
                showModal('#initCalModal');
            } else {
                this.runPreviewCrit();
            }
        }
    }

    runPreviewCrit(iobj?) {
        this.processReport.set({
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
        });
        this.downloadReport();
    }

    IsCritSelected() {
        if (!this.objectIsEmpty(this.domain.gtSelectRow())) {
            return true;
        } else {
            return false;
        }
    }

    getGtPreviewCritGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = self.gtProcessService.getGtCriteriaColumns(self.lang());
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
                dataGrid.selectRows(self.domain.gtPreviewCriteria()[0], false);
            }
        };

        return gridConfig;
    }

    openPreviewCriteriaModal() {
        if (this.domain.gtSelectRow().inspStatus == 'W') {
            this.gtPreviewCritGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_PREVIEW_CRIT_GRID_CONTAINER;
            this.gtPreviewCritGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_PREVIEW_CRIT_GRID_GENERIC_NAME;
            this.gtPreviewCritGridConfig.set(this.getGtPreviewCritGridConfig(this));
            this.getPreviewCrit();
        } else {
            this.gtInspectMessage = this.lang().ONLY_WAITING_INSP_PREVIEW_WARRING;
            this.messageDialogBoxService.show(this.getVariMessage(this.gtInspectMessage), MESSAGE_DIALOG_BOX.OK);
        }
    }

    allowPrevGT() {
        if (this.domain.recordEdited()) {
            return false;
        }else{
            return true;
        }
    }

    allowNextGT() {
        if (this.domain.recordEdited()) {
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
                "moduleCode":   "GT",
                "lockValue":    this.domain.gtSelectRow()?.toolNum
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
                "moduleCode":   "GT",
                "lockValue":    this.domain.gtSelectRow()?.toolNum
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
        let previouslock = (this.domain.lockedByOther() || this.domain.wasRecordLockbyOther) ? true : false;
        this.domain.lockedByOther.set(false);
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
            this.domain.lockedByOther.set(true);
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
        } else if (!data.isLocked && this.domain.lockedByOther()) {
            // Record was unlocked by another user — refresh so this user can resume editing
            this.domain.lockedByOther.set(false);
            this.domain.recordLockStatusMessage = "";
            this.refreshSelectedRecord();
        }
    }

    clearRecordChanged() {
        this.domain.recordEdited.set(false);
        this.domain.newRecord = false;
    }

    reverseGT() {
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().inspStatus) {
            if (this.domain.gtSelectRow().inspStatus == "C") {
                this.gtInspectMessage = this.lang().COMPLETED_CALIBRATION_REVERSE_WARN;
                this.messageDialogBoxService.show(this.gtInspectMessage, MESSAGE_DIALOG_BOX.OK);
                return;
            } else if (this.domain.gtSelectRow().inspStatus == "S") {
                if (this.domain.gtSelectRow().ncsn) {
                    this.gtInspectMessage = this.lang().LINKED_NC_REVERSE_WARN;
                    this.messageDialogBoxService.show(this.gtInspectMessage, MESSAGE_DIALOG_BOX.OK);
                    return;
                } else if (this.domain.gtSelectRow().ncsn == null || this.domain.gtSelectRow().ncsn == 0) {
                    this.gtProcessYesNoMessage = this.lang().REVERSE_CALIBRATION_TO_W_WARNING;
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
                this.lockGtRecord(this.domain.gtSelectRow().gtsn).then(() => {
                    if (this.domain.lockedSn === this.domain.gtSelectRow().gtsn) {
                        this.statusChange("W");
                    }
                });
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
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn) {
            let params : GtReverseRequestDTO = {
                "gtRecordNewStatus": gtStatusChange,
                "calType":           this.domain.currentProcessChoice,
                "gtsn":              this.domain.gtSelectRow().gtsn,
                "toolNum":           this.domain.gtSelectRow().toolNum,
                "businessUnit":      this.domain.gtSelectRow().businessUnit
            };
            this.gtProcessService.reverseCalibrationRecord(params).subscribe(data =>{
                if (data.message) {
                    this.gtInspectMessage = data.message;
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.tipSharedService.stateInfoService.getCurrentState().includes("/app/gtprocess")) {
                        let gtsn = lodash.cloneDeep(this.domain.gtSelectRow().gtsn);
                        this.domain.gtProcessListGridData = this.domain.gtProcessListGridData.filter(element => element.gtsn != gtsn);

                        // Update allSelectedRows with reverted status (W) without modifying gtSelectRow
                        // gtSelectRow will be refreshed by the reload anyway
                        const revertedRecord = { ...this.domain.gtSelectRow(), inspStatus: "W", gtsn: null };

                        // Clear PM-specific fields for PM records
                        if (this.domain.processChoice === 'P') {
                            revertedRecord.pmStatus = "W";
                        }

                        // Use server-provided compositeKey which reflects the query context (before status change)
                        const identifierKey = this.domain.gtSelectRow().compositeKey;
                        console.log('DEBUG_INITIATION_FIX: Revert - Using query context key:', identifierKey);
                        this.updateAllSelectedRowsStatus(identifierKey, revertedRecord);

                        // this.domain.gtSelectRow().inspStatus = "W";
                        // this.domain.gtSelectRow().gtsn = "";
                        this.navigateWithReload('/app/gtprocess/gtprocesslist', {});
                    }
                }
            });
        }
    }

    changeRecord() {
        let self = this;
        this.domain.gtSelectRow.set(this.domain.currentGtGridResults[this.domain.currentGtRecordIndex]);

        let request : GtProcessRequestDTO = {
            "businessUnit": self.userData.businessUnit,
            "gtsn":         this.domain.gtSelectRow().gtsn,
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

        if (this.domain.gtSelectRow()) {
            // Initialize gtProcessIdent for identification tab
            this.initializeGtProcessIdent();

            // Only make server call if we have a gtsn (records in "Waiting Calibration" state don't have gtsn yet)
            if (this.domain.gtSelectRow().gtsn) {
                let request: GtProcessRequestDTO = {
                    businessUnit: this.userData.businessUnit,
                    gtsn: this.domain.gtSelectRow().gtsn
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
        if (this.domain.gtSelectRow()) {
            if (this.domain.gtCalRecord) {
                this.domain.gtProcessIdent = lodash.cloneDeep(this.domain.gtCalRecord);
            } else {
                // Initialize as empty object first, then assign properties
                this.domain.gtProcessIdent = {};
                this.domain.gtProcessIdent.gtsn = this.domain.gtSelectRow().gtsn;
                this.domain.gtProcessIdent.toolNum = this.domain.gtSelectRow().toolNum;
                this.domain.gtProcessIdent.businessUnit = this.domain.gtSelectRow().businessUnit;
                this.domain.gtProcessIdent.calDueDate = this.domain.gtSelectRow().calDueDate;
            }
            this.domain.gtProcessIdent.priority = this.domain.gtSelectRow().priority;
            this.domain.gtProcessIdent.toolCriticalityCode = this.domain.gtSelectRow().toolCriticalityCode;
            this.domain.gtProcessIdent.gtStatusCode = this.domain.gtSelectRow().gtStatusCode;
            this.domain.gtProcessIdent.owningDepartment = this.domain.gtSelectRow().owningDepartment;
            this.domain.gtProcessIdent.modelNum = this.domain.gtSelectRow().modelNum;
            this.domain.gtProcessIdent.toolFamily = this.domain.gtSelectRow().toolFamily;
            this.domain.gtProcessIdent.custodian = this.domain.gtSelectRow().custodian;
            this.domain.gtProcessIdent.calStatus = this.domain.gtSelectRow().calStatus;
            this.domain.gtProcessIdent.commRefNum = this.domain.gtSelectRow().commRefNum;
            this.domain.gtProcessIdent.locationCode = this.domain.gtSelectRow().locationCode;
            this.domain.gtProcessIdent.category = this.domain.gtSelectRow().category;
            this.domain.gtProcessIdent.location = this.domain.gtSelectRow().location;
            this.domain.gtProcessIdent.toolNumDesc = this.domain.gtSelectRow().toolNumDesc;
            if (this.domain.gtProcessIdent.gtsn
                && (this.domain.gtSelectRow().inspStatus != 'C'
                || (this.domain.currentProcessChoice == 'P' && this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.allowEditClosedPm == 'T')
                || (this.domain.currentProcessChoice == 'C' && this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal == 'T'))) {
                // Note: sro (readonly) flag is handled by individual components
            }
        }
    }

    openReportModal() {
        this.processReport.set({
            'reportOption':                           'currentToolNumber',
            'measurements':                           'printWithCriteria',
            'includeDetailedMeasurement':             true,
            'includeInspectionCriteria':              true,
            'includeImageOnHeader':                   true,
            'printRelatedAttachments':                false,
            'showSqlQueryOnReport':                   false,
            'printResGrpBoxBeforeInspectionCriteria': false,
            'calType':                                this.domain.currentProcessChoice
        });
        this.includeInspectionCriteriaChanged();
        showModal('#GtProcessReportModal');
    }

    includeInspectionCriteriaChanged() {
        const report = this.processReport();
        if (report.includeInspectionCriteria == false) {
            this.processReport.update(r => ({ ...r, includeDetailedMeasurement: false }));
            this.detailedMeasurementDisable.set(true);
        } else {
            this.detailedMeasurementDisable.set(false);
        }
    }

    async downloadReport() {
        if (this.validateRequestData() && await this.isReportRequestValid()) {
            // Handle async loading for allToolNumbers and listOfAllToolNumbers
            const report = this.processReport();
            if (report.reportOption == "allToolNumbers" ||
                report.reportOption == "listOfAllToolNumbers") {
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
            const report = this.processReport();
            if (report.reportOption == "allToolNumbers" ||
                report.reportOption == "listOfAllToolNumbers") {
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
        const report = this.processReport();
        let params : GtProcessReportRequestDTO = {
            ...report,
            'businessUnit': this.userData.businessUnit
        };
        if (report.reportOption == "currentToolNumber") {
            // For current tool printing, use the header row directly
            const headerRowData = !isNullOrUndefined(this.domain.gridStateInfo?.selectedHeaderRow?.rowData) ? this.domain.gridStateInfo?.selectedHeaderRow?.rowData :  this.domain?.gtSelectRow();
            params.toolNumList = [];
            if(headerRowData?.toolNum) {
                params.toolNumList.push(headerRowData.toolNum);
            }
            params.gtsnList = [];
            if(headerRowData?.gtsn){
                params.gtsnList.push(headerRowData.gtsn);
            }
            return params;
        } else if (report.reportOption == "selectedToolNumbers") {
            let selectedRows = this.domain.gridStateInfo?.allSelectedRows;
            params.toolNumList = selectedRows.map(item => item.rowData.toolNum);
            if (this.domain.gridStateInfo?.selectedHeaderRow?.rowData.inspStatus != 'W') {
                params.gtsnList = selectedRows.map(item => item.rowData.gtsn);
            }
            return params;
         } else if (report.reportOption == "allToolNumbers" ||
                   report.reportOption == "listOfAllToolNumbers") {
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
        const reportOption = this.processReport().reportOption;

        // Define validation flags
        const isPrintCurrentTool = reportOption === "currentToolNumber";
        const isPrintSelectedTools = reportOption === "selectedToolNumbers";
        const isPrintAllTools = reportOption === "allToolNumbers" || reportOption === "listOfAllToolNumbers";

        // Check data availability
        const noCurrentRecord = !this.domain.gtSelectRow()?.toolNum;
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
        this.domain.lockedByOther.set(lockByOther);
    }

    updatePwAdminForGt() {
        // Check if required data is available before making API call
        if (!this.userData.businessUnit || !this.domain.gtData().gtype || !this.domain.gtData().stockroom) {
            $log.warn('Skipping getGtPwadmin call - missing required data:', {
                businessUnit: this.userData.businessUnit,
                gtype: this.domain.gtData().gtype,
                stockroom: this.domain.gtData().stockroom
            });
            return Promise.resolve(); // Skip the call and return resolved promise
        }

        // Performance optimization: Check if gtPwadmin is already cached in userData for the same gtype/stockroom combination
        // This avoids redundant server calls when navigating between GT screens or selecting asset types
        // userData.gtData.gtPwadmin is populated by app.component.ts when GT menu item is clicked or asset type is selected
        const cachedGtPwadmin = this.userData.gtData?.gtPwadmin;
        const isSameAssetType = this.userData.gtData?.gtype === this.domain.gtData().gtype &&
                                 this.userData.gtData?.stockRoom === this.domain.gtData().stockroom;

        if (cachedGtPwadmin && isSameAssetType) {
            $log.info('updatePwAdminForGt: Using cached gtPwadmin from userData (skipping server call)');
            this.domain.gtData.update(d => ({ ...d, gtPwadmin: cachedGtPwadmin }));
            return Promise.resolve();
        }

        $log.info('updatePwAdminForGt: Fetching gtPwadmin from server');
        let params: any = {};
        params.businessUnit = this.userData.businessUnit;
        params.gtype = this.domain.gtData().gtype;
        params.stockRoom = this.domain.gtData().stockroom;
        return firstValueFrom(this.angularDataService.getGtPwadmin(params)).then(data => {
            $log.info("updatePwAdminForGt: ", data);
            if (data?.message) {
                this.navigate(['error'], { "data": data.message });
            } else {
                this.domain.gtData.update(gtData => ({ ...gtData, gtPwadmin: data.gtPwadmin }));
            }
        });
    }

    //update selected row after unlock from another user.
    refreshSelectedRecord(): void {

        let self = this;
        this.domain.isRecordRefreshing = true;
        this.domain.gtSelectRow.set(this.domain.currentGtGridResults[this.domain.currentGtRecordIndex]);

        let request : GtProcessRequestDTO = {
            "businessUnit": self.userData.businessUnit,
            "gtsn":         this.domain.gtSelectRow().gtsn,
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

    /**
     * Compare two row keys (simplified - composite key functionality removed)
     * @param rowKey First key (string or number)
     * @param targetKey Second key (string or number)
     * @returns true if keys are equal
     */
    protected compareRowKeys(rowKey: any, targetKey: any): boolean {
        // Handle null/undefined mismatches first (early exit for false cases)
        if (!rowKey || !targetKey) return false;
        // Handle all valid comparisons (including null == null, undefined == undefined)
        return rowKey == targetKey;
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

}
