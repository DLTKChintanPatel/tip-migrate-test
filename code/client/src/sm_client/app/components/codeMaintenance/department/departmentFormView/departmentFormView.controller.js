// LINT_TAG FDAED4FD4535DC2EA13C8E01A0B5AEA9A1B357A0D87AFBC952204118919272C7
'use strict';
import $log from 'hlog';
import DepartmentController from '../department.controller';

class DepartmentFormViewController extends DepartmentController {
    constructor(departmentFormViewService, dataService, $state, departmentDomain, $stateParams, $q, $scope, $location, $timeout, departmentService, messageDialogBoxService) {
        super("departmentformview", departmentFormViewService, dataService, $state, departmentDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.departmentFormViewService = departmentFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.departmentService = departmentService;
        this.domain = departmentDomain;
        this.timeout = $timeout;
        this.record = {};

        let newDepartmentRecord = {
            "businessUnit":      this.userData.businessUnit,
            "appliesToDmViewer": false,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newDepartmentRecord);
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
            self.changeRecordTo(newDepartmentRecord);
        } );

        $scope.$on('DELETE_DEPARTMENT_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );

        $scope.$on('SAVE_DEPARTMENT_CHANGES', (event) => {
            self.saveData();
        });

        this.readOnly = false;
        if (this.domain.accessType != "E") {
            this.readOnly = true;
        }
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
            "departmentRecord": {
                ...this.record,
                "deptName":          this.record.deptName,
                "deptCode":          this.record.deptCode,
                "appliesToDmViewer": this.record.appliesToDmViewer ? 'T' : 'F',
                "rstatus":           this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew": this.domain.newRecord
        };

        if (this.domain.newRecord) {
            params.departmentRecord = {
                ...params.departmentRecord,
                "deptNumber": this.record.deptNumber
            };
        }

        this.departmentFormViewService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                //DUPLICATE_RECORD_IN_OTHER_BU
                warningMessage = warningMessage.replace("%1%", this.vari[0].DEPARTMENT);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.departmentRecord) {
                if (!params.isNew) {
                    let departmentRecord = angular.copy(data.departmentRecord);
                    departmentRecord.appliesToDmViewer = (departmentRecord.appliesToDmViewer == 'T') ? true : false;
                    data.departmentRecord.appliesToDmViewer = departmentRecord.appliesToDmViewer;
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = departmentRecord;
                    }
                    if (angular.equals(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex] = departmentRecord;
                    }
                    this.domain.currentSelectedRecord = departmentRecord;
                    this.record = data.departmentRecord;
                } else {
                    data.departmentRecord.appliesToDmViewer = data.departmentRecord.appliesToDmViewer == "T";
                    this.record = data.departmentRecord;
                    this.domain.currentDepartmentGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(angular.copy(this.record));
                    this.domain.currentSelectedRecord = angular.copy(this.record);
                    this.domain.currentRecordIndex = this.domain.currentDepartmentGridResults.length - 1;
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

export default DepartmentFormViewController;
