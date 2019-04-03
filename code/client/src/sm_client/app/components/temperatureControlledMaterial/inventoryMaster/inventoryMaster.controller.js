// LINT_TAG 7FF635BB00A804FAB6DE850C575B0D749B9CCCD23DE6D5DA85AF9646754310F8
'use strict';
import ComponentController from './../../components.controller';


class InventoryMasterController extends ComponentController {
    constructor(name, dataService, $state, $q, $scope, inventoryMasterDomain, inventoryMasterService, $stateParams, $compile, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = inventoryMasterDomain;
        this.inventoryMasterService = inventoryMasterService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.$compile = $compile;
        this.$scope = $scope;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.name = name;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isImUpdating = false;
        this.domain.isImCreating = false;
        if (!this.vari) {
            this.initLanguage(this.timeout);
        }

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.activate();
    }

    activate() {
        super.activate();
    }

    prevRecord() {
        if (this.domain.currentInventoryMasterListGridResults && this.domain.currentInventoryMasterListGridResults.length > 1 && this.domain.currentIMIndex > 0) {
            this.domain.currentIMIndex--;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentInventoryMasterListGridResults && this.domain.currentInventoryMasterListGridResults.length > 1 && this.domain.currentIMIndex < this.domain.currentInventoryMasterListGridResults.length - 1) {
            this.domain.currentIMIndex++;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentInventoryMasterListGridResults && this.domain.currentInventoryMasterListGridResults.length > 1) {
            this.domain.currentIMIndex = 0;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentInventoryMasterListGridResults && this.domain.currentInventoryMasterListGridResults.length > 1) {
            this.domain.currentIMIndex = this.domain.currentInventoryMasterListGridResults.length - 1;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedIM = record;
        this.domain.currentSelectedIM.shelfLifeExpirationDate = new Date(this.domain.currentSelectedIm.shelfLifeExpirationDate);
        this.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
    }

    allowFirst() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != 0 && this.domain.currentInventoryMasterListGridResults.length;
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != 0 && this.domain.currentInventoryMasterListGridResults.length;
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != this.domain.currentInventoryMasterListGridResults.length - 1 && this.domain.currentInventoryMasterListGridResults.length;
    }

    allowLast() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != this.domain.currentInventoryMasterListGridResults.length - 1 && this.domain.currentInventoryMasterListGridResults.length;
    }

    allowRequalification() {
        return this.domain.currentSelectedIM.requalificationLimit > 0 && this.domain.currentSelectedIM.requalificationPerformed < this.domain.currentSelectedIM.requalificationLimit;
    }

    canSave() {
        return !this.domain.recordEdited;
    }

    canCancel() {
        return !this.domain.recordEdited;
    }

    canCreate() {
        return this.domain.recordEdited;
    }

    canDelete() {
        return this.domain.recordEdited;
    }

    saveChanges() {
        this.$scope.$broadcast('SAVE_CHANGES');
    }

    cancelChanges() {
        this.clearFlags();
        this.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    createIm() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
        this.$state.go('app.inventorymaster.inventory');
    }

    openRequalificationPrompt() {
        angular.element('#requalification').modal('show');
        angular.element('#requalification').on('hide.bs.modal', () => {
            angular.element('#requalification').on('hide.bs.modal', () => {
            });
        });
    }

    deleteWarning() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord();
                }
            });
    }

    deleteOrReactivateSelectedRecord() {
        const self = this;
        let params = {
            tcmInventoryPk: this.domain.currentSelectedIM.tcmInventoryPk,
            businessUnit: this.userData.businessUnit,
        };

        this.dataService.deleteOrReactivateInventory(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentInventoryMasterListGridResults.splice(this.domain.currentIMIndex, 1);
        this.domain.inventoryMasterListGridData = this.domain.inventoryMasterListGridData.filter(item => !angular.equals(item, this.domain.currentSelectedIM));
        if (this.domain.currentInventoryMasterListGridResults.length == 0) {
            this.domain.currentIMIndex = 0;
            this.domain.currentSelectedIM = {};
        } else if (this.domain.currentIMIndex == this.domain.currentInventoryMasterListGridResults.length) {
            this.domain.currentIMIndex--;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        } else {
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
        this.domain.createMapSource();
        this.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
    }
}

export default InventoryMasterController;
