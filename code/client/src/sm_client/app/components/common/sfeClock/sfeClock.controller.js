// LINT_TAG FF97AF090B68850CF587ED7E88DC66B4AF9A9252B1E3FE493A912CFEED3B4DF8
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openTwoPaneForm } from '../twoPaneForm/twoPaneForm.controller';
import { openNonconformanceFindForm } from '../nonconformanceFindForm/nonconformanceFindForm.controller';

var parentScope = {};
var scthis;

class SFEClockController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        super('SFEClockController', dataService, $state, $q, $scope);

        scthis = this;

        this.$q = $q;
        this.dataService = dataService;

        this.sfeDomain = null;
        this.userId = null;

        this.deferred = null;

        this.clockState = null;
        this.laborType = null;
        this.ncNumber = null;
        this.ynBranch = "";

        $log.info("SFEClockController: ", scthis);
    }

    sfeClockOnModalCancel() {
        angular.element("#sfeClockOnModal").modal("hide");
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
            this.serverClockOn().then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    self.failOnWarn = true;
                    angular.element('#sfeClockWarning').modal('show');
                } else {
                    if (data.data.clockedOnOperationStatusChanged && data.data.clockedOnOperationStatus && ( data.data.clockedOnOperation == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                        this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus = data.data.clockedOnOperationStatus;
                    }
                    // resolve
                    let val = {
                        "userId":    this.userId,
                        "message":   null,
                        "clockedOn": true
                    };
                    this.deferred.resolve(val);
                }
            });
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
                        self.warningMessage = self.vari[0].WARN_PREVENT_PRIOR_NON_SERIALIZED.replace("%1%", priorOpCompleted);
                        self.failOnWarn = true;
                        angular.element("#sfeClockOnModal").modal("hide");
                        angular.element('#sfeClockWarning').modal('show');
                    } else {
                        this.doExtendChecks = false;
                        this.sfeClockOnModalOK();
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
                angular.element("#sfeClockOnModal").modal("hide");
                angular.element('#sfeClockWarning').modal('show');
            } else {
                self.sfeDomain.currentOperationInfo.operation.serialValidate = data.data;
                if (self.sfeDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && data.data.compPriorSerial.length > 0) {
                    self.warningMessage = self.vari[0].WARN_PREVENT_PRIOR_SERIALIZED.replace("%1%", data.data.compPriorSerial.toString());
                    self.failOnWarn = true;
                    angular.element('#sfeClockWarning').modal('show');
                } else {
                    if (self.sfeDomain.currentOperationInfo.operation.warnOfOpenNc == "T" && (data.data.openNcList.length > 0)) {
                        self.warningMessage = self.vari[0].WARN_MSG_WHEN_OPEN_NC.replace("%1%", data.data.openNcList.toString());
                        self.ynBranch = 'WarnClockOn';
                        angular.element("#sfeClockYesNoModal").modal("show");
                    } else if (self.sfeDomain.currentOperationInfo.operation.allowProWOpennc == "F" && (data.data.openNcList.length > 0)) {
                        self.warningMessage = self.vari[0].ALLOW_PROCESS_WHEN_OPEN_NC_MSG.replace("%1%", data.data.openNcList.toString());
                        angular.element("#sfeClockOnModal").modal("hide");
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
        if (row && gridData && gridData.length > 1) {
            let selectedRowIndex = gridData.indexOf(row);
            for (let i = 0; i < selectedRowIndex; i++) {
                if (gridData[i].operationStatus != "C") {
                    response = gridData[i].operationCode;
                    break;
                }
            }
        }
        return response;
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
                "partNumber":      this.sfeDomain.selectedWorkOrderData.partNumber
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
        let val = {
            "userId":    this.userId,
            "message":   this.warningMessage,
            "clockedIn": false
        };
        if ('WarnClockOn' == this.ynBranch) {
            angular.element("#sfeClockOnModal").modal("hide");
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
        switch (this.ynBranch) {
            case 'WarnClockOn':
                this.doExtendChecks = false;
                this.sfeClockOnModalOK();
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
                        self.openSfeClockOnModal();
                    }
                });
                break;
            default:
                $log.info("default on sfeClockYesNoYes switch, should never get here...");
                break;
        }
    }

    checkMatchStep() {
        // Are we already clocked into this?
        return (this.clockState.workOrder == this.sfeDomain.selectedWorkOrderData.workOrder
            && this.clockState.operationCode == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode
            && this.clockState.stepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder
            && this.clockState.stepOrderSub == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub);
    }

    checkState() {
        if (this.onFlag) {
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
                    // do you want to clock off?
                    let t = this.vari[0].CLOCK_OFF_WARNING_MSG;
                    this.warningMessage = t.replace("%1%", this.clockState.operationCode);
                    this.ynBranch = 'CheckClockOff';
                    angular.element("#sfeClockYesNoModal").modal("show");
                }
            } else {
                this.openSfeClockOnModal();
            }
        } else {
            // clock off
            if (this.clockState && this.clockState.transactType == 'I') {
                // do you want to clock off?
                let t = this.vari[0].CLOCK_OFF_WARNING_MSG;
                this.warningMessage = t.replace("%1%", this.clockState.operationCode);
                this.ynBranch = 'WarnClockOff';
                angular.element("#sfeClockYesNoModal").modal("show");
            } else {
                // no need to clock off...
                let val = {
                    "userId":     this.userId,
                    "message":    null,
                    "clockedOff": false
                };
                this.deferred.resolve(val);
            }
        }
    }

    sfeClockHideWarning() {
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

    getState() {
        let params = null;
        if (this.userId === this.userData.loginId) {
            if (this.sfeDomain.sfeClockState) {
                this.clockState = this.sfeDomain.sfeClockState;
            }
        } else {
            params = {};
            params.loginId = this.userId;
            params.businessUnit = this.userData.businessUnit;
        }
        let self = this;
        if (!this.clockState) {
            this.dataService.getSfeClockState(params).then(data => {
                $log.info('getClockState: ', data);
                if (data.data.message) {
                    self.warningMessage = self.getVariMessage(data.data.message);
                    self.failOnWarn = true;
                    angular.element('#sfeClockWarning').modal('show');
                } else {
                    self.clockState = data.data.clock;
                    this.checkState();
                }
            });
        } else {
            this.checkState();
        }
    }

    setSfeDomain(domain) {
        this.sfeDomain = domain;
    }

    setUserId(id) {
        this.userId = id;
    }

    openNcNumberFindForm() {
        angular.element('#nonconformanceQuery').modal('show');
        openNonconformanceFindForm(this);
    }

    nonconformanceFindFormGridClickOK(rowData) {
        angular.element('#nonconformanceQuery').modal('hide');
        this.ncNumber = rowData.ncnumber;
    }

    clockOn() {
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
            this.getState();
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
}

export function runClockOn(userId, domain, pageScope) {
    $log.info("performClockOn");
    parentScope = pageScope;
    scthis.setSfeDomain(domain);
    scthis.setUserId(userId);
    scthis.vari = pageScope.vari;
    scthis.userData = pageScope.userData;
    return scthis.clockOn();
}

export function runClockOff(userId, domain, pageScope) {
    $log.info("performClockOff");
    parentScope = pageScope;
    scthis.setSfeDomain(domain);
    scthis.setUserId(userId);
    scthis.vari = pageScope.vari;
    scthis.userData = pageScope.userData;
    return scthis.clockOff();
}

export default SFEClockController;

