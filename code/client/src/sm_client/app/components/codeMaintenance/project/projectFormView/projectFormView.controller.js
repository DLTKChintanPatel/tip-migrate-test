// LINT_TAG 4C5022CE06CD14845941FAC22A4DC33C5FCDD8D58E0A41335FA6911131FC53AC
'use strict';
import $log from 'hlog';
import ProjectController from '../project.controller'

class ProjectFormViewController extends ProjectController {
    constructor(projectFormViewService, dataService, $state, projectDomain, $stateParams, $q, $scope, $location, $timeout, projectService) {
        super("projectFormView", projectService, dataService, $state, projectDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.projectFormViewService = projectFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.projectService = projectService;
        this.timeout = $timeout;

        let newProjectRecord = {
            businessUnit: this.userData.businessUnit,
            appliesToFracas: false,
            useProjMrbAppr: false,
            contractType: '',
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newProjectRecord)
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('PROJECT_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_PROJECT_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_PROJECT_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newProjectRecord);
        });

        $scope.$on('DELETE_PROJECT_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_PROJECT_CHANGES', (event) => {
            this.saveData();
        });
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.rstatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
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
        if (!this.record.project || this.record.project == '') {
            this.focusId = 'project';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_VALID_PROJECT_BEFORE_CONTINUING');
            angular.element('#warningProjectForm').modal('show');
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            contract: {
                ...this.record,
                appliesToFracas: this.record.appliesToFracas == true ? 'T' : 'F',
                useProjMrbAppr: this.record.useProjMrbAppr == true ? 'T' : 'F',
                rstatus: this.domain.newRecord ? 'A' : this.record.rstatus
            },
            isNew: this.domain.newRecord,
            businessUnit: this.userData.businessUnit,
        };

        if (this.domain.newRecord) {
            params.contract = {
                ...params.contract,
                project: this.record.project
            }
        }

        this.projectService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                angular.element('#warningProjectForm').modal('show');
            } else if (data.contract) {
                data.contract.appliesToFracas = data.contract.appliesToFracas == 'T' ? true : false;
                data.contract.useProjMrbAppr = data.contract.useProjMrbAppr == 'T' ? true : false;
                if (!params.isNew) {
                    let contract = angular.copy(data.contract);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = contract;
                    }
                    if (angular.equals(this.domain.currentProjectGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentProjectGridResults[this.domain.currentRecordIndex] = contract;
                    }
                    this.domain.currentSelectedRecord = contract;
                    this.record = data.contract;
                } else {
                    this.record = data.contract;
                    this.domain.currentProjectGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentProjectGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentProjectGridResults[this.domain.currentRecordIndex];
                }
                this.timeout(() => {
                    this.clearDomainFlags();
                }, 0);
            }
        })
    }

    warningModalClickOK() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = null;
        }
    }
}

export default ProjectFormViewController;
