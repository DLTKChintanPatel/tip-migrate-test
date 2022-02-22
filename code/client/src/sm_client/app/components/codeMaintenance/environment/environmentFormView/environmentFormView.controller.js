// LINT_TAG FE544E8B496BF375B4CEA264065E040770479D375E76940E8CFC6F4A9AE675E0
'use strict';
import $log from 'hlog';
import EnvironmentController from '../environment.controller';

class EnvironmentFormViewController extends EnvironmentController {
    constructor(environmentFormViewService, dataService, $state, environmentDomain, $stateParams, $q, $scope, $location, $timeout, environmentService, messageDialogBoxService) {
        super("environmentFormView", environmentService, dataService, $state, environmentDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.environmentFormViewService = environmentFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.environmentService = environmentService;
        this.timeout = $timeout;

        let newEnvironmentRecord = {
            "businessUnit": this.userData.businessUnit,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newEnvironmentRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('ENVIRONMENT_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_ENVIRONMENT_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_ENVIRONMENT_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newEnvironmentRecord);
        });

        $scope.$on('DELETE_ENVIRONMENT_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_ENVIRONMENT_CHANGES', (event) => {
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
        if (!this.record.environment || this.record.environment == '') {
            this.focusId = 'environment';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_ENVIRONMENT_BEFORE_CONTINUING');
            angular.element('#warningEnvironmentForm').modal('show');
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "environment": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
        };

        this.environmentService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].ENVIRONMENT);
                angular.element('#warningEnvironmentForm').modal('show');
            } else if (data.environment) {
                if (!params.isNew) {
                    let environment = angular.copy(data.environment);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = environment;
                    }
                    if (angular.equals(this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex] = environment;
                    }
                    this.domain.currentSelectedRecord = environment;
                    this.record = data.environment;
                } else {
                    this.record = data.environment;
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentEnvironmentGridResults.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentEnvironmentGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex];
                }
                this.timeout(() => {
                    this.clearDomainFlags();
                }, 0);
            }
        });
    }

    warningModalClickOK() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = null;
        }
    }
}

export default EnvironmentFormViewController;
