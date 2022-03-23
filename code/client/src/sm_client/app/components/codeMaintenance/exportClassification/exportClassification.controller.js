// LINT_TAG 287957D12AE4B6E892168F72FF15867EF69523549349B4CBC634A3907194797B
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class ExportClassificationController extends ComponentController {
    constructor(name, exportClassificationService, dataService, $state, exportClassificationDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = exportClassificationDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.exportClassificationService = exportClassificationService;
        this.vari = this.dataService.returnLanguage();
        console.log("ExportClassification:", this);
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        let accessType = this.userData.menuAccessMap.ACfrmExportClassification330.accessType;
        if (accessType == 'E') {
            this.readOnly = false;
        } else {
            this.readOnly = true;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentExportClassificationGridResults && this.domain.currentExportClassificationGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentExportClassificationGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentExportClassificationGridResults && this.domain.currentExportClassificationGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentExportClassificationGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentExportClassificationGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentExportClassificationGridResults && this.domain.currentExportClassificationGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentExportClassificationGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentExportClassificationGridResults && this.domain.currentExportClassificationGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentExportClassificationGridResults.length - 1;
            this.setRecord(this.domain.currentExportClassificationGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('EXPORT_CLASSIFICATION_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].EXPORT_CLASSIFICATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "exportClassificationRecord": {
                            ...this.domain.currentSelectedRecord,
                            "RStatus": 'A'
                        },
                        "isNew":          false,
                        "isReactivating": true
                    };

                    this.exportClassificationService.deleteOrReactivateExportClassificationRecord(params).then(data => {
                        if (data.message) {
                            let message = data.message;
                            let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].EXPORT_CLASSIFICATION);
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "exportClassificationRecord": {
                ...this.domain.currentSelectedRecord,
                "RStatus": 'I'
            },
            "isNew": false
        };

        this.exportClassificationService.deleteOrReactivateExportClassificationRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentExportClassificationGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentExportClassificationGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
            this.segmentScope.$broadcast('DELETE_EXPORT_CLASSIFICATION_RECORD');
        } else if (this.domain.currentRecordIndex == this.domain.currentExportClassificationGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentExportClassificationGridResults[this.domain.currentRecordIndex]);
            this.segmentScope.$broadcast('DELETE_EXPORT_CLASSIFICATION_RECORD');
        } else {
            this.setRecord(this.domain.currentExportClassificationGridResults[this.domain.currentRecordIndex]);
            this.segmentScope.$broadcast('DELETE_EXPORT_CLASSIFICATION_RECORD');
        }
    }

    createNewExportClassification() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.exportclassification.exportclassificationformview');
        this.segmentScope.$broadcast('CREATE_EXPORT_CLASSIFICATION_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_EXPORT_CLASSIFICATION_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_EXPORT_CLASSIFICATION_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    allowPrev() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1);
    }
}

export default ExportClassificationController;
