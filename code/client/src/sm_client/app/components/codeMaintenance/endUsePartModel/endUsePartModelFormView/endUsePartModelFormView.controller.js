// LINT_TAG 50B96500D2DA2FC54CEFBBAF6256E1F51B6CA50AA9669CAFFCCA33B2656AD270
'use strict';
import $log from 'hlog';
import EndUsePartModelController from '../endUsePartModel.controller';

class EndUsePartModelFormViewController extends EndUsePartModelController {
    constructor(endUsePartModelFormViewService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $location, $timeout, endUsePartModelService) {
        super("endUsePartModelFormView", endUsePartModelService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.endUsePartModelFormViewService = endUsePartModelFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.endUsePartModelService = endUsePartModelService;
        this.timeout = $timeout;

        let newEndUsePartModelRecord = {
            "businessUnit": this.userData.businessUnit,
            // TODO:
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newEndUsePartModelRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('END_USE_PART_MODEL_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_END_USE_PART_MODEL_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_END_USE_PART_MODEL_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newEndUsePartModelRecord);
        } );

        $scope.$on('DELETE_END_USE_PART_MODEL_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );

        $scope.$on('SAVE_END_USE_PART_MODEL_CHANGES', (event) => {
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
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "endUsePartModel": {
                ...this.record,

                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
        };

        this.endUsePartModelService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                angular.element('#warningEndUsePartModelForm').modal('show');
            } else if (data.endUsePartModel) {
                if (!params.isNew) {
                    let endUsePartModel = angular.copy(data.endUsePartModel);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = endUsePartModel;
                    }
                    if (angular.equals(this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex] = endUsePartModel;
                    }
                    this.domain.currentSelectedRecord = endUsePartModel;
                    this.record = data.endUsePartModel;
                } else {
                    this.record = data.endUsePartModel;
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentEndUsePartModelGridResults.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentEndUsePartModelGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentEndUsePartModelGridResults[this.domain.currentRecordIndex];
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

export default EndUsePartModelFormViewController;
