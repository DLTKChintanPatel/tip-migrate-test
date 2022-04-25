// LINT_TAG 49C8ACA2C0F2EB7EC171A0D531528CDC3084B0B7B9F0C6BBB50172A32349B33
'use strict';

import $log from 'hlog';
import ComponentController from '../../components.controller';

class SfeWorkOrderPriorityController extends ComponentController {
    constructor(name, sfeWorkOrderPriorityService, dataService, $state, sfeWorkOrderPriorityDomain,
        $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = sfeWorkOrderPriorityDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.sfeWorkOrderPriorityService = sfeWorkOrderPriorityService;
        this.vari = this.dataService.returnLanguage();
        console.log("sfeWorkOrderPriority:", this);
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

        if (!this.$state.previousState.name.includes("app.codemaintenance.sfeworkorderpriority")) {
            this.domain.clear();
        }
        this.domain.isScreenReadOnly = true;
        if (this.userData && this.userData.menuAccessMap["SFEfrmSfeWorkOrderPriority828"] && this.userData.menuAccessMap["SFEfrmSfeWorkOrderPriority828"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }

        this.validateUnAuthorizedAccess("SFEfrmSfeWorkOrderPriority828");
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSfeWorkOrderPriorityGridResults && this.domain.currentSfeWorkOrderPriorityGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSfeWorkOrderPriorityGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSfeWorkOrderPriorityGridResults && this.domain.currentSfeWorkOrderPriorityGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSfeWorkOrderPriorityGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentSfeWorkOrderPriorityGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSfeWorkOrderPriorityGridResults && this.domain.currentSfeWorkOrderPriorityGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentSfeWorkOrderPriorityGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSfeWorkOrderPriorityGridResults && this.domain.currentSfeWorkOrderPriorityGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSfeWorkOrderPriorityGridResults.length - 1;
            this.setRecord(this.domain.currentSfeWorkOrderPriorityGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('SFE_WORK_ORDER_PRIORITY_RECORD_CHANGED');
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].SFE_WORK_ORDER_PRIORITY);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "sfeWorkOrderPriority": {
                            ...this.domain.currentSelectedRecord,
                            "rstatus": 'A'
                        },
                        "reactivating": true
                    };

                    this.sfeWorkOrderPriorityService.saveOrUpdateSfeWorkOrderPriority(params).then(data => {
                        if (data.message) {
                            let message = this.getVariMessage(data.message);
                            // DUPLICATE_RECORD_IN_OTHER_BU
                            message = message.replace("%1%", this.vari[0].SFE_WORK_ORDER_PRIORITY);
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "sfeWorkOrderPriority": {
                ...this.domain.currentSelectedRecord,
                "rstatus": 'I'
            }
        };

        this.sfeWorkOrderPriorityService.saveOrUpdateSfeWorkOrderPriority(params).then(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                // DUPLICATE_RECORD_IN_OTHER_BU
                message = message.replace("%1%", this.vari[0].SFE_WORK_ORDER_PRIORITY);
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentSfeWorkOrderPriorityGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
        if (this.domain.currentSfeWorkOrderPriorityGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentSfeWorkOrderPriorityGridResults.length) {
            this.domain.currentRecordIndex--;
        }
        this.setRecord(this.domain.currentSfeWorkOrderPriorityGridResults[this.domain.currentRecordIndex]);
    }

    createNewSfeWorkOrderPriority() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.$state.go('app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityformview');
        this.Scope.$broadcast('CREATE_SFE_WORK_ORDER_PRIORITY_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.Scope.$broadcast('CANCEL_SFE_WORK_ORDER_PRIORITY_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_SFE_WORK_ORDER_PRIORITY_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.newRecord || this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    allowPrev() {
        return this.domain.currentSfeWorkOrderPriorityGridResults && this.domain.currentSfeWorkOrderPriorityGridResults.length && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentSfeWorkOrderPriorityGridResults && this.domain.currentSfeWorkOrderPriorityGridResults.length && this.domain.currentRecordIndex < (this.domain.currentSfeWorkOrderPriorityGridResults.length - 1);
    }
}

export default SfeWorkOrderPriorityController;
