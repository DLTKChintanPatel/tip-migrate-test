// LINT_TAG 9DAD8EF721530CAEA842C1E3D5E95C38CFEE5C0E97EDB3A62A183A11A6B5CBC4
'use strict';
import $log from 'hlog';
import ExportClassificationController from '../exportClassification.controller';

class ExportClassificationFormViewController extends ExportClassificationController {
    constructor(exportClassificationFormViewService, dataService, $state, exportClassificationDomain, $stateParams, $q, $scope, $location, $timeout, exportClassificationService, messageDialogBoxService) {
        super("exportClassificationFormView", exportClassificationFormViewService, dataService, $state, exportClassificationDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.exportClassificationFormViewService = exportClassificationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportClassificationService = exportClassificationService;
        this.timeout = $timeout;
        this.record = {};
        let newExportClassificationRecord = {
            "businessUnit": this.userData.businessUnit,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newExportClassificationRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('EXPORT_CLASSIFICATION_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_EXPORT_CLASSIFICATION_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_EXPORT_CLASSIFICATION_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newExportClassificationRecord);
        });

        $scope.$on('DELETE_EXPORT_CLASSIFICATION_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_EXPORT_CLASSIFICATION_CHANGES', (event) => {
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
        if ( !this.record.exportClassification ) {
            let warningMessage = this.vari[0].ENTER_EXPORT_CLASSIFICATION;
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
            "exportClassificationRecord": {
                ...this.record,
                "exportClassification":     this.record.exportClassification,
                "exportClassificationDesc": this.record.exportClassificationDesc,
                "rstatus":                  this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew": this.domain.newRecord
        };

        if (this.domain.newRecord) {
            params.exportClassificationRecord = {
                ...params.exportClassificationRecord,
                "exportClassification": this.record.exportClassification
            };
        }

        this.exportClassificationFormViewService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                //DUPLICATE_RECORD_IN_OTHER_BU
                warningMessage = warningMessage.replace("%1%", this.vari[0].EXPORT_CLASSIFICATION);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.exportClassificationRecord) {
                if (!params.isNew) {
                    let exportClassificationRecord = angular.copy(data.exportClassificationRecord);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = exportClassificationRecord;
                    }
                    if (angular.equals(this.domain.currentExportClassificationGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentExportClassificationGridResults[this.domain.currentRecordIndex] = exportClassificationRecord;
                    }
                    this.domain.currentSelectedRecord = exportClassificationRecord;
                    this.record = data.exportClassificationRecord;
                } else {
                    this.record = data.exportClassificationRecord;
                    this.domain.currentExportClassificationGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(angular.copy(this.record));
                    this.domain.currentSelectedRecord = angular.copy(this.record);
                    this.domain.currentRecordIndex = this.domain.currentExportClassificationGridResults.length - 1;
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

export default ExportClassificationFormViewController;
