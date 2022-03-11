// LINT_TAG A3417A103C655B2DFBC63D035DE270BB1536E5FC153CF2E30D27599C31710A37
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
        this.sfeClockgridCanEdit = false;
        this.sfeMultiClockScreenViewOnly = false;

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
                            this.checkState();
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
        this.isLoginDisabled = true;
        this.isPwDisabled = true;
        this.isNcNumberDisabled = true;
        this.laborTypeDisable = true;
        this.isNcNumberDisabled = true;
        this.multiFlag = true;

        if (this.sfeDomain.currentOperationInfo && this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.reworkStep == "T") {
            this.laborType = "REW";
            this.isNcNumberDisabled = false;
            this.laborTypeDisable = true;
        }
        angular.element("#sfeClockMultiModal").modal("show");
    }

    sfeClockMultiOn() {
        $log.info("sfeClockMultiOn");
        this.onFlag = true;
        this.isPwDisabled = false;
        this.loginid = this.userData.loginId;
        this.password = "";
        this.isPwDisabled = true;
        this.isLoginDisabled = false;
        this.laborTypeDisable = false;
    }

    sfeClockMultiOff() {
        $log.info("sfeClockMultiOff");
        this.onFlag = false;
        this.laborTypeDisable = true;
        this.laborType = "REG";
        this.ncNumber = "";
        if (this.sfeClockGridData && this.sfeClockGridData.length == 1) {
            this.loginid = this.sfeClockGridData[0].loginid;
            if (this.loginid == this.userData.loginId) {
                this.loginAuthenticated = this.loginid;
            }
        }
    }

    sfeClockMultiOK() {
        $log.info("sfeClockMultiOK");
        if (this.isForExternalDataSend) {
            if (this.onFlag) {
                this.clockInForExternalDataSend();
            } else {
                this.clockOffForExternalDataSend();
            }
        } else if (!this.onFlag && this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
            //If clocking off to multiple operation is allowded
            let params = {};
            let rows = gridGetSelectedRowsDataAll(this.sfeClockGridContainer);
            if (rows && rows.length > 0) {
                let rowsToDeslect = [];
                for (let clockIndex in rows) {
                    if (rows[clockIndex].loginid != this.loginid ) {
                        rowsToDeslect.push(rows[clockIndex]);
                    }
                }
                if (rowsToDeslect.length > 0) {
                    let gridInstance = getGridInstance( this.sfeClockGridContainer );
                    if ( gridInstance ) {
                        gridInstance.deselectRows(rowsToDeslect);
                        this.messageDialogBoxService.show("ON_OR_MORE_LOGIN_ID_ARE_DIFFERENT", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    params.businessUnit = this.userData.businessUnit;
                    params.sfeClockList = rows;
                    this.dataService.saveMultiClockOffRecords(params).then( result => {
                        $log.info("loginAuthenticate result: ", result);
                        let data = result.data;
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (data.success) {
                            let gridInstance = getGridInstance( this.sfeClockGridContainer );
                            if ( gridInstance ) {
                                gridInstance.deselectAll();
                                this.messageDialogBoxService.show("CLOCKED_OFF_RECORDS_SUCCESS", this.enums.MESSAGE_DIALOG_BOX.OK);
                                for (let row in rows) {
                                    rows[row].highlightGray = true;
                                }
                                gridInstance.repaint();
                            }
                        }
                    });
                }
            }
        } else {
            this.userId = this.loginid;
            this.getState();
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
            }
        });
    }

    loginChanged() {
        this.loginid = this.loginid.toLowerCase();
        if (this.loginid != this.userData.loginId) {
            this.loginAuthenticated = "";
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
        this.isNcNumberDisabled = true;
        if (this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.reworkStep == "T") {
            this.laborType = "REW";
            this.isNcNumberDisabled = false;
            this.laborTypeDisable = true;
        }
        angular.element("#sfeClockOnModal").modal("show");
        this.setFocusToBarcodeInput("barCodeInputSfeClockOnModal");
    }

    newClockRec() {
        let sfeClock = {
            "clockSn":        0,
            "loginid":        this.userId,
            "workOrder":      this.sfeDomain.selectedWorkOrderData.workOrder,
            "operationCode":  this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode,
            "transactType":   "I",
            "stepOrder":      this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
            "stepOrderSub":   this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : 0,
            "workCenter":     this.sfeDomain.currentOperationInfo.woOperationStepRecord.workCenter,
            "clockInOutTime": null,
            "businessUnit":   this.userData.businessUnit,
            "laborType":      this.laborType,
            "rejectDocument": this.ncNumber,
            "deptNum":        this.sfeDomain.currentOperationInfo.woOperationStepRecord.deptCode
        };
        return sfeClock;
    }

    serverClockOn() {
        $log.info("serverClockOn");
        if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.selectedWorkOrderData.workOrder && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode) {
            let sfeClock = this.newClockRec();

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
                    }
                });
                break;
            default:
                $log.info("default on sfeClockYesNoYes switch, should never get here...");
                break;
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
        let correspondingOperationGridRecord = this.findCorrespondingGridRecord(gridData, selectedStep);
        if (correspondingOperationGridRecord) {
            correspondingOperationGridRecord.operationStatus = selectedStep.operationStatus;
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

    multiClockOkButtonDisable() {
        if (!this.isForExternalDataSend
            && parentScope && parentScope.domain
            && parentScope.domain.sfeClockState
            && parentScope.domain.sfeClockState.transactType == 'I'
            && this.onFlag && this.sfeClockGridData) {
            return this.sfeClockGridData.find(item => item.loginid == this.loginid);
        }

        return false;
    }

    refreshMultiClockState() {
        if (parentScope && parentScope.refreshMultiClockState) {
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

    getState(multiFlag) {
        this.clockState = null;
        let params =  {};
        params.loginId = this.userId;
        params.businessUnit = this.userData.businessUnit;
        if (this.userData.businessUnitObj && this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
            params.workOrder = this.sfeDomain.selectedWorkOrderData.workOrder;
            params.operationCode = this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode;
            params.stepOrder = this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0;
            params.stepOrderSub = this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null;
        }
        let self = this;
        this.dataService.getSfeClockState(params).then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                self.failOnWarn = true;
                angular.element('#sfeClockWarning').modal('show');
            } else {
                self.clockState = data.data.clock;
                this.checkState(multiFlag);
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
        this.loginAuthenticated = "";
        this.canClockOffAnyUser = lodash.get(this, 'sfeDomain.sfePwAdmin.allowClockOffOtherUser', 'F') == 'T';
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
                    this.openMultiClockModal();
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
                    "businessUnit":              this.userData.businessUnit,
                    "workOrder":                 this.sfeDomain.selectedWorkOrderData.workOrder,
                    "operationCode":             this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode,
                    "stepOrder":                 this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
                    "stepOrderSub":              this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null,
                    "allowViewAllWorkOrderTime": this.sfeDomain.sfePwAdmin.allowViewAllWorkOrderTime,
                    "loginId":                   this.userData.loginId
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
                        self.sfeClockGridData = data.sfeClockData ? data.sfeClockData : [];
                        // let currentlyLoggedInUserClockRec = self.sfeClockGridData.find(rec => rec.loginid == self.userData.loginId);
                        // if (currentlyLoggedInUserClockRec) {
                        //     let dataGrid = getGridInstance(self.sfeClockGridContainer);
                        //     if (dataGrid) {
                        //         dataGrid.selectRows(currentlyLoggedInUserClockRec);
                        //     }
                        //     self.loginid = currentlyLoggedInUserClockRec.loginid;
                        //     self.loginChanged();
                        // }
                        self.openMultiClockModal();
                    }
                });
            }
        }
        return this.deferred.promise;
    }

    clockOn(multiFlag) {
        if (multiFlag) {
            this.multiFlag = true;
        }
        this.onFlag = true;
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

    clockOff() {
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
            this.getState();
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
            if (e.selectedRowsData && e.selectedRowsData.length > 0 && e.selectedRowsData[0].loginid != self.loginid) {
                self.loginid = e.selectedRowsData[0].loginid;
                self.loginChanged();
            }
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
        if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.currentOperationInfo) {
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
        if (gridInstance) {
            gridInstance.deselectAll();
            this.messageDialogBoxService.show("CLOCKED_OFF_RECORDS_SUCCESS", this.enums.MESSAGE_DIALOG_BOX.OK);
            for (let i = 0; i < rows.length; i++ ) {
                // rows[row].highlightGray = true;
                let index = this.sfeClockGridData.indexOf(rows[i]);
                if (index > -1) {
                    this.sfeClockGridData.splice(index, 1);
                }
            }
            gridInstance.refresh();
        }
    }

    updateGridColumns() {
        this.timeout(() => {
            let dataGrid = getGridInstance(this.sfeClockGridContainer);
            if (dataGrid) {
                let state = dataGrid.state();
                if (this.isForExternalDataSend) {
                    dataGrid.option("columns", this.getGridColumnsForExternalDataSend(this.vari[0]));
                } else {
                    dataGrid.option("columns", this.getListGridColumns(this.vari[0]));
                }
                dataGrid.state(state);
                dataGrid.refresh();
            }
        }, 0);
    }

    getGridColumnsForExternalDataSend(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'clockInOutTime',
                "dataType":  'datetime',
                "caption":   lang.CLOCK_IN_TIME
            },
            {
                "alignment": 'center',
                "dataField": 'laborType',
                "dataType":  'string',
                "caption":   lang.LABOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'timeChargeType',
                "dataType":  'string',
                "caption":   lang.CHARGE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "dataType":  'string',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang.WORK_CENTER
            }
        ];
        return columns;
    }
}

