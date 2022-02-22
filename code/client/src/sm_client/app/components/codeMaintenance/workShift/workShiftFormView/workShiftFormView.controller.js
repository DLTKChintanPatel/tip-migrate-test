// LINT_TAG 194AF569F787C44AAD421FECC1943A5256496FF38E65CC302F25726F0BB2024
'use strict';
import $log from 'hlog';
import WorkShiftController from '../workShift.controller';

class WorkShiftFormViewController extends WorkShiftController {
    constructor(workShiftFormViewService, dataService, $state, workShiftDomain, $stateParams, $q, $scope, $location, $timeout, workShiftService, messageDialogBoxService) {
        super("workShiftFormView", workShiftFormViewService, dataService, $state, workShiftDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.workShiftFormViewService = workShiftFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workShiftService = workShiftService;
        this.timeout = $timeout;
        this.record = {};
        let newWorkShiftRecord = {
            "businessUnit": this.userData.businessUnit,
            "revisedBy":    this.userData.loginId
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newWorkShiftRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('WORK_SHIFT_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_WORK_SHIFT_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_WORK_SHIFT_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newWorkShiftRecord);
        });

        $scope.$on('DELETE_WORK_SHIFT_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_WORK_SHIFT_CHANGES', (event) => {
            this.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }

    valueChanged() {
        super.recordIsEdited();
    }

    validationCheck() {
        if ( !this.record.workShift ) {
            let warningMessage = this.vari[0].ENTER_WORK_SHIFT;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "workShiftRecord": {
                ...this.record,
                "workShift":     this.record.workShift,
                "workShiftDesc": this.record.workShiftDesc,
                "rstatus":       this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew":      this.domain.newRecord,
            "reactivate": false
        };

        if (this.domain.newRecord) {
            params.workShiftRecord = {
                ...params.workShiftRecord,
                "workShift": this.record.workShift
            };
        }

        this.workShiftFormViewService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                //DUPLICATE_RECORD_IN_OTHER_BU
                warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_SHIFT);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.workShiftRecord) {
                if (!params.isNew) {
                    let workShiftRecord = angular.copy(data.workShiftRecord);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = workShiftRecord;
                    }
                    if (angular.equals(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex] = workShiftRecord;
                    }
                    this.domain.currentSelectedRecord = workShiftRecord;
                    this.record = data.workShiftRecord;
                } else {
                    this.record = data.workShiftRecord;
                    this.domain.currentWorkShiftGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(angular.copy(this.record));
                    this.domain.currentSelectedRecord = angular.copy(this.record);
                    this.domain.currentRecordIndex = this.domain.currentWorkShiftGridResults.length - 1;
                }
                this.clearDomainFlags();
            }
        });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default WorkShiftFormViewController;
