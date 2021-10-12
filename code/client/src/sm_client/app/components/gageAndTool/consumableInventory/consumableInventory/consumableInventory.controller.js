// LINT_TAG 3822AA58E37CE738FA4CADF883F9F487A7AB8914FA9981154F6FFC633022EB6
'use strict';

import ComponentController from '../../../components.controller';

class ConsumableInventoryController extends ComponentController {
    constructor(name, dataService, consumableInventoryDomain, consumableInventoryService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.domain = consumableInventoryDomain;
        this.vari = this.dataService.returnLanguage();
        this.consumableInventoryService = consumableInventoryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.userHasEditAccess = this.getEditAccess();

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    getEditAccess() {
        return this.userData.menuAccessMap.GTfrmConsumableInventory1150.accessType === 'E' && this.userData.businessUnitObj.buIsMasterBu === 'F';
    }

    navToQueryTab() {
        this.$state.go('app.consumableinventory.consumableinventoryquery');
    }

    navToListTab() {
        this.$state.go("app.consumableinventory.consumableinventorylist");
    }

    navToFormViewTab() {
        this.$state.go('app.consumableinventory.consumableinventoryformview');
    }

    triggerSave() {
        this.scope.$broadcast('SAVE_DATA');
    }

    allowPrev() {
        return this.domain.gridDataResults &&
               this.domain.gridDataResults.length > 1 &&
               this.domain.currentRecordIndex > 0 &&
               !this.domain.recordEdited;
    }

    allowNext() {
        return this.domain.gridDataResults &&
               this.domain.gridDataResults.length > 1 &&
               this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1 &&
               !this.domain.recordEdited;
    }

    firstRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 0) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 0) {
            this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    createRecord() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.navToFormViewTab();
        this.scope.$broadcast('CREATE_DATA');
    }

    cancelData() {
        this.domain.newRecord = false;
        this.domain.recordEdited = false;
        this.scope.$broadcast('RECORD_CHANGED');
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.scope.$broadcast('RECORD_CHANGED');
    }

    deleteRecord() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_REC_YES_NO"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.domain.currentSelectedRecord.rstatus = 'I';
                let params = {
                    "consumableInventory": this.domain.currentSelectedRecord,
                    "businessUnit":        this.userData.businessUnit
                };
                this.consumableInventoryService.saveOrUpdateConsumableInventory(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.removeFromGrid();
                    }
                });
            }
        });
    }

    reactivate() {
        this.domain.currentSelectedRecord.rstatus = 'A';
        let params = {
            "consumableInventory": this.domain.currentSelectedRecord,
            "businessUnit":        this.userData.businessUnit
        };
        this.consumableInventoryService.saveOrUpdateConsumableInventory(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    saveData(record) {
        let params = {
            "consumableInventory": record,
            "comments":            this.domain.comments,
            "commentsUpdated":     this.domain.commentsUpdated,
            "businessUnit":        this.userData.businessUnit
        };
        this.consumableInventoryService.saveOrUpdateConsumableInventory(params).then(data => {
            if (data.message) {
                if (data.message === "DUPLICATE_CONSUMABLE_INV_EXISTS") {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        $('#itemNumber').focus();
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                let consumableInventory = data.consumableInventory;
                if (this.domain.newRecord) {
                    this.domain.originalGridData.push(consumableInventory);
                    this.domain.gridDataResults.push(consumableInventory);
                    this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1, consumableInventory);
                    }
                    this.domain.gridDataResults[this.domain.currentRecordIndex] = consumableInventory;
                }
                this.domain.currentSelectedRecord = consumableInventory;
                this.cancelData();
            }
        });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
            this.scope.$broadcast('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.navToQueryTab();
        }
        this.cancelData();
    }
}

export default ConsumableInventoryController;