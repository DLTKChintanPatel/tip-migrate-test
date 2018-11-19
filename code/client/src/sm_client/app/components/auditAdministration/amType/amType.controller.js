// LINT_TAG 680CB30A5E03FBF27E087C76578E792E818C5136D503B61FB49899EC6FEF8EAB
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class AmTypeController extends ComponentController {
    constructor(name, amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = amTypeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.amTypeService = amTypeService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

    }

    setRecord(record){
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('AM_TYPE_RECORD_CHANGED');
    }

    firstRecord() {
        if (this.domain.amTypeGridData && this.domain.amTypeGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.amTypeGridData && this.domain.amTypeGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.amTypeGridData && this.domain.amTypeGridData.length > 1 && this.domain.currentRecordIndex < this.domain.amTypeGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.amTypeGridData && this.domain.amTypeGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.amTypeGridData.length - 1;
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    updateSaveAmTypeRecord() {
        const params = {
            amType: this.domain.currentSelectedRecord,
            isDeleting: false
        }

        return this.amTypeService
            .updateSaveAmTypeRecord(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    angular.element('#amTypeWarningModal').modal('show');
                } else {
                    if (this.domain.isCreatingNew) {
                        this.domain.amTypeGridData.push(data.amType);
                        this.domain.amTypeGridOriginalData = angular.copy(this.amTypeGridData);
                    } else {
                        this.domain.amTypeGridData[this.domain.currentRecordIndex] = data.amType;
                    }
                }
            })
    }

    createNewAmType() {
        const newAuditType = {
            auditTypeCode: '',
            typeDesc: ''
        };

        this.domain.amTypeGridData.push(newAuditType);
        this.domain.currentSelectedRecord = newAuditType;
        this.domain.currentRecordIndex = this.domain.amTypeGridData.length - 1;
    }
}

export default AmTypeController;