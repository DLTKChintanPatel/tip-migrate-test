// LINT_TAG 274AFA908F033D4EB70D6C58B1176608DF33F47F927F716B3D2E798628D73509
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowsDataAll, getGridInstance } from '../grid/grid.controller';
import { openEmailReport } from './../common/emailReport/emailReport.controller';

class GtProcessController extends ComponentController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor(name, dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super(name, dataService, $state, $q, $scope, gtprocessdomain);
        this.name = "gtProcess";
        this.dataService = dataService;
        this.domain = gtprocessdomain;
        this.segmentScope = $scope;
        this.gtProcessService = gtprocessservice;
        this.$stateParams = $stateParams;
        this.timeout = $timeout;
        this.$state = $state;
        this.messageDialogBoxService = messageDialogBoxService;
        this.notificationService = notificationService;
        this.$q = $q;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        $log.info("userData: ", this.userData);
        this.procedureCodeGridContainer = this.enums.PROCEDURE_CODE_LIST_GRID_CONTAINER;
        // if (this.userData.gtData && (!this.domain.userData || (this.domain.userData.gtData.gtype != this.userData.gtData.gtype || this.domain.userData.gtData.stockRoom != this.userData.gtData.stockRoom))) {
        //     this.domain.userData = angular.copy(this.userData);
        // }
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnlyUser = false;
        } else {
            this.domain.viewOnlyUser = true;
        }

        this.getNcPwadmin();
        this.activate();
    }

    init() {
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
    }

    resetPmTypeList() {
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

    activate() {
        super.activate();
        this.init();
        this.getGtType();
        this.getToolStatusList();
    }

    getGtType() {
        if (this.userData.gtData && this.userData.gtData.gtype) {
            let params = {
                "gtType":       this.userData.gtData.gtype,
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getGtType(params).then(data => {
                data = angular.copy(data.data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#gtWarn').modal('show');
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

    getToolStatusList() {
        if (!this.domain.statusList || this.domain.statusList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getAssetStatusList(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.statusList = data.data.statusList || [];
                    if (this.domain.statusList && this.domain.statusList.length) {
                        this.domain.statusList.sort((a, b) => (a.gtStatusCode > b.gtStatusCode) ? 1 : -1);
                        this.domain.listOfPreventStatusCode = this.domain.statusList.filter(row =>  row.preventCalib == 'T').map(ele => ele.gtStatusCode);
                    }
                }
            });
        }
    }

    canInitiate() {
        return (this.domain && this.domain.gtSelectRow && this.domain.gtSelectRow.toolNum && this.domain.gtSelectRow.inspStatus == 'W' && !this.domain.viewOnlyUser);
    }

    initiate() {
        this.init();
        this.isInit = true;
        this.assetNumber = this.domain.gtSelectRow.toolNum;
        if (this.domain.processChoice == 'C') { //Calibration
            if (this.checkIfCalibrationAllowed()) {
                this.dynamicPrefixType = this.calibrationTypeList.find(x => x.id === 'I');
                this.initModalLabel = this.vari[0].SET_DYNAMIC_PARAMETERS.replace( "%1%", this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc : "" );
                this.typeLabel = (this.domain.gtType.calScreenDesc ? this.domain.gtType.calScreenDesc + " " : "") + this.vari[0].TYPE;
                angular.element('#initCalModal').modal('show');
            }
        } else { //PM
            this.defaultPmType = this.pmTypeList.find(x => x.name === this.domain.gtSelectRow.pmType);
            this.procedureListGridConfig = this.getProcedureListGridConfigs();
            this.getMasterPreventiveMaintenance().then(data => {
                //Prepare the procedure code list
                this.procedureCodeList = this.allPreventMaintenanceData.filter(item => item.pmStatus == 'N');
                this.enableDisablePmType();
            });
            angular.element('#initPmModal').modal('show');
        }
    }

    checkIfCalibrationAllowed() {
        let gtTypeCalibParam = this.domain.gtType.manageCalibByStatus;
        let gtStatusIn = [ 'IE', 'IS', 'IC' ];
        if (gtTypeCalibParam == "N" || !gtTypeCalibParam) {
            return true;
        } else if (gtTypeCalibParam == "I" && !gtStatusIn.includes(this.domain.gtSelectRow.gtStatusCode)) {
            let warning = this.vari[0].CANNOT_PERFORM_CALIBRATION_NOT_IN_STATUS;
            this.messageDialogBoxService.show(warning, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }  else if (gtTypeCalibParam == "P" && this.domain.listOfPreventStatusCode.includes(this.domain.gtSelectRow.gtStatusCode)) {
            let warning = this.vari[0].CANNOT_PERFORM_CALIBRATION_FOR_PREVENT_STATUS;
            this.messageDialogBoxService.show(warning.replace("%1%", this.domain.gtSelectRow.gtStatusCode), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    initOkClick() {
        let params = {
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
            angular.element('#initCalModal').modal('hide');
            params.processInit.toolsType = this.dynamicPrefixType.id;
            if (!this.isInit) {
                this.runPreviewCrit(params);
                return;
            }
        } else {
            angular.element('#initPmModal').modal('hide');
            params.processInit.prevMaintenanceList = gridGetSelectedRowsDataAll(this.procedureCodeGridContainer);
            for (let i = 0; i < this.pmTypeList.length; i++) {
                params.processInit[this.pmTypeList[i].id] = this.pmTypeList[i].selected;
            }
        }
        let self = this;
        this.dataService.saveUpdateGtProcess(params).then( data => {
            $log.info("saveUpdateGtProcess: ", data);
            data = data.data;
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
                    this.messageDialogBoxService.show(warnings.join("\n"), this.enums.MESSAGE_DIALOG_BOX.OK);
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
                self.scope.$broadcast('GT_PROCESS_CHANGED');
                if (this.isInit) {
                    this.isInit = false;
                    this.navigateToState('app.gtprocess.gtprocesstoolcriteria', {}, true);
                }
            }
        });
    }

    formatFailedValidation(message, warningLangValue) {
        let failedValueString = message.split("=")[1];
        let errorMessage = "";
        errorMessage = warningLangValue;
        errorMessage = errorMessage.replace("%1%", failedValueString);
        return errorMessage;
    }

    reloadData(crit) {
        self = this;
        let request = {
            "businessUnit": self.userData.businessUnit,
            "gtsn":         crit.gtsn,
            "gtype":        this.domain.gtSelectRow.gtype,
            "status":       self.domain.calStatus,
            "stockRoom":    this.domain.gtSelectRow.stockRoom
        };
        this.dataService.getgtProcessData(request)
            .then(data => {
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.selectedGtProcessData = data.data;
                    self.domain.gtCalRecord = data.data.gtCalRecord;
                    self.domain.setToolCriteria(data.data.toolCriteria);
                    self.domain.setOperationStatusList(data.data.operationStatusList);
                    self.domain.gtToolUsageData = data.data.gtToolUsage == null ? [] : data.data.gtToolUsage;
                    self.domain.gtCritRequiredTools = data.data.requiredTools == null ? [] : data.data.requiredTools;
                    this.domain.gtSelectRow.inspStatus = "S";
                    this.domain.gtSelectRow.gtsn = crit.gtsn;
                    //this.navigateToState('app.gtprocess.gtprocessident');
                    this.navigateToState('app.gtprocess.gtprocesstoolcriteria', null, true);
                }
            });
    }

    getProcedureListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getProcedureListGridColumns( this.vari[0] );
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

    getProcedureListGridColumns(lang) {
        let columns = [
            {
                "alignment": "center",
                "dataField": 'pmType',
                "caption":   lang.PM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.PROCEDURE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_PM_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'intervalType',
                "caption":   lang.INTERVAL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "caption":   lang.CURRENT_INTERVAL
            },
            {
                "alignment": 'center',
                "dataField": 'pmLastIntervalCompleted',
                "caption":   lang.LAST_INTERVAL_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'pmIntervalFrequency',
                "caption":   lang.INTERVAL_FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'pmIntervalsDue',
                "caption":   lang.INTERVAL_DUE
            }
        ];
        return columns;
    }

    enableDisablePmType() {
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

    performAllPmDue() {
        for (let i = 0; i < this.pmTypeList.length; i++) {
            if (this.pmTypeList[i].available) {
                this.pmTypeList[i].selected = true;
            }
        }
        this.changeSelectionForInitGird();
    }

    resetToSelectedPm() {
        this.resetPmTypeList();
        this.enableDisablePmType();
    }

    changeSelectionForInitGird() {
        let selectedRowsInInitModal = [];
        let hasCheckedPmType = false;
        this.pmTypeList.forEach(pmType => {
            if (pmType.selected) {
                let matchedPMs = this.allPreventMaintenanceData.filter(item => item.pmType == pmType.name);
                selectedRowsInInitModal.push(...matchedPMs);
            }
            hasCheckedPmType |= pmType.selected;
        });
        this.enableInitOk = hasCheckedPmType;
        let dataGrid = getGridInstance(this.procedureCodeGridContainer);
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

    getMasterPreventiveMaintenance() {
        let params = {
            "toolNum":      this.domain.gtSelectRow.toolNum,
            "businessUnit": this.domain.gtSelectRow.businessUnit
        };
        return this.dataService.getgtMasterPreventiveMaintenance(params)
            .then(data=>{
                data = data.data;
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#gtWarn').modal('show');
                } else {
                    this.allPreventMaintenanceData = data.gtPreventMaintenanceList;
                }
            });
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.gtSelectRow) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navigateToState('app.gtprocess.gtprocesslist');
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            this.unlockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    subscribeRecordLockUpdate(gtRecord) {
        //GT process is implemented differently than other module.
        if (this.notificationService) {
            if (gtRecord && gtRecord.gtsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("GT" + gtRecord.gtsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("GT" + gtRecord.gtsn + this.userData.businessUnit, this);
        }
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveGtProcessDataToDb() {
        if (this.$state.current.name.includes("gtprocess.gtprocesspmresults") || this.$state.current.name.includes("gtprocess.gtprocesscaliresults")) {
            this.segmentScope.$broadcast('SAVE_DATA');
        } else {
            if (this.domain.recordEdited && this.domain.gtSelectRow.toolNum) {
                let gtProcessParams = {};
                gtProcessParams.businessUnit = this.domain.gtSelectRow.businessUnit;
                gtProcessParams.gtCalRecord = this.domain.gtProcessIdent;
                gtProcessParams.assetNumber = this.domain.gtSelectRow.toolNum;
                this.dataService.saveUpdateGtProcess(gtProcessParams).then(data => {
                    $log.info("saveUpdateGtProcess: ", data);
                    data = data.data;
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    navigateToState(stateName, params, reloadPage) {
        if (reloadPage) {
            this.$state.go(stateName, params, { "reload": stateName });
        } else {
            this.$state.go(stateName, params);
        }
    }

    getNcPwadmin() {
        if (this.objectIsEmpty(this.domain.ncPwadmin)) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getNcPwAdmin(params).then(data => {
                $log.info('get pwadmin: ', data);
                if (data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.domain.ncPwadmin = data.data.ncPwAdmin;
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
                angular.element('#initCalModal').modal('show');
            } else {
                this.runPreviewCrit();
            }
        }
    }

    runPreviewCrit(iobj) {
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
        let gridConfig = new GridController().getGridDefaultConfig();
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
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gtPreviewCritGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows(self.domain.gtPreviewCriteria[0], false);
            }
        };

        return gridConfig;
    }

    openPreviewCriteriaModal() {
        if (this.domain.gtSelectRow.inspStatus == 'W') {
            this.gtPreviewCritGridContainer = this.enums.GT_PREVIEW_CRIT_GRID_CONTAINER;
            this.gtPreviewCritGridConfig = this.getGtPreviewCritGridConfig(this);
            this.getPreviewCrit();
        } else {
            this.gtInspectMessage = this.vari[0].ONLY_WAITING_INSP_PREVIEW_WARRING;
            angular.element('#inspectionWarning').modal('show');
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

    unlockRecord ( gtsn, cleanup, hideLoadPanel ) {
        if (gtsn != 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       gtsn,
                "moduleCode":   "GT"
            };
            this.dataService.unLockRecord( params, cleanup, hideLoadPanel );
            this.updateLockStatus(0, false);
        }
    }

    lockRecord ( lockSn ) {
        if (lockSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "GT"
            };
            this.dataService.lockRecord(params).then( result => {
                if (result && result.data && result.data.lockStatus) {
                    if (result.data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data.lockStatus);
                        if (result.data.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("GT", lockSn);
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
                // this.domain.setSelectedViewOnlyStatus( false );
                // this.setReassignButton();
            });
        }
    }

    checkRecordLockStatus(lockSn) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "GT"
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
                                return this.updateRecordLockWithNewSession("GT", lockSn).then(() => {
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
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = angular.copy(message);
            this.domain.lockedByOther = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "GT", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.updateLockStatus(data.lockSn, false);
                },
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
                angular.element( '#inspectionWarning' ).modal( 'show' );
                return;
            } else if (this.domain.gtSelectRow.inspStatus == "S") {
                if (this.domain.gtSelectRow.ncsn) {
                    this.gtInspectMessage = this.vari[0].LINKED_NC_REVERSE_WARN;
                    angular.element( '#inspectionWarning' ).modal( 'show' );
                    return;
                } else if (this.domain.gtSelectRow.ncsn == null || this.domain.gtSelectRow.ncsn == 0) {
                    this.gtProcessYesNoMessage = this.vari[0].REVERSE_CALIBRATION_TO_W_WARNING;
                    this.ynSelect = "statusSToWWarn";
                    angular.element( '#gtProcesswarningMessYesNo' ).modal( 'show' );
                    return;
                }
            }
        }
    }

    clickWarningYes () {
        angular.element( '#gtProcesswarningMessYesNo' ).modal( 'hide' );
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
        angular.element( '#gtProcesswarningMessYesNo' ).modal( 'hide' );
        switch ( this.ynSelect ) {
            case "statusSToWWarn":
                break;
            default:
                this.doFocus();
                break;
        }
        this.ynSelect = "";
    }

    statusChange(gtStatusChange) {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn) {
            let params = {
                "gtRecordNewStatus": gtStatusChange,
                "calType":           this.domain.currentProcessChoice,
                "gtsn":              this.domain.gtSelectRow.gtsn,
                "toolNum":           this.domain.gtSelectRow.toolNum,
                "businessUnit":      this.domain.gtSelectRow.businessUnit
            };
            this.dataService.reverseCalibrationRecord(params).then(data =>{
                if (data.data.message) {
                    this.gtInspectMessage = data.data.message;
                    angular.element( '#inspectionWarning' ).modal( 'show' );
                } else {
                    if (this.$state.current.name.includes("app.gtprocess")) {
                        let gtsn = angular.copy(this.domain.gtSelectRow.gtsn);
                        this.domain.gtProcessListGridData = this.domain.gtProcessListGridData.filter(element => element.gtsn != gtsn);
                        // this.domain.gtSelectRow.inspStatus = "W";
                        // this.domain.gtSelectRow.gtsn = "";
                        this.$state.go( "app.gtprocess.gtprocesslist", {},  { "reload": 'app.gtprocess.gtprocesslist' } );
                    }
                }
            });
        }
    }

    changeRecord() {
        self = this;
        this.domain.gtSelectRow = this.domain.currentGtGridResults[this.domain.currentGtRecordIndex];

        let request = {
            "businessUnit": self.userData.businessUnit,
            "gtsn":         this.domain.gtSelectRow.gtsn,
            "gtype":        this.domain.gtSelectRow.gtype,
            "status":       self.domain.calStatus,
            "stockRoom":    this.domain.gtSelectRow.stockRoom
        };
        this.dataService.getgtProcessData(request)
            .then(data => {
                $log.info("changeRecord getgtProcessData: ", data);
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.selectedGtProcessData = data.data;
                    self.domain.gtCalRecord = data.data.gtCalRecord;
                    self.domain.gtToolUsageData = data.data.gtToolUsage == null ? [] : data.data.gtToolUsage;
                    self.domain.gtCritRequiredTools = data.data.requiredTools == null ? [] : data.data.requiredTools;
                    //self.domain.toolCriteria = data.data.toolCriteria;
                    self.domain.setToolCriteria(data.data.toolCriteria);
                    self.domain.setOperationStatusList(data.data.operationStatusList);
                    // super.setHeaderInfo(data.data.ncRecord, this.parentScope);
                    self.scope.$broadcast('GT_PROCESS_CHANGED');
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
        angular.element('#GtProcessReportModal').modal('show');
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
            let { form, allowPrint } = this.constructDownloadForm('GtProcessReport');
            if (allowPrint) {
                form.submit();
            }
            document.body.removeChild(form);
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

    constructDownloadForm(reportType) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "gt/get" + reportType;
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        let allowPrint = this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return {
            form,
            allowPrint
        };
    }

    emailReport() {
        openEmailReport(this, this.prepParamsForReport(), 'GtProcessReportRequestDTO');
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
        return params && params.toolNumList && params.toolNumList.length;
    }

    prepParamsForReport() {
        let params = {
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
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else  if (data.data.recordLock) {
                    this.updateLockStatus(data.data.recordLock.lockSn, false);
                }
            }
        });
    }
}
export default GtProcessController;
