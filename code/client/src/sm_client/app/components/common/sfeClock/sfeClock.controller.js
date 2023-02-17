// LINT_TAG 1391BD9AEF21F57103700EA280CCC4047CAD7F3C64C9E0E4376FEA319D485C87
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openTwoPaneForm } from '../twoPaneForm/twoPaneForm.controller';
import { openNonconformanceFindForm } from '../nonconformanceFindForm/nonconformanceFindForm.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import lodash from 'lodash';

var parentScope = {};
var scthis;

class SFEClockController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService, $timeout, messageDialogBoxService) {
        super('SFEClockController', dataService, $state, $q, $scope);

        scthis = this;

        this.$q = $q;
        this.dataService = dataService;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;

        this.sfeDomain = null;
        this.userId = null;

        this.deferred = null;

        this.clockState = null;
        this.laborType = null;
        this.ncNumber = null;
        this.ynBranch = "";
        this.formLoaded = {};

        this.loginAuthenticated = "";

        this.sfeClockGridContainer = 'sfeClockGridContainer';
        this.sfeClockGridConfig = null;
        this.sfeClockGridData = [];
        this.sfeClockGridOldData = [];
        this.sfeClockgridCanEdit = false;
        this.sfeMultiClockScreenViewOnly = false;
        this.fromAppHeader = false;
        this.multiClockedInPendingData = [];
        this.selectedStepInSfeClockModalGrid = [];
        $log.info("SFEClockController: ", scthis);
    }

    sfeClockMultiCancel() {
        angular.element("#sfeClockMultiModal").modal("hide");
        this.refreshMultiClockState();
        let val = {
            "userId":    null,
            "message":   null,
            "clockedOn": false
        };
        this.deferred.resolve(val);
    }

    sfeClockOnModalCancel() {
        angular.element("#sfeClockOnModal").modal("hide");
        this.setFocusToBarcodeInput("barCodeInput");
        let val = {
            "userId":    this.userId,
            "message":   null,
            "clockedOn": false
        };
        this.deferred.resolve(val);
    }

    sfeClockOnModalOK() {
        $log.info("sfeClockOnModalOK: ", this.doExtendChecks);
        if (this.doExtendChecks) {
            this.extendChecks();
        } else {
            angular.element("#sfeClockOnModal").modal("hide");
            let self = this;
            let priorOpCompleted = this.priorStepOrdersIncomplete(this.sfeDomain.currentOperationInfo.woOperationStepRecord, this.sfeDomain.originalOperationGridData);
            if (this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && priorOpCompleted != null) {
                this.warningMessage = this.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE;
                this.getOpCodeFailiedDataGridConfig("incompOpGridContainerSfeClock");
                $("#incompOpGridContainerSfeClock").dxDataGrid({
                    "dataSource": {
                        "store": {
                            "data": this.failedOpCodeList
                        }
                    }
                });
                angular.element('#sfeClockWarningWithGrid').modal('show');
            } else {
                this.serverClockOn().then(data => {
                    if (data.data.message) {
                        self.warningMessage = self.getVariMessage(data.data.message);
                        self.failOnWarn = true;
                        angular.element('#sfeClockWarning').modal('show');
                    } else {
                        if (data.data.clockedOnOperationStatusChanged && data.data.clockedOnOperationStatus && ( data.data.clockedOnOperation == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                            this.updateSelectedOperationStatus(data.data.clockedOnOperationStatus);
                        }
                        // resolve
                        let val = {
                            "userId":    this.userId,
                            "message":   null,
                            "clockedOn": true
                        };
                        this.refreshMultiClockState();
                        this.deferred.resolve(val);
                    }
                });
                this.setFocusToBarcodeInput("barCodeInput");
            }
        }
    }

    extendChecks() {
        $log.info("extendChecks");
        let currentOp = this.sfeDomain.currentOperationInfo;
        let params = {
            "workOrder":    this.sfeDomain.selectedWorkOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
            "operation":    currentOp.woOperationStepRecord.operationCode,
            "stepOrder":    currentOp.woOperationStepRecord.stepOrder,
            "subStepOrder": currentOp.woOperationStepRecord.stepOrderSub,
            "controlMfg":   currentOp.operation.opControlManufacturing
        };
        var self = this;
        this.dataService.getGSerialAssignRecords(params).then(data => {
            if (data.data.message) {
                self.warningMessage = this.getVariMessage(data.data.message);
                self.failOnWarn = true;
                angular.element("#sfeClockOnModal").modal("hide");
                angular.element('#sfeClockWarning').modal('show');
            } else {
                if (data.data.serializedWorkOrder == true) {
                    self.assigned = [];
                    self.unassigned = data.data.gSerialUnassigned;
                    //if only one unassigned serial number then don't open serial number selection(openTwoPaneForm)
                    if (self.unassigned.length > 1) {
                        let minLeft = 0;
                        let minRight = 1;
                        let lrparams = {
                            "title":        self.vari[0].ALLOCATED_SN_FROM_WO,
                            "itemOneTitle": self.vari[0].PART_NUMBER,
                            "itemOne":      self.sfeDomain.selectedWorkOrderData.partNumber,
                            "itemTwoTitle": self.vari[0].WORK_ORDER,
                            "itemTwo":      self.sfeDomain.selectedWorkOrderData.workOrder,
                            "leftTitle":    self.vari[0].UNASSIGNED,
                            "leftItems":    self.unassigned,
                            "rightTitle":   self.vari[0].ASSIGNED,
                            "rightItems":   self.assigned,
                            "minLeft":      minLeft,
                            "minRight":     minRight
                        };
                        openTwoPaneForm(self, lrparams);
                        angular.element("#twoPaneForm").modal("show");
                    } else {
                        self.assigned = self.unassigned;
                        self.clockOnValidateSerialNumbers();
                    }
                } else {
                    let priorOpCompleted = self.priorStepOrdersIncomplete(self.sfeDomain.currentOperationInfo.woOperationStepRecord, this.sfeDomain.originalOperationGridData);
                    if (self.sfeDomain.currentOperationInfo.operation && self.sfeDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && priorOpCompleted != null) {
                        // self.warningMessage = self.vari[0].WARN_PREVENT_PRIOR_NON_SERIALIZED.replace("%1%", priorOpCompleted);
                        self.warningMessage = self.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE;
                        self.failOnWarn = true;
                        if (this.multiFlag) {
                            angular.element("#sfeClockMultiModal").modal("hide");
                        } else {
                            angular.element("#sfeClockOnModal").modal("hide");
                        }
                        this.getOpCodeFailiedDataGridConfig("incompOpGridContainerSfeClock");
                        $("#incompOpGridContainerSfeClock").dxDataGrid({
                            "dataSource": {
                                "store": {
                                    "data": this.failedOpCodeList
                                }
                            }
                        });
                        angular.element('#sfeClockWarningWithGrid').modal('show');
                    } else {
                        this.doExtendChecks = false;
                        if (this.multiFlag) {
                            this.sfeMultiClockProcessInternalClockInBeforeSave(this.multiClockedInPendingData);
                        } else {
                            this.sfeClockOnModalOK();
                        }
                    }
                }
            }
        });
    }

    twoPaneDone() {
        $log.info("twoPaneDone");
        this.clockOnValidateSerialNumbers();
    }

    clockOnValidateSerialNumbers() {
        $log.info("clockOnValidateSerialNumbers");
        let currentOp = this.sfeDomain.currentOperationInfo;
        var params = {
            "workOrder":     this.sfeDomain.selectedWorkOrderData.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "operation":     currentOp.woOperationStepRecord.operationCode,
            "stepOrder":     currentOp.woOperationStepRecord.stepOrder,
            "subStepOrder":  currentOp.woOperationStepRecord.stepOrderSub,
            "serialNumbers": this.assigned,
        };
        let nextIdx = 1 + this.sfeDomain.opGridResults.indexOf(currentOp.woOperationStepRecord);
        let nextOp = this.sfeDomain.opGridResults[nextIdx];
        if (nextOp) {
            params.nextOperation = nextOp.operationCode;
            params.nextStepOrder = nextOp.stepOrder;
            params.nextStepOrderSub = nextOp.stepOrderSub;
        }
        var self = this;
        this.dataService.clockOnValidation(params).then(data => {
            $log.info("clockOnValidation: ", data);
            if (data.data.message) {
                self.warningMessage = this.getVariMessage(data.data.message);
                self.failOnWarn = true;
                if (this.multiFlag) {
                    angular.element("#sfeClockMultiModal").modal("hide");
                } else {
                    angular.element("#sfeClockOnModal").modal("hide");
                }
                angular.element('#sfeClockWarning').modal('show');
            } else {
                self.sfeDomain.currentOperationInfo.operation.serialValidate = data.data;
                if (self.sfeDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && data.data.failedOpList.length > 0) {
                    // self.warningMessage = self.vari[0].WARN_PREVENT_PRIOR_SERIALIZED.replace("%1%", data.data.compPriorSerial.toString());
                    self.warningMessage = self.vari[0].WARN_PREVENT_PRIOR_SERIALIZED_SIMPLE;
                    self.failOnWarn = true;
                    this.getOpCodeFailiedDataGridConfig("incompOpGridContainerSfeClock");
                    $("#incompOpGridContainerSfeClock").dxDataGrid({
                        "dataSource": {
                            "store": {
                                "data": data.data.failedOpList
                            }
                        }
                    });
                    angular.element('#sfeClockWarningWithGrid').modal('show');
                } else {
                    if (self.sfeDomain.currentOperationInfo.operation.warnOfOpenNc == "T" && (data.data.openNcList.length > 0)) {
                        self.warningMessage = self.vari[0].WARN_MSG_WHEN_OPEN_NC.replace("%1%", data.data.openNcList.toString());
                        self.ynBranch = 'WarnClockOn';
                        angular.element("#sfeClockYesNoModal").modal("show");
                    } else if (self.sfeDomain.currentOperationInfo.operation.allowProWOpennc == "F" && (data.data.openNcList.length > 0)) {
                        self.warningMessage = self.vari[0].ALLOW_PROCESS_WHEN_OPEN_NC_MSG.replace("%1%", data.data.openNcList.toString());
                        if (self.multiFlag) {
                            angular.element("#sfeClockMultiModal").modal("hide");
                        } else {
                            angular.element("#sfeClockOnModal").modal("hide");
                        }
                        self.failOnWarn = true;
                        angular.element("#sfeClockWarning").modal("show");
                    } else {
                        self.doExtendChecks = false;
                        self.sfeClockOnModalOK();
                    }
                }
            }
        });
    }

    priorStepOrdersIncomplete(row, gridData) {
        let response = null;
        if (this.sfeDomain.currentOperationInfo || this.sfeDomain.originalOperationGridData) {
            return response;
        }
        this.failedOpCodeList = [];
        if (row && gridData && gridData.length > 1) {
            let selectedRowIndex = gridData.indexOf(row);
            for (let i = 0; i < selectedRowIndex; i++) {
                if (gridData[i].operationStatus != "C") {
                    response = gridData[i].operationCode;
                    this.failedOpCodeList.push(this.buildfailedOpCode(gridData[i]));
                    // break;
                }
            }
        }
        return response;
    }

    openMultiClockModal() {
        $log.info("openMultiClockModal");
        this.laborType = "REG";
        this.isLoginDisabled = false;
        this.loginid = this.userData.loginId;
        this.loginAuthenticated = this.loginid;
        this.isPwDisabled = true;
        this.isNcNumberDisabled = true;
        this.laborTypeDisable = false;
        this.isNcNumberDisabled = true;
        this.multiFlag = true;
        this.ncNumber = "";

        if (this.fromAppHeader) {
            this.currentWorkOrderChargesOnly = false;
            this.currentWorkOrderChargesOnlyViewOnly = true;
            if (!this.$state.current.name.includes('app.shopfloorexecution')) {
                this.currentWorkOrderChargesOnlyViewOnly = true;
            } else {
                if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.selectedWorkOrderData.workOrder) {
                    this.currentWorkOrderChargesOnly = true;
                    this.currentWorkOrderChargesOnlyViewOnly = false;
                }
            }
        }

        if (this.sfeDomain.currentOperationInfo && this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.reworkStep == "T") {
            this.laborType = "REW";
            this.isNcNumberDisabled = false;
            this.laborTypeDisable = true;
        }
        angular.element("#sfeClockMultiModal").modal("show");
    }

    sfeClockMultiOn() {
        $log.info("sfeClockMultiOn");
        if (this.timeChargeType == 'L' && !this.validateLessSerialOnSelectedWorkOrderBeforeClockingOn() && !this.fromGroupManagement) {
            return;
        }
        if (this.checkAuthenticationMulti()) {
            this.dataService.getCurrentDBTime()
                .then(result => this.insertNewClockedInRecordInGrid(result.data.currentDate));
        }
    }

    validateClockMultiOn(newRecord) {
        const existingRecord = this.sfeClockGridData
            .find(timeEntry => timeEntry.loginid == this.loginid && (timeEntry.transactType == 'I' || timeEntry.modified)
                && newRecord.workOrder == timeEntry.workOrder && newRecord.stepOrder == timeEntry.stepOrder && newRecord.stepOrderSub == timeEntry.stepOrderSub);
        if (existingRecord) {
            if (!this.fromGroupManagement) {
                this.messageDialogBoxService
                    .show(this.getVariMessage('ALREADY_CLOCKED_ON_OR_UNCONFIRMED_CHANGE_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            return false;
        }
        return true;
    }

    getNewClockRec(currentDateTime, wORelatedData, stepOrderRealtedData) {
        let newRecord = this.newClockRec(currentDateTime, wORelatedData, stepOrderRealtedData);
        newRecord.modified = true;
        newRecord.loginid = this.loginid;
        newRecord.onFlag = true;
        return newRecord;
    }

    validateNewClockDataAndAddToGrid(newRecord) {
        if (this.validateClockMultiOn(newRecord)) {
            this.sfeClockGridData.push(newRecord);
            this.sfeClockGridOldData.push(newRecord);
            this.confirmButtonDisabled = false;
        }
    }

    insertNewClockedInRecordInGrid(currentDateTime) {
        if (this.fromGroupManagement) {
            let groupManagementGridData = this.sfeDomain.groupManagementWoGridData;
            for ( let i = 0; i < groupManagementGridData.length; i++ ) {
                let newRecord = this.getNewClockRec(currentDateTime, groupManagementGridData[i], groupManagementGridData[i]);
                this.validateNewClockDataAndAddToGrid(newRecord);
            }
            this.confirmButtonDisabled = !(this.sfeClockGridData.length > 0);
            let dataGrid = getGridInstance(this.sfeClockGridContainer);
            dataGrid.selectAll();
        } else {
            let newRecord = this.getNewClockRec(currentDateTime, this.sfeDomain.selectedWorkOrderData, this.sfeDomain.currentOperationInfo.woOperationStepRecord);
            if (this.isForExternalDataSend) {
                newRecord.timeChargeType = this.timeChargeType;
                if (this.timeChargeType == "L") {
                    let nullableColumns = [ "stepOrder", "stepOrderSub" ];
                    nullableColumns.forEach(column => newRecord[column] = newRecord[column] == 0 ? null : newRecord[column]);
                } else {
                    this.clearFieldsForNonLaborChargeType(newRecord);
                }
            }
            this.validateNewClockDataAndAddToGrid(newRecord);
        }
    }

    clearFieldsForNonLaborChargeType(newRecord) {
        const fieldsNeedToBeNull = [ "stepOrder", "stepOrderSub", "workOrder", "orgId" ];
        fieldsNeedToBeNull.forEach(key => newRecord[key] = null);
        newRecord.stepOrderSub = 0;
    }

    sfeClockMultiOff() {
        $log.info("sfeClockMultiOff");
        let rows = gridGetSelectedRowsDataAll(this.sfeClockGridContainer);
        if (rows.length && this.validateClockMultiOff(rows)) {
            rows.forEach(row => {
                row.transactType = "O";
                row.onFlag = false;
                row.highlightGray = true;
                row.modified = true;
            });

            let gridInstance = getGridInstance( this.sfeClockGridContainer );
            if ( gridInstance ) {
                gridInstance.clearSelection();
                gridInstance.repaint();
            }

            this.confirmButtonDisabled = false;
        }
    }

    validateClockMultiOff(rows) {
        if (this.canClockOffAnyUser) {
            return true;
        } else if (this.checkAuthenticationMulti() &&
            this.validateNoneOfTheSelectedRowsHaveUnconfirmedClockIn(rows) &&
            this.validateSelectedRowsHaveSameLogin(rows)) {
            return true;
        }
        return false;
    }

    validateNoneOfTheSelectedRowsHaveUnconfirmedClockIn(rows) {
        if (rows.find(row => row.transactType == "I" && row.modified)) {
            this.messageDialogBoxService.show(this.getVariMessage("THE_RECORD_CANNOT_BE_CLOCKED_OFF_UNTIL_CONFIRM"),
                this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    validateSelectedRowsHaveSameLogin(rows) {
        let rowsToDeselect = rows.filter(row => row.loginid != this.loginid);
        if (rowsToDeselect.length > 0) {
            let gridInstance = getGridInstance( this.sfeClockGridContainer );
            if ( gridInstance ) {
                gridInstance.deselectRows(rowsToDeselect);
                this.messageDialogBoxService.show(this.getVariMessage("ON_OR_MORE_LOGIN_ID_ARE_DIFFERENT"),
                    this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            return false;
        }
        return true;
    }

    checkAuthenticationMulti() {
        if (!this.loginAuthenticated) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_AUTHENTICATE_FIRST"), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => $("#pwInput").trigger('focus'));
            return false;
        }
        return true;
    }

    getModifiedClockOnDataList() {
        return this.sfeClockGridData.filter(row => row.modified && row.onFlag);
    }

    getModifiedClockOnLaborDataList() {
        return this.sfeClockGridData.filter(row => row.modified && row.onFlag && row.timeChargeType === 'L');
    }

    getModifiedClockOnNonLaborDataList() {
        return this.sfeClockGridData.filter(row => row.modified && row.onFlag && row.timeChargeType != 'L');
    }

    getModifiedClockOffDataList() {
        return this.sfeClockGridData.filter(row => row.modified && !row.onFlag);
    }

    getModifiedClockOffLaborDataList() {
        return this.sfeClockGridData.filter(row => row.modified && !row.onFlag && row.timeChargeType === 'L');
    }

    getModifiedClockOffNonLaborDataList() {
        return this.sfeClockGridData.filter(row => row.modified && !row.onFlag && row.timeChargeType != 'L');
    }

    sfeMultiClockSaveForExternal() {
        const externalClockInDataList = this.getModifiedClockOnNonLaborDataList();
        const externalClockOutDataList = this.getModifiedClockOffNonLaborDataList();
        if (lodash.isEmpty(externalClockInDataList)
            && lodash.isEmpty(externalClockOutDataList)) {
            return Promise.resolve(false);
        }
        let params = {
            "externalClockInDataList":  externalClockInDataList,
            "externalClockOutDataList": externalClockOutDataList,
            "businessUnit":             this.userData.businessUnit,
            "loginAuthenticated":       this.loginAuthenticated
        };
        return this.dataService.externalClockInOut(params).then(result => {
            let reload = true;
            let data = result.data;
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                if (data.message.includes("External Clock API Call Error")) {
                    this.markClockedOffRecords([ externalClockOutDataList ]);
                    reload = true;
                } else {
                    reload = false;
                }
            } else {
                this.markClockedOffRecords(externalClockOutDataList);
            }
            return reload;
        });
    }

    async sfeMultiClockSaveInternalClockOffRecords(clockedOffRecords) {
        let success = true;
        let params = {
            "businessUnit":       this.userData.businessUnit,
            "sfeClockList":       clockedOffRecords,
            "loginAuthenticated": this.loginAuthenticated
        };
        const result = await this.dataService.saveMultiClockOffRecords(params);
        let data = result.data;
        if (data.message) {
            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            success = false;
        } else if (data.success) {
            this.markClockedOffRecords(clockedOffRecords);
        }
        return success;
    }

    async sfeMultiClockSaveForInternal() {
        const clockInDataList = this.getModifiedClockOnLaborDataList();
        const clockOutDataList = this.getModifiedClockOffLaborDataList();
        if (clockOutDataList.length &&
            !await this.sfeMultiClockSaveInternalClockOffRecords(clockOutDataList)) {
            return false;
        }
        if (!this.fromGroupManagement) {
            if (clockInDataList.length) {
                const noError = await this.getState(true, true);
                if (noError) {
                    this.sfeMultiClockProcessInternalClockInBeforeSave(clockInDataList);
                }
                return false;
            }
        } else {
            let stepListToGetClockState = [];
            let groupManagementGridData = this.sfeDomain.groupManagementWoGridData;
            let tempSelectedStepInSfeClockModalGrid = this.selectedStepInSfeClockModalGrid;
            for ( let i = 0 ; i < groupManagementGridData.length; i++ ) {
                let isRowSelected = tempSelectedStepInSfeClockModalGrid.find(item => {
                    return this.areStepsEqual(item, groupManagementGridData[i]);
                });
                if (!isRowSelected) {
                    continue;
                }
                tempSelectedStepInSfeClockModalGrid = tempSelectedStepInSfeClockModalGrid.filter(row => {
                    return !this.areStepsEqual(row, groupManagementGridData[i]);
                });
                if (this.userData.businessUnitObj.gBusinessUnitExt.prvntNonHostStepLaborChrg == 'T' && groupManagementGridData[i].fromHost != 'T') {
                    this.messageDialogBoxService.show(this.couldNotClockOntoNonHostWarningMessage(groupManagementGridData[i]), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    stepListToGetClockState.push(groupManagementGridData[i]);
                }
            }
            const noError = await this.getClockStateForAllRow(stepListToGetClockState);
            if (noError) {
                let stepListToClockIn = [];
                this.onlyProcessNotClockedInSteps(stepListToGetClockState, stepListToClockIn);
            }
            return false;
        }
        return true;
    }

    onlyProcessNotClockedInSteps(stepListToGetClockState, stepListToClockIn, index = 0) {
        let alreadyHaveClockedInRecord = false;
        if (index == stepListToGetClockState.length) {
            if (stepListToClockIn.length) {
                this.sfeClockInFromGroupManagement(stepListToClockIn, stepListToGetClockState);
            } else {
                angular.element('#sfeClockMultiModal').modal('hide');
            }
            return;
        }
        lodash.forEach(this.multipleStepClockState, row => {
            if (this.areStepsEqual(row.clock, stepListToGetClockState[index]) && row.clock.transactType === 'I') {
                alreadyHaveClockedInRecord = true;
            }
        });
        if (alreadyHaveClockedInRecord) {
            this.messageDialogBoxService.show(this.couldNotClockOntoAlreadyClockedInStep(stepListToGetClockState[index]), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.onlyProcessNotClockedInSteps(stepListToGetClockState, stepListToClockIn, index + 1);
            });
        } else {
            stepListToClockIn.push(lodash.find(this.selectedStepInSfeClockModalGrid, data => {
                return this.areStepsEqual(data, stepListToGetClockState[index]) && data.modified && data.onFlag && data.timeChargeType === 'L';
            }));
            this.onlyProcessNotClockedInSteps(stepListToGetClockState, stepListToClockIn, index + 1);
        }
    }

    areStepsEqual(firstStep, secondStep, ignoreBusinessUnit = false) {
        return firstStep && secondStep && firstStep.workOrder === secondStep.workOrder && firstStep.operationCode === secondStep.operationCode
            && (firstStep.stepOrder ? firstStep.stepOrder : 0) === (secondStep.stepOrder ? secondStep.stepOrder : 0)
            && (firstStep.stepOrderSub ? firstStep.stepOrderSub : null) === (secondStep.stepOrderSub ? secondStep.stepOrderSub : null)
            && (ignoreBusinessUnit || firstStep.businessUnit === secondStep.businessUnit);
    }

    checkStepsEqualWithoutBuOpCode(firstStep, secondStep) {
        return firstStep && secondStep && firstStep.workOrder === secondStep.workOrder
            && (firstStep.stepOrder ? firstStep.stepOrder : 0) === (secondStep.stepOrder ? secondStep.stepOrder : 0)
            && (firstStep.stepOrderSub ? firstStep.stepOrderSub : null) === (secondStep.stepOrderSub ? secondStep.stepOrderSub : null);
    }

    getClockStateForAllRow(stepListToGetClockState) {
        let paramsList = [];
        for ( let i = 0; i < stepListToGetClockState.length; i++ ) {
            let object =  {};
            object.loginId = this.userData.loginId;
            object.businessUnit = this.userData.businessUnit;
            object.workOrder = stepListToGetClockState[i].workOrder;
            object.operationCode = stepListToGetClockState[i].operationCode;
            object.stepOrder = stepListToGetClockState[i].stepOrder ? stepListToGetClockState[i].stepOrder : 0;
            object.stepOrderSub = stepListToGetClockState[i].stepOrderSub ? stepListToGetClockState[i].stepOrderSub : null;
            paramsList.push(object);
        }
        let param = {
            "sfeClockMultipleStep": paramsList
        };

        let self = this;
        return this.dataService.getClockStateForMultipleStep(param).then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                self.failOnWarn = true;
                angular.element('#sfeClockWarning').modal('show');
                return false;
            } else {
                self.multipleStepClockState = data.data.sfeClockStateForMultipleStepList;
                return true;
            }
        });
    }

    sfeMultiCLockSaveForInternalSingleClockIn(sfeClock) {
        let params = {
            "sfeClock":           sfeClock,
            "gWorkOrderStep":     this.getGWorkOrderStepForRequest(this.sfeDomain.selectedWorkOrderData, this.sfeDomain.currentOperationInfo.woOperationStepRecord),
            "loginAuthenticated": this.loginAuthenticated
        };

        return this.dataService.saveClockOnClockOffData(params).then(data => {
            let clockedOnOperationStatus = null;
            let message = data.data.message;
            if (data.data.message) {
                message = data.data.message;
            } else {
                if (data.data.clockedOnOperationStatusChanged
                    && data.data.clockedOnOperationStatus
                    && ( data.data.clockedOnOperation == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                    clockedOnOperationStatus = data.data.clockedOnOperationStatus;
                }
                if (data.data.updatedSfeClockData) {
                    lodash.merge(sfeClock, data.data.updatedSfeClockData);
                    sfeClock.modified = false;
                    delete sfeClock.onFlag;
                }
            }
            return { clockedOnOperationStatus, message };
        });
    }

    async sfeClockInForMultipleStep(clockInDataList, selectedRowGroupManagementDataList) {
        let paramsList = [];
        for ( let i = 0; i < selectedRowGroupManagementDataList.length; i++ ) {
            let sfeClock = clockInDataList.find(item => {
                return this.areStepsEqual(item, selectedRowGroupManagementDataList[i]) && item.modified && item.onFlag && item.timeChargeType === 'L';
            });
            if (sfeClock) {
                let params = {
                    "sfeClock":           sfeClock,
                    "gWorkOrderStep":     this.getGWorkOrderStepForRequest(selectedRowGroupManagementDataList[i], selectedRowGroupManagementDataList[i]),
                    "loginAuthenticated": this.loginAuthenticated
                };
                paramsList.push(params);
            }
        }
        let params = {
            "multipleClockOnClockOffDataList": paramsList
        };

        let data = await this.dataService.saveMultipleClockOnClockOffData(params);
        let clockOnClockOffDataList = data.data.sfeClockMultipleOnOffDataList;
        let message = data.data.message;
        return { message, clockOnClockOffDataList };
    }

    async sfeClockInFromGroupManagement(clockInDataList, selectedRowGroupManagementData) {
        if (clockInDataList == null) {
            clockInDataList = [];
        }
        let responses = await this.sfeClockInForMultipleStep(clockInDataList, selectedRowGroupManagementData);
        let message = null;
        if (responses.message) {
            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                angular.element('#sfeClockMultiModal').modal('hide');
                if (this.deferred) {
                    this.deferred.resolve({
                        "userId":    this.userId,
                        "message":   this.getVariMessage(message),
                        "clockedIn": false
                    });
                }
            });
            return;
        }
        responses.clockOnClockOffDataList.forEach(element => {
            if (element.message) {
                message = this.concatMessage(message, this.getVariMessage(element.message));
            } else {
                if (element.updatedSfeClockData) {
                    let sfeClock = clockInDataList.find(item => {
                        return this.areStepsEqual(item, element.updatedSfeClockData);
                    });
                    if (sfeClock) {
                        lodash.merge(sfeClock, element.updatedSfeClockData);
                        sfeClock.modified = false;
                        delete sfeClock.onFlag;
                    }
                }
            }
        });
        if (message) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {});
        }
        angular.element('#sfeClockMultiModal').modal('hide');
        this.confirmButtonDisabled = true;
        if (this.deferred) {
            const userId = clockInDataList.length > 0 ? clockInDataList[0].loginid : this.userId;
            this.deferred.resolve({
                "userId":    userId,
                "message":   message,
                "clockedIn": true // currenlty there is no use. so we are set clockedIn as true.If need to use then change logically if needed
            });
        }
    }

    concatMessage(prevMessage, newMessage) {
        if (!prevMessage) {
            return newMessage;
        } else {
            return prevMessage + '\n\n' + newMessage;
        }
    }

    sfeMultiClockSaveAllInternalClockInRecord(clockInDataList) {
        if (clockInDataList == null) {
            clockInDataList = [];
        }
        let promises = clockInDataList.map(sfeClock => this.sfeMultiCLockSaveForInternalSingleClockIn(sfeClock));
        return Promise.all(promises)
            .then(responses => {
                const clockedOnOperationStatus = responses.map(r => r.clockedOnOperationStatus).reduce((previous, current) => current == null ? previous : current,
                    null);
                const message = responses.map(r => r.message).reduce((previous, current) => current == null ? previous : current,
                    null);
                if (clockedOnOperationStatus) {
                    if (parentScope.startOperationIfNotStarted) {
                        parentScope.startOperationIfNotStarted();
                    }
                    this.updateSelectedOperationStatus(clockedOnOperationStatus);
                }
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        angular.element('#sfeClockMultiModal').modal('hide');
                        if (this.deferred) {
                            this.deferred.resolve({
                                "userId":    this.userId,
                                "message":   this.getVariMessage(message),
                                "clockedIn": false
                            });
                        }
                    });
                } else {
                    angular.element('#sfeClockMultiModal').modal('hide');
                    this.refreshMultiClockState();
                    if (this.deferred) {
                        const userId = clockInDataList.length > 0 ? clockInDataList[0].loginid : this.userId;

                        this.deferred.resolve({
                            "userId":    userId,
                            "message":   null,
                            "clockedIn": true
                        });
                    }
                }
            });
    }

    sfeMultiClockProcessInternalClockInBeforeSave(clockInDataList, noCheckRequired) {
        const alreadyHaveClockedInRecord = this.clockState && this.clockState.transactType == "I";
        this.multiClockedInPendingData = clockInDataList;
        if (noCheckRequired ||
            this.userData.businessUnitObj.allowClockMultipleOp == 'T' ||
            this.sfeDomain.offClockOffWarn ||
            (!alreadyHaveClockedInRecord && !this.doExtendChecks)) {
            this.sfeMultiClockSaveAllInternalClockInRecord(clockInDataList);
        } else if (alreadyHaveClockedInRecord) {
            this.ynBranch = 'CheckClockOffMulti';
            let t = this.vari[0].CLOCK_OFF_WARNING_MSG;
            this.warningMessage = t.replace("%1%", this.clockState.operationCode);
            this.warningMessage = this.warningMessage.replace( "%2%", this.clockState.stepOrder);
            this.warningMessage = this.warningMessage.replace( "%3%", this.clockState.stepOrderSub);
            angular.element("#sfeClockYesNoModal").modal("show");
        } else if (this.doExtendChecks) {
            this.ynBranch = 'CheckClockOffMulti';
            this.extendChecks();
        }
    }

    sfeClockMultiOK() {
        $log.info("sfeClockMultiOK");
        angular.element("#sfeClockOnModal").modal("hide");
        let priorOpCompleted = this.priorStepOrdersIncomplete(lodash.get(this, "sfeDomain.currentOperationInfo.woOperationStepRecord", null), lodash.get(this, "sfeDomain.originalOperationGridData", []));
        if (!this.fromGroupManagement && this.sfeDomain.currentOperationInfo &&
            this.sfeDomain.currentOperationInfo.operation &&
            this.sfeDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && priorOpCompleted != null) {
            this.warningMessage = this.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE;
            this.getOpCodeFailiedDataGridConfig("incompOpGridContainerSfeClock");
            $("#incompOpGridContainerSfeClock").dxDataGrid({
                "dataSource": {
                    "store": {
                        "data": this.failedOpCodeList
                    }
                }
            });
            angular.element('#sfeClockWarningWithGrid').modal('show');
        } else {
            const clockedInRecords = this.getModifiedClockOnDataList().length;
            let clockDataSavePromises = [];

            if (this.isForExternalDataSend) {
                //from application header clock button
                clockDataSavePromises.push(this.sfeMultiClockSaveForInternal());
                if (this.userData.businessUnitObj.gBusinessUnitExt.sendLaborChargingDataExt == 'T') {
                    clockDataSavePromises.push(this.sfeMultiClockSaveForExternal());
                }
            } else {
                clockDataSavePromises.push(this.sfeMultiClockSaveForInternal());
            }

            Promise.all(clockDataSavePromises).then(reloads => {
                let reloadClockGrid = false;
                reloads.forEach(reload => reloadClockGrid = reloadClockGrid || reload);
                if (reloadClockGrid) {
                    this.refreshMultiClockState();
                    $('#sfeClockMultiModal').modal('hide');
                    if (this.deferred) {
                        const userId = clockedInRecords.length > 0 ? clockedInRecords[0].loginid : this.userId;
                        this.deferred.resolve({
                            "userId":    userId,
                            "message":   null,
                            "clockedIn": clockedInRecords.length > 0
                        });
                    }
                }
            });
        }
    }

    sfeClockAuth() {
        $log.info("sfeClockAuth");
        let params = {};
        params.loginId = this.loginid;
        params.password = this.password;
        this.dataService.loginAuthenticate(params).then( result => {
            $log.info("loginAuthenticate result: ", result);
            let data = result.data;
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                setTimeout( () => {
                    $("#pwInput").focus();
                }, 0);
            } else {
                this.loginAuthenticated = data.loginId;
                this.password = "";
                if (this.fromAppHeader) {
                    let params = {
                        "businessUnit": this.userData.businessUnit,
                        "loginId":      this.loginAuthenticated
                    };
                    this.dataService.getExtClockedInDataForCurrentLoggedInUser(params).then(result => {
                        let data = result.data;
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.sfeClockGridData = data.externalClockData ? data.externalClockData : [];
                            if (data.sfeClockData) {
                                this.sfeClockGridData = this.sfeClockGridData.concat(data.sfeClockData);
                            }
                            this.sfeClockGridOldData = lodash.cloneDeep(this.sfeClockGridData);
                            this.applyFilterToSfeClockData();
                            let gridInstance = getGridInstance(this.sfeClockGridContainer);
                            gridInstance.refresh();
                        }
                    });
                } else {
                    this.loginAuthenticated = data.loginId;
                    let params = {
                        "workOrderStepOrderStepOrderSubList": this.getWOstepOrderStepOrderSubList(),
                        "businessUnit":                       this.userData.businessUnit,
                        "operationCode":                      this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode,
                        "allowViewAllWorkOrderTime":          this.sfeDomain.sfePwAdmin.allowViewAllWorkOrderTime,
                        "loginId":                            this.loginAuthenticated
                    };

                    let self = this;
                    this.dataService.getClockedInForWOStep(params).then( result => {
                        $log.info("getClockedInForWOStep result: ", result);
                        let data = result.data;
                        if ( data.message) {
                            self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                            let val = {
                                "userId":  null,
                                "message": this.getVariMessage(data.message)
                            };
                        } else {
                            self.sfeClockGridData = data.sfeClockData ? data.sfeClockData : [];
                            self.setDefaultTimeChargeTypeForSfeClock(self.sfeClockGridData);
                            let gridInstance = getGridInstance(this.sfeClockGridContainer);
                            gridInstance.refresh();
                        }
                    });
                }
            }
        });
    }

    loginChanged() {
        this.loginid = this.loginid.toLowerCase();
        if (this.loginid != this.userData.loginId) {
            // this.loginAuthenticated = "";
            this.isPwDisabled = false;
        } else {
            this.loginAuthenticated = this.userData.loginId;
            this.isPwDisabled = true;
        }
    }

    openSfeClockOnModal() {
        $log.info("openSfeClockOnModal");
        this.laborType = "REG";
        this.isNcNumberDisabled = true;
        this.laborTypeDisable = false;
        this.externalApiEnabled = lodash.get(this, "userData.businessUnitObj.gBusinessUnitExt.sendLaborChargingDataExt", "F") == "T";
        this.isNcNumberDisabled = true;

        if (this.fromAppHeader) {
            this.currentWorkOrderChargesOnly = false;
            if (!this.$state.current.name.includes('app.shopfloorexecution')) {
                this.currentWorkOrderChargesOnlyViewOnly = true;
            } else {
                if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.selectedWorkOrderData.workOrder) {
                    this.currentWorkOrderChargesOnly = true;
                    this.currentWorkOrderChargesOnlyViewOnly = false;
                }
            }
        }

        if (this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.reworkStep == "T") {
            this.laborType = "REW";
            this.isNcNumberDisabled = false;
            this.laborTypeDisable = true;
        }
        angular.element("#sfeClockOnModal").modal("show");
        this.setFocusToBarcodeInput("barCodeInputSfeClockOnModal");
    }

    newClockRec(currentDateTime, wORelatedData, stepOrderRealtedData) {
        let sfeClock = {
            "clockSn":        0,
            "loginid":        this.userId,
            "workOrder":      wORelatedData ? wORelatedData.workOrder : null,
            "operationCode":  stepOrderRealtedData ? stepOrderRealtedData.operationCode : null,
            "timeChargeType": "L",
            "orgId":          wORelatedData ? wORelatedData.hostOrganization : null,
            "transactType":   "I",
            "stepOrder":      stepOrderRealtedData ? stepOrderRealtedData.stepOrder : 0,
            "stepOrderSub":   stepOrderRealtedData ? stepOrderRealtedData.stepOrderSub : 0,
            "workCenter":     stepOrderRealtedData ? stepOrderRealtedData.workCenter : null,
            "clockInOutTime": currentDateTime ? currentDateTime : null,
            "businessUnit":   this.userData.businessUnit,
            "laborType":      this.isNullOrEmptyZeroAsNotNull(this.laborType) ? "REG" : this.laborType,
            "rejectDocument": this.ncNumber,
            "deptNum":        stepOrderRealtedData ? stepOrderRealtedData.deptCode : null,
        };
        return sfeClock;
    }

    getGWorkOrderStepForRequest(wORelatedData, stepOrderRealtedData) {
        return {
            "workOrder":       wORelatedData.workOrder,
            "operationStatus": stepOrderRealtedData.operationStatus,
            "whoModifiedStep": this.loginid,
            "stepOrder":       stepOrderRealtedData.stepOrder ? stepOrderRealtedData.stepOrder : 0,
            "stepOrderSub":    stepOrderRealtedData.stepOrderSub ? stepOrderRealtedData.stepOrderSub : 0,
            "businessUnit":    this.userData.businessUnit,
            "routeRev":        stepOrderRealtedData.routeRev ? stepOrderRealtedData.routeRev : 0,
            "mfgQty":          null,
            "partNumber":      wORelatedData.partNumber,
            "operationCode":   stepOrderRealtedData.operationCode
        };
    }

    serverClockOn() {
        $log.info("serverClockOn");
        if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.selectedWorkOrderData.workOrder && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode) {
            let sfeClock = this.newClockRec(null, this.sfeDomain.selectedWorkOrderData, this.sfeDomain.currentOperationInfo.woOperationStepRecord);

            let gWorkOrderStep = {
                "workOrder":       this.sfeDomain.selectedWorkOrderData.workOrder,
                "operationStatus": this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus,
                "whoModifiedStep": this.userId,
                "stepOrder":       this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
                "stepOrderSub":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : 0,
                "businessUnit":    this.userData.businessUnit,
                "routeRev":        this.sfeDomain.currentOperationInfo.woOperationStepRecord.routeRev ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.routeRev : 0,
                "mfgQty":          null,
                "partNumber":      this.sfeDomain.selectedWorkOrderData.partNumber,
                "operationCode":   this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode
            };

            let params = {
                "sfeClock":       sfeClock,
                "gWorkOrderStep": gWorkOrderStep
            };

            return this.dataService.saveClockOnClockOffData(params);
        }
    }

    serverClockOff() {
        $log.info("serverClockOff");
        let crec;
        crec = angular.copy(this.clockState);
        crec.clockSn = 0;
        crec.transactType = 'O';
        crec.clockInOutTime = null;
        crec.sfeClockPk = 0;
        let params = {
            "sfeClock":       crec,
            "gWorkOrderStep": null
        };
        return this.dataService.saveClockOnClockOffData(params);
    }

    sfeClockYesNoNo() {
        angular.element("#sfeClockYesNoModal").modal("hide");
        this.setFocusToBarcodeInput("barCodeInput");
        let val = {
            "userId":    this.userId,
            "message":   this.warningMessage,
            "clockedIn": false
        };
        if ('WarnClockOn' == this.ynBranch) {
            if (this.multiFlag) {
                angular.element('#sfeClockMultiModal').modal('hide');
            } else {
                angular.element("#sfeClockOnModal").modal("hide");
            }
        }
        this.deferred.resolve(val);
        /*switch (this.ynBranch) {
            case 'WarnClockOn':
                angular.element("#sfeClockOnModal").modal("hide");
            case 'WarnClockOff':
            case 'CheckClockOff':
            default:
                this.deferred.resolve(val);
                break;
        }*/
    }

    sfeClockYesNoYes() {
        var self = this;
        angular.element("#sfeClockYesNoModal").modal("hide");
        this.setFocusToBarcodeInput("barCodeInput");
        switch (this.ynBranch) {
            case 'WarnClockOn':
                this.doExtendChecks = false;
                if (this.multiFlag) {
                    this.checkState();
                } else {
                    this.sfeClockOnModalOK();
                }
                break;
            case 'WarnClockOff':
                this.serverClockOff().then(data => {
                    if (data.data.message) {
                        self.warningMessage = self.getVariMessage(data.data.message);
                        self.failOnWarn = true;
                        angular.element('#sfeClockWarning').modal('show');
                    } else {
                        let val = {
                            "userId":     this.userId,
                            "message":    "",
                            "clockedOff": true
                        };
                        this.refreshMultiClockState();
                        this.deferred.resolve(val);
                    }
                });
                break;
            case 'CheckClockOff':
                this.serverClockOff().then(data => {
                    if (data.data.message) {
                        self.warningMessage = self.getVariMessage(data.data.message);
                        self.failOnWarn = true;
                        angular.element('#sfeClockWarning').modal('show');
                    } else {
                        this.refreshMultiClockState();
                        self.openSfeClockOnModal();
                    }
                });
                break;
            case 'CheckClockOffMulti':
                this.serverClockOff().then(data => {
                    if (data.data.message) {
                        self.warningMessage = self.getVariMessage(data.data.message);
                        self.failOnWarn = true;
                        angular.element('#sfeClockWarning').modal('show');
                    } else {
                        this.clockState = data.data.updatedSfeClockData;
                        this.removeClockedOffDataFromPendingList(this.clockState);
                        this.sfeMultiClockProcessInternalClockInBeforeSave(this.multiClockedInPendingData, true);
                    }
                });
                break;
            default:
                $log.info("default on sfeClockYesNoYes switch, should never get here...");
                break;
        }
    }

    removeClockedOffDataFromPendingList(removedClock) {
        if (this.multiClockedInPendingData && this.multiClockedInPendingData.length && removedClock) {
            this.multiClockedInPendingData = this.multiClockedInPendingData.filter((currentClock) => {
                return !(removedClock.loginid == currentClock.loginid &&
                    removedClock.workOrder == currentClock.workOrder &&
                    removedClock.stepOrder == currentClock.stepOrder &&
                    removedClock.stepOrderSub == currentClock.stepOrderSub
                );
            });
        }
    }

    updateSelectedOperationStatus(updatedOperationStatus) {
        this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus = updatedOperationStatus;
        let selectedStep = this.sfeDomain.currentOperationInfo.woOperationStepRecord;
        //Update operation quick grid if on instructions tab
        this.showUpdatedOperationStatusInGrid(this.sfeDomain.sfeOperationQuickGridData, selectedStep);

        //update operation grid if on operations tab
        this.showUpdatedOperationStatusInGrid(this.sfeDomain.originalOperationGridData, selectedStep);
    }

    showUpdatedOperationStatusInGrid(gridData, selectedStep) {
        if (gridData != null) {
            let correspondingOperationGridRecord = this.findCorrespondingGridRecord(gridData, selectedStep);
            if (correspondingOperationGridRecord) {
                correspondingOperationGridRecord.operationStatus = selectedStep.operationStatus;
            }
        }
    }

    findCorrespondingGridRecord(gridData, selectedStep) {
        return gridData.find(record => record.workOrder == selectedStep.workOrder
            && record.stepOrder == selectedStep.stepOrder && record.stepOrderSub == selectedStep.stepOrderSub);
    }

    checkMatchStep() {
        // Are we already clocked into this?
        return (this.clockState.workOrder == this.sfeDomain.selectedWorkOrderData.workOrder
            && this.clockState.operationCode == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode
            && this.clockState.stepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder
            && this.clockState.stepOrderSub == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub);
    }

    refreshMultiClockState() {
        this.confirmButtonDisabled = true;
        if (parentScope && parentScope.refreshMultiClockState && !this.fromGroupManagement) {
            parentScope.refreshMultiClockState();
        }
    }

    checkState(openMultiClockModalBeforeClockOn) {
        if (this.onFlag && !this.multiFlag) {
            // clock on
            if (this.clockState && this.clockState.transactType == 'I') {
                if (this.checkMatchStep()) {
                    let val = {
                        "userId":    this.userId,
                        "message":   null,
                        "clockedOn": false
                    };
                    this.deferred.resolve(val);
                } else {
                    this.ynBranch = 'CheckClockOff';
                    if (this.sfeDomain.offClockOffWarn) {
                        this.sfeClockYesNoYes();
                    } else {
                        // do you want to clock off?
                        let t = this.vari[0].CLOCK_OFF_WARNING_MSG;
                        this.warningMessage = t.replace("%1%", this.clockState.operationCode);
                        this.warningMessage = this.warningMessage.replace( "%2%", this.clockState.stepOrder);
                        this.warningMessage = this.warningMessage.replace( "%3%", this.clockState.stepOrderSub);

                        angular.element("#sfeClockYesNoModal").modal("show");
                    }
                }
            } else {
                this.openSfeClockOnModal();
            }
        } else if (!this.onFlag && !this.multiFlag) {
            // clock off
            if (this.clockState && this.clockState.transactType == 'I') {
                this.ynBranch = 'WarnClockOff';
                if (this.sfeDomain.offClockOffWarn) {
                    this.sfeClockYesNoYes();
                } else {
                    // do you want to clock off?
                    let t = this.vari[0].CLOCK_OFF_WARNING_MSG;
                    this.warningMessage = t.replace("%1%", this.clockState.operationCode);
                    this.warningMessage = this.warningMessage.replace( "%2%", this.clockState.stepOrder);
                    this.warningMessage = this.warningMessage.replace( "%3%", this.clockState.stepOrderSub);
                    angular.element("#sfeClockYesNoModal").modal("show");
                }
            } else {
                // no need to clock off...
                let val = {
                    "userId":     this.userId,
                    "message":    null,
                    "clockedOff": false
                };
                this.deferred.resolve(val);
            }
        } else if (this.multiFlag) {
            if (this.onFlag) {
                if (this.clockState && this.clockState.transactType == 'I') {
                    if (this.checkMatchStep()) {
                        // already logged into this op/step
                        let val = {
                            "userId":    this.userId,
                            "message":   null,
                            "clockedOn": false
                        };
                        this.deferred.resolve(val);
                    } else {
                        this.ynBranch = 'CheckClockOffMulti';
                        if (this.sfeDomain.offClockOffWarn) {
                            this.sfeClockYesNoYes();
                        } else {
                            if (this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
                                //If clocking on to multiple operation is allowded
                                let self = this;
                                self.serverClockOn().then(data => {
                                    if (data.data.message) {
                                        self.warningMessage = self.getVariMessage(data.data.message);
                                        self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                            // after OK actions
                                            let val = {
                                                "userId":    self.userId,
                                                "message":   self.warningMessage,
                                                "clockedOn": false
                                            };
                                            self.deferred.resolve(val);
                                            angular.element('#sfeClockMultiModal').modal('hide');
                                        });
                                    } else {
                                        if (data.data.clockedOnOperationStatusChanged && data.data.clockedOnOperationStatus && ( data.data.clockedOnOperation == self.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                                            self.updateSelectedOperationStatus(data.data.clockedOnOperationStatus);
                                        }
                                        // resolve
                                        let val = {
                                            "userId":    self.userId,
                                            "message":   null,
                                            "clockedOn": true
                                        };
                                        self.deferred.resolve(val);
                                        angular.element('#sfeClockMultiModal').modal('hide');
                                        this.refreshMultiClockState();
                                    }
                                });
                            } else {
                                //do you want to clock off?
                                let t = this.vari[0].CLOCK_OFF_WARNING_MSG;
                                this.warningMessage = t.replace("%1%", this.clockState.operationCode);
                                this.warningMessage = this.warningMessage.replace( "%2%", this.clockState.stepOrder);
                                this.warningMessage = this.warningMessage.replace( "%3%", this.clockState.stepOrderSub);
                                angular.element("#sfeClockYesNoModal").modal("show");
                            }
                        }
                    }
                } else {
                    if (this.doExtendChecks) {
                        this.extendChecks();
                    } else {
                        if (openMultiClockModalBeforeClockOn) {
                            this.clockMulti(false, this.deferred);
                        } else {
                            let self = this;
                            this.serverClockOn().then(data => {
                                if (data.data.message) {
                                    self.warningMessage = self.getVariMessage(data.data.message);
                                    self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                        // after OK actions
                                        let val = {
                                            "userId":    self.userId,
                                            "message":   self.warningMessage,
                                            "clockedOn": false
                                        };
                                        self.deferred.resolve(val);
                                        angular.element('#sfeClockMultiModal').modal('hide');
                                    });
                                } else {
                                    if (data.data.clockedOnOperationStatusChanged && data.data.clockedOnOperationStatus && ( data.data.clockedOnOperation == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                                        this.updateSelectedOperationStatus(data.data.clockedOnOperationStatus);
                                    }
                                    // resolve
                                    let val = {
                                        "userId":    this.userId,
                                        "message":   null,
                                        "clockedOn": true
                                    };
                                    this.deferred.resolve(val);
                                    angular.element('#sfeClockMultiModal').modal('hide');
                                    this.refreshMultiClockState();
                                }
                            });
                        }
                    }
                }
            } else {
                if (this.clockState && this.clockState.transactType == 'I') {
                    // clock off
                    this.serverClockOff().then(data => {
                        if (data.data.message) {
                            self.warningMessage = self.getVariMessage(data.data.message);
                            self.failOnWarn = true;
                            angular.element('#sfeClockWarning').modal('show');
                        } else {
                            let val = {
                                "userId":     this.userId,
                                "message":    "",
                                "clockedOff": true
                            };
                            this.deferred.resolve(val);
                            angular.element('#sfeClockMultiModal').modal('hide');
                            this.refreshMultiClockState();
                        }
                    });
                } else {
                    // no need to clock off...
                    let val = {
                        "userId":     this.userId,
                        "message":    null,
                        "clockedOff": false
                    };
                    this.deferred.resolve(val);
                    angular.element('#sfeClockMultiModal').modal('hide');
                }
            }
        }
    }

    sfeClockHideWarning() {
        angular.element('#sfeClockWarningWithGrid').modal('hide');
        angular.element('#sfeClockWarning').modal('hide');
        if (this.failOnWarn) {
            let val = {
                "userId":  this.userId,
                "message": this.warningMessage
            };
            if (this.onFlag) {
                val.clockedOn = false;
            } else {
                val.clockedOff = false;
            }
            this.deferred.resolve(val);
        }
    }

    getState(multiFlag, fromMultiSfeClockOn, groupManagementInfo) {
        this.clockState = null;
        let params =  {};
        params.loginId = this.userId;
        params.businessUnit = this.userData.businessUnit;
        if (this.userData.businessUnitObj && this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
            params.workOrder = groupManagementInfo ? groupManagementInfo.workOrder : this.sfeDomain.selectedWorkOrderData.workOrder;
            params.operationCode = groupManagementInfo ? groupManagementInfo.operationCode : this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode;
            params.stepOrder = groupManagementInfo ? ( groupManagementInfo.stepOrder ? groupManagementInfo.stepOrder : 0 )
                : (this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0);
            params.stepOrderSub = groupManagementInfo ? (groupManagementInfo.stepOrderSub ? groupManagementInfo.stepOrderSub : null)
                : (this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null);
        }
        let self = this;
        return this.dataService.getSfeClockState(params).then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                self.failOnWarn = true;
                angular.element('#sfeClockWarning').modal('show');
                return false;
            } else {
                self.clockState = data.data.clock;
                if (!fromMultiSfeClockOn) {
                    this.checkState(multiFlag);
                }
                return true;
            }
        });
    }

    setSfeDomain(domain) {
        this.sfeDomain = domain;
        this.sfeMultiClockScreenViewOnly = domain && ('userHasSkill' in domain) && !domain.userHasSkill;
    }

    setUserId(id) {
        this.userId = id;
    }

    openNcNumberFindForm() {
        this.formLoaded.nonconformance = true;
        this.timeout(() => {
            angular.element('#nonconformanceQuery').modal('show');
            openNonconformanceFindForm(this);
        }, 100);
    }

    nonconformanceFindFormGridClickOK(rowData) {
        angular.element('#nonconformanceQuery').modal('hide');
        this.ncNumber = rowData.ncnumber;
    }

    clockMulti(alreadyWarn, deferred) {
        this.doExtendChecks = parentScope.doExtendChecks;
        if (deferred) {
            this.deferred = deferred;
        } else {
            this.deferred = this.$q.defer();
        }
        this.sfeClockGridConfig = this.listGetGridConfig();
        this.updateGridColumns();
        this.loginid = "";
        this.password = "";
        this.confirmButtonDisabled = true;
        this.loginAuthenticated = "";
        this.canClockOffAnyUser = lodash.get(this, 'sfeDomain.sfePwAdmin.allowClockOffOtherUser', 'F') == 'T';
        this.externalApiEnabled = lodash.get(this, "userData.businessUnitObj.gBusinessUnitExt.sendLaborChargingDataExt", "F") == "T";
        if (this.isForExternalDataSend) {
            this.populateChargeTypeList();
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getExtClockedInDataForCurrentLoggedInUser(params).then(result => {
                let data = result.data;
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.sfeClockGridData = data.externalClockData ? data.externalClockData : [];
                    if (data.sfeClockData) {
                        this.sfeClockGridData = this.sfeClockGridData.concat(data.sfeClockData);
                    }
                    this.sfeClockGridOldData = lodash.cloneDeep(this.sfeClockGridData);
                    this.openMultiClockModal();
                    this.applyFilterToSfeClockData();
                }
            });
        } else if (this.userData.businessUnitObj.activateTimeCharging != "T" || (this.userData.businessUnitObj.allowMultiTime != "T" && this.userData.businessUnitObj.allowClockMultipleOp != "T") ) {
            let val = {
                "userId":    null,
                "message":   null,
                "clockedOn": false
            };
            this.deferred.resolve(val);
        } else if (!this.sfeDomain) {
            let t = this.vari[0].PROGRAM_ERROR;
            this.warningMessage = t.replace('%1%', 'Domain not provided for clock operation');
            self.failOnWarn = true;
            angular.element('#sfeClockWarning').modal('show');
        } else {
            if (!alreadyWarn) {
                if (this.userData.businessUnitObj.activateTimeCharging == "T") {
                    this.clockMulti(true, this.deferred);
                } else {
                    this.messageDialogBoxService.show(this.vari[0].BEGIN_CHARGING_FOR_OPERATION, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.clockMulti(true, this.deferred);
                            } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                let val = {
                                    "userId":    this.userId,
                                    "message":   null,
                                    "clockedOn": false
                                };
                                this.deferred.resolve(val);
                            }
                        });
                }
            } else {
                let params = {
                    "workOrderStepOrderStepOrderSubList": this.getWOstepOrderStepOrderSubList(),
                    "businessUnit":                       this.userData.businessUnit,
                    "allowViewAllWorkOrderTime":          this.sfeDomain.sfePwAdmin.allowViewAllWorkOrderTime,
                    "loginId":                            this.userData.loginId,
                    "operationCode":                      this.fromGroupManagement ? this.sfeDomain.groupManagementWoGridData[0].operationCode : this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode,
                };

                let self = this;
                this.dataService.getClockedInForWOStep(params).then( result => {
                    $log.info("getClockedInForWOStep result: ", result);
                    let data = result.data;
                    if ( data.message) {
                        self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                        let val = {
                            "userId":  null,
                            "message": this.getVariMessage(data.message)
                        };
                        this.deferred.resolve(val);
                    } else {
                        if (this.fromGroupManagement) {
                            if (this.checkAllStepsAreClockdIn(params, data.sfeClockData)) {
                                this.setDataToClockGridAndOpenMultiClockModal(data.sfeClockData);
                            } else {
                                let warningMessage = this.getVariMessage("CLOCK_ONTO_ALL_STEPS_WITHIN_THIS_GROUP");
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.setDataToClockGridAndOpenMultiClockModal(data.sfeClockData);
                                        } else {
                                            let val = {
                                                "userId":    null,
                                                "message":   null,
                                                "clockedOn": false
                                            };
                                            this.deferred.resolve(val);
                                        }
                                    });
                            }
                        } else {
                            this.setDataToClockGridAndOpenMultiClockModal(data.sfeClockData);
                        }
                    }
                });
            }
        }
        return this.deferred.promise;
    }

    setDefaultTimeChargeTypeForSfeClock(sfeClockGridData) {
        if (!lodash.isEmpty(sfeClockGridData)) {
            sfeClockGridData.forEach(clockData => {
                clockData.timeChargeType = 'L';
            });
        }
    }

    checkAllStepsAreClockdIn(fromParams, clockedInStepList) {
        clockedInStepList = clockedInStepList ? clockedInStepList : [];
        let allStepsAreClockdIn = true;
        fromParams.workOrderStepOrderStepOrderSubList.forEach(data => {
            data.operationCode = fromParams.operationCode;
            data.businessUnit = fromParams.businessUnit;
            let isStepClockedIn = clockedInStepList.find(item => {
                return this.areStepsEqual(data, item);
            });
            if (!isStepClockedIn) {
                allStepsAreClockdIn = false;
            }
        });
        return allStepsAreClockdIn;
    }

    setDataToClockGridAndOpenMultiClockModal(sfeClockData) {
        this.sfeClockGridData = sfeClockData ? sfeClockData : [];
        this.setDefaultTimeChargeTypeForSfeClock(this.sfeClockGridData);
        this.openMultiClockModal();
        let gridInstance = getGridInstance(this.sfeClockGridContainer);
        gridInstance.refresh();
    }

    clockOn(multiFlag) {
        if (multiFlag) {
            this.multiFlag = true;
        }
        this.onFlag = true;
        this.externalApiEnabled = lodash.get(this, "userData.businessUnitObj.gBusinessUnitExt.sendLaborChargingDataExt", "F") == "T";
        this.deferred = this.$q.defer();
        if (this.userData.businessUnitObj.activateTimeCharging != "T") {
            let val = {
                "userId":    this.userId,
                "message":   null,
                "clockedOn": false
            };
            this.deferred.resolve(val);
        } else if (!this.sfeDomain) {
            let t = this.vari[0].PROGRAM_ERROR;
            this.warningMessage = t.replace('%1%', 'Domain not provided for clock operation');
            self.failOnWarn = true;
            angular.element('#sfeClockWarning').modal('show');
        } else {
            this.doExtendChecks = parentScope.doExtendChecks;
            this.getState(multiFlag);
        }
        return this.deferred.promise;
    }

    clockOff(groupManagementInfo) {
        this.onFlag = false;
        this.deferred = null;
        if (this.userData.businessUnitObj.activateTimeCharging != "T") {
            this.deferred = this.$q.defer();
            let val = {
                "userId":     this.userId,
                "message":    null,
                "clockedOff": false
            };
            this.deferred.resolve(val);
        } else {
            this.deferred = this.$q.defer();
            this.getState(false, false, groupManagementInfo);
        }
        return this.deferred.promise;
    }

    listGetGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        //gridConfig.height = 250;

        gridConfig.bindingOptions = {
            'dataSource': 'vm.results'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 15
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('sfeClock onContentReady', e);
            superOnContentReady(e, true);
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                if (e.data && e.data.highlightGray) {
                    e.rowElement.css('background', '#bababa');
                    e.rowElement.removeClass("dx-row-alt");
                }
            }
        };

        gridConfig.onCellPrepared = (e) => {
            $log.info('sfeClock onCellPrepared', e);
            if (e.rowType === "data" & e.column.command === 'select' && e.data.highlightGray) {
                e.cellElement.find('.dx-select-checkbox').dxCheckBox("instance").option("disabled", true);
                e.cellElement.off();
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('sfeClock onSelectionChanged', e);
            // if (e.selectedRowsData && e.selectedRowsData.length > 0 && e.selectedRowsData[0].loginid != self.loginid && this.userData.businessUnitObj.allowMultiTime == 'T') {
                // self.loginid = e.selectedRowsData[0].loginid;
                // self.loginChanged();
            // }
            self.selectedStepInSfeClockModalGrid = e.selectedRowsData;
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [

            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'fullName',
                "dataType":  'string',
                "caption":   lang.NAME
            },
            {
                "alignment": 'center',
                "dataField": 'clockInOutTime',
                "dataType":  'datetime',
                "caption":   lang.CLOCK_IN_TIME
            },
            {
                "alignment":             'center',
                "dataField":             'timeChargeType',
                "dataType":              'string',
                "caption":               lang.CHARGE_TYPE,
                "calculateDisplayValue": (rowData) => {
                    if (rowData) {
                        return rowData.timeChargeType ? rowData.timeChargeType : 'L';
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'laborType',
                "dataType":  'string',
                "caption":   lang.LABOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'rejectDocument',
                "dataType":  'string',
                "caption":   lang.REJECTION_DOC
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "dataType":  'string',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "dataType":  'number',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "dataType":  'string',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "dataType":  'string',
                "caption":   lang.WORK_SHIFT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "dataType":  'string',
                "caption":   lang.REVISED_BY
            }

        ];

        return columns;
    }

    setFocusToBarcodeInput(id) {
        setTimeout(() => {
            angular.element('#' + id).focus();
        }, 50);
    }

    barCodeEntered(isMultiClock) {
        this.barCodeInput = "ok";
        this.barCodeInputChanged();
    }

    barCodeInputChanged(keyEvent) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            if (this.barCodeInput.toLowerCase() === 'ok') {
                this.sfeClockOnModalOK();
            } else if (this.barCodeInput.toLowerCase() === 'cancel') {
                this.sfeClockOnModalCancel();
            }
        }
    }

    populateChargeTypeList() {
        this.timeChargeType = "M";
        this.chargeTypeList = [
            {
                "value": "U",
                "label": "Lunch"
            },
            {
                "value": "B",
                "label": "Break"
            },
            {
                "value": "M",
                "label": "Misc"
            }
        ];
        if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.currentOperationInfo && !this.preventNonHostStepLaborCharging()) {
            this.timeChargeType = "L";
            this.chargeTypeList.push({
                "value": "L",
                "label": "Labor"
            });
        }
    }

    clockInForExternalDataSend() {
        let params = {
            "isClockIn":         true,
            "businessUnit":      this.userData.businessUnit,
            "externalClockData": {
                "loginid":        this.loginid,
                "businessUnit":   this.userData.businessUnit,
                "transactType":   "I",
                "laborType":      this.laborType,
                "timeChargeType": this.timeChargeType,
                "workOrder":      this.sfeDomain.selectedWorkOrderData ? this.sfeDomain.selectedWorkOrderData.workOrder : null,
                "stepOrder":      this.sfeDomain.currentOperationInfo ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : null,
                "workCenter":     this.sfeDomain.currentOperationInfo ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.workCenter : null,
                "orgId":          this.sfeDomain.selectedWorkOrderData ? this.sfeDomain.selectedWorkOrderData.hostOrganization : null,
                "stepOrderSub":   this.sfeDomain.currentOperationInfo ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null
            }
        };
        this.dataService.externalClockInOut(params).then(result => {
            angular.element("#sfeClockMultiModal").modal("hide");
            let data = result.data;
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    clockOffForExternalDataSend() {
        let rows = gridGetSelectedRowsDataAll(this.sfeClockGridContainer);
        if (rows && rows.length > 0) {
            let rowsToDeslect = [];
            for (let clockIndex in rows) {
                if (rows[clockIndex].loginid != this.loginid) {
                    rowsToDeslect.push(rows[clockIndex]);
                }
            }
            if (rowsToDeslect.length > 0) {
                let gridInstance = getGridInstance(this.sfeClockGridContainer);
                if (gridInstance) {
                    gridInstance.deselectRows(rowsToDeslect);
                    this.messageDialogBoxService.show(this.getVariMessage("ON_OR_MORE_LOGIN_ID_ARE_DIFFERENT"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                let params = {
                    "isClockIn":             false,
                    "externalClockDataList": rows,
                    "businessUnit":          this.userData.businessUnit
                };
                this.dataService.externalClockInOut(params).then(result => {
                    let data = result.data;
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (data.message.includes("External Clock API Call Error")) {
                            this.markClockedOffRecords(rows);
                        }
                    } else {
                        this.markClockedOffRecords(rows);
                    }
                });
            }
        }
    }

    markClockedOffRecords(rows) {
        let gridInstance = getGridInstance(this.sfeClockGridContainer);
        if (gridInstance && rows) {
            gridInstance.deselectAll();
            for (let i = 0; i < rows.length; i++ ) {
                // rows[row].highlightGray = true;
                this.removeClockedOffDataFromPendingList(rows[0]);
                let index = this.sfeClockGridData.indexOf(rows[i]);
                if (index > -1) {
                    this.sfeClockGridData.splice(index, 1);
                }
            }
            this.sfeClockGridOldData = lodash.cloneDeep(this.sfeClockGridData);
            gridInstance.refresh();
        }
    }

    updateGridColumns() {
        this.timeout(() => {
            let dataGrid = getGridInstance(this.sfeClockGridContainer);
            if (dataGrid) {
                let state = dataGrid.state();
                dataGrid.option("columns", this.getListGridColumns(this.vari[0]));
                dataGrid.state(state);
                dataGrid.refresh();
            }
        }, 0);
    }

    applyFilterToSfeClockData() {
        if (this.fromAppHeader) {
            if (this.currentWorkOrderChargesOnly) {
                this.sfeClockGridData = this.sfeClockGridOldData.filter(row =>  this.sfeDomain.selectedWorkOrderData.workOrder === row.workOrder || this.isNonLaborRecord(row) );
            } else {
                this.sfeClockGridData = lodash.cloneDeep(this.sfeClockGridOldData);
            }
            let gridInstance = getGridInstance(this.sfeClockGridContainer);
            gridInstance.refresh();
        }
    }

    isNonLaborRecord(row) {
        switch (row.timeChargeType) {
            case "B":
            case "U":
            case "M":
                return true;
            default:
                return false;
        }
    }

    toggleCurrentWorkOrder() {
        // this.sfeDomain.selectedWorkOrderData.workOrder;
        this.currentWorkOrderChargesOnly = !this.currentWorkOrderChargesOnly;
        this.applyFilterToSfeClockData();
    }

    validateLessSerialOnSelectedWorkOrderBeforeClockingOn() {
        if (this.sfeDomain.selectedWoHasLessSerialThanOrderQty) {
            this.messageDialogBoxService.show(this.sfeDomain.getPreventionMessageForLessSerialOnAWorkOrder(), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    preventNonHostStepLaborCharging(self) {
        if (!self) {
            self = this;
        }
        return (self.userData.businessUnitObj.gBusinessUnitExt.prvntNonHostStepLaborChrg == 'T'
        && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.fromHost != 'T');
    }

    getWOstepOrderStepOrderSubList() {
        let paramsList = [];
        if (this.fromGroupManagement) {
            let groupManagementGridData = this.sfeDomain.groupManagementWoGridData;
            for ( let index = 0; index < groupManagementGridData.length; index++ ) {
                let alreadyInserted = paramsList.some(param => this.checkStepsEqualWithoutBuOpCode(groupManagementGridData[index], param, true));
                if (!alreadyInserted) {
                    let obj = {
                        "workOrder":    groupManagementGridData[index].workOrder,
                        "stepOrder":    groupManagementGridData[index].stepOrder ? groupManagementGridData[index].stepOrder : 0,
                        "stepOrderSub": groupManagementGridData[index].stepOrderSub ? groupManagementGridData[index].stepOrderSub : null,
                    };
                    paramsList.push(obj);
                }
            }
        } else {
            let obj = {
                "workOrder":    this.sfeDomain.selectedWorkOrderData.workOrder,
                "stepOrder":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
                "stepOrderSub": this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null,
            };
            paramsList.push(obj);
        }
        return paramsList;
    }

    couldNotClockOntoNonHostWarningMessage(data) {
        let warningMessage = this.vari[0].COULD_NOT_CLOCK_ONTO_NON_HOST_STEP + '\n'
        + this.vari[0].OPERATION + ': ' + data.operationCode + '\n'
        + this.vari[0].STEP + ': ' + data.stepOrder + '\n'
        + this.vari[0].SUBSTEP + ': ' + data.stepOrderSub + '\n' + this.vari[0].SKIP_CLOCK_ON;
        return warningMessage;
    }

    couldNotClockOntoAlreadyClockedInStep(data) {
        let warningMessage = this.vari[0].COULD_NOT_CLOCK_ONTO_ALREADY_CLOCKED_IN_STEP + '\n'
        + this.vari[0].OPERATION + ': ' + data.operationCode + '\n'
        + this.vari[0].STEP + ': ' + data.stepOrder + '\n'
        + this.vari[0].SUBSTEP + ': ' + data.stepOrderSub + '\n' + this.vari[0].SKIP_CLOCK_ON;
        return warningMessage;
    }

    setWorkOrderAndOperationInfo(groupManagementInfo) {
        this.workOrderInfo = this.sfeDomain ? groupManagementInfo ? groupManagementInfo : this.sfeDomain.selectedWorkOrderData : null;
        this.operationInfo = this.sfeDomain ? groupManagementInfo ? groupManagementInfo : this.sfeDomain.currentOperationInfo : null;
        this.operationStepInfo = this.sfeDomain ? groupManagementInfo ? groupManagementInfo : this.sfeDomain.currentOperationInfo.woOperationStepRecord : null;
        this.fromGroupManagement = groupManagementInfo ? true : false;
    }
}

export function runClockOn(userId, domain, pageScope, fromGroupManagement) {
    $log.info("performClockOn");
    let defaultResolveObj = {
        "userId":    this.userId,
        "message":   null,
        "clockedOn": false
    };
    scthis.setSfeDomain(domain);
    if (!scthis.validateLessSerialOnSelectedWorkOrderBeforeClockingOn()) {
        defaultResolveObj.lessSerialValidationFailed = true;
        return Promise.resolve(defaultResolveObj);
    }

    if (scthis.preventNonHostStepLaborCharging(pageScope)) {
        return Promise.resolve(defaultResolveObj);
    }

    if (fromGroupManagement) {
        //there is no requirement for clock on group managemnent
        scthis.fromGroupManagement = false;
        return Promise.resolve(defaultResolveObj);
    }
    parentScope = pageScope;
    scthis.setUserId(userId);
    scthis.vari = pageScope.vari;
    scthis.userData = pageScope.userData;
    if (pageScope.userData.businessUnitObj.allowClockMultipleOp == 'T') {
        //Run multi
        return scthis.clockOn(true);
    } else {
        return scthis.clockOn();
    }
}

export function runClockOff(userId, domain, pageScope, fromGroupManagement, groupManagementInfo) {
    $log.info("performClockOff");
    // if (fromGroupManagement) {
    //     //there is no requirement for clock on group managemnent
    //     return Promise.resolve({
    //         "userId":    this.userId,
    //         "message":   null,
    //         "clockedOn": false
    //     });
    // }
    parentScope = pageScope;
    scthis.setSfeDomain(domain);
    scthis.setUserId(userId);
    scthis.vari = pageScope.vari;
    scthis.userData = pageScope.userData;
    return scthis.clockOff(groupManagementInfo);
}

export function runMultiClock(pageScope, isForExternalDataSend, fromAppHeader) {
    $log.info("runMultiClock");
    parentScope = pageScope;
    scthis.setSfeDomain(pageScope.domain);
    scthis.vari = pageScope.vari;
    scthis.userData = pageScope.userData;
    scthis.isForExternalDataSend = isForExternalDataSend;
    if (!isForExternalDataSend) {
        scthis.timeChargeType = 'L';
    }
    if (fromAppHeader) {
        scthis.fromAppHeader = true;
    } else {
        scthis.fromAppHeader = false;
    }
    scthis.fromGroupManagement = parentScope.clockOnFromGroupManagement;
    return scthis.clockMulti(isForExternalDataSend);
}

export default SFEClockController;

