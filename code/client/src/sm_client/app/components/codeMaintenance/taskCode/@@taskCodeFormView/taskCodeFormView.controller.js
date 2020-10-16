// LINT_TAG 1EFEB812C58CA54B22B8EBA92311D789D9DD0EBD7E0E5784A4A4BF26B650D5EA
'use strict';
import $log from 'hlog';
import TaskCodeController from '../taskCode.controller';

class TaskCodeFormViewController extends TaskCodeController {
    constructor(taskCodeFormViewService, dataService, $state, taskCodeDomain, $stateParams, $q, $scope, $location, $timeout, taskCodeService, messageDialogBoxService) {
        super("taskcodeformview", taskCodeFormViewService, dataService, $state, taskCodeDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.taskCodeFormViewService = taskCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.taskCodeService = taskCodeService;
        this.domain = taskCodeDomain;
        this.timeout = $timeout;
        this.record = {};

        let newtaskCodeRecord = {
            "businessUnit":      this.userData.businessUnit,
            "appliesToDmViewer": false,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newTaskCodeRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('DEPARTMENT_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_DEPARTMENT_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_DEPARTMENT_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newTaskCodeRecord);
        } );

        $scope.$on('DELETE_DEPARTMENT_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );

        $scope.$on('SAVE_DEPARTMENT_CHANGES', (event) => {
            self.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(()=>{
            this.record = angular.copy(record);
        }, 0);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck() {
        if ( !this.record.deptNumber ) {
            let warningMessage = this.vari[0].ENTER_DEPARTMENT_NUMBER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        } else if ( !this.record.deptCode ) {
            let warningMessage = this.vari[0].ENTER_DEPARTMENT_CODE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if ( this.validationCheck() ) {
            return;
        }
        let params = {
            "taskCodeRecord": {
                ...this.record,
                "deptName":          this.record.deptName,
                "deptCode":          this.record.deptCode,
                "appliesToDmViewer": this.record.appliesToDmViewer ? 'T' : 'F',
                "rstatus":           this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew": this.domain.newRecord
        };

        if (this.domain.newRecord) {
            params.taskCodeRecord = {
                ...params.taskCodeRecord,
                "deptNumber": this.record.deptNumber
            };
        }

        this.taskCodeFormViewService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.taskCodeRecord) {
                if (!params.isNew) {
                    let taskCodeRecord = angular.copy(data.taskCodeRecord);
                    taskCodeRecord.appliesToDmViewer = (taskCodeRecord.appliesToDmViewer == 'T') ? true : false;
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = taskCodeRecord;
                    }
                    if (angular.equals(this.domain.currenttaskCodeGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currenttaskCodeGridResults[this.domain.currentRecordIndex] = taskCodeRecord;
                    }
                    this.domain.currentSelectedRecord = taskCodeRecord;
                    this.record = data.taskCodeRecord;
                } else {
                    this.record = data.taskCodeRecord;
                    this.domain.currenttaskCodeGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(angular.copy(this.record));
                    this.domain.currentSelectedRecord = angular.copy(this.record);
                    this.domain.currentRecordIndex = this.domain.currentTaskCodeGridResults.length - 1;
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

export default TaskCodeFormViewController;