export function runClockOn(userId, domain, pageScope, fromGroupManagement) {
    $log.info("performClockOn");
    if (fromGroupManagement) {
        //there is no requirement for clock on group managemnent
        return Promise.resolve({
            "userId":    this.userId,
            "message":   null,
            "clockedOn": false
        });
    }
    parentScope = pageScope;
    scthis.setSfeDomain(domain);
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

export function runClockOff(userId, domain, pageScope, fromGroupManagement) {
    $log.info("performClockOff");
    if (fromGroupManagement) {
        //there is no requirement for clock on group managemnent
        return Promise.resolve({
            "userId":    this.userId,
            "message":   null,
            "clockedOn": false
        });
    }
    parentScope = pageScope;
    scthis.setSfeDomain(domain);
    scthis.setUserId(userId);
    scthis.vari = pageScope.vari;
    scthis.userData = pageScope.userData;
    return scthis.clockOff();
}

export function runMultiClock(pageScope, isForExternalDataSend) {
    $log.info("runMultiClock");
    parentScope = pageScope;
    scthis.setSfeDomain(pageScope.domain);
    scthis.vari = pageScope.vari;
    scthis.userData = pageScope.userData;
    scthis.isForExternalDataSend = isForExternalDataSend;
    return scthis.clockMulti(isForExternalDataSend);
}

export default SFEClockController;

