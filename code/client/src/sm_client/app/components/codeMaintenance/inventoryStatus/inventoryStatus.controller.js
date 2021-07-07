// LINT_TAG 8EC8855A2C1EE119C31756842EE4BF9BF504E6798D65A4F21FC4884AD759127F
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class InventoryStatusController extends ComponentController {
    constructor(name, inventoryStatusService, dataService, $state, inventoryStatusDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.domain = inventoryStatusDomain;
        this.scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.inventoryStatusService = inventoryStatusService;
        this.readOnly = this.userData.menuAccessMap.TCMfrmInventoryStatus1007.accessType == 'E' ? false : true;
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.domain.currentSelectedRecord = this.domain.visibleItems[0];
        this.updateBtnStateAndSendBroadCast();
    }

    prevRecord() {
        let index = this.domain.currentRecordIndex - 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    nextRecord() {
        let index = this.domain.currentRecordIndex + 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    lastRecord() {
        let index = this.domain.visibleItems.length - 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    newRecord() {
        this.domain.setEditModeBtnState();
        this.domain.newRecord = true;
        this.domain.formMode == this.enums.FROM_MODE_NEW;
        this.$state.go('app.codemaintenance.inventorystatus.inventorystatusformview');
        this.scope.$broadcast('CREATE_INVENTORY_STATUS_RECORD');
    }

    deleteSelectedRecord() {
        let params = {
            "tcmInvStatPk": this.domain.currentSelectedRecord.tcmInvStatPk,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.inventoryStatusService.deleteOrReactivateInventoryStatusRecord(params).then(response => {
            if (response.message) {
                let warningMessage = response.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid(response);
                $( "#deleteButton" ).blur();
            }
        });
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.scope.$broadcast('INVENTORY_STATUS_RECORD_CHANGED');
    }

    removeFromGrid(response) {
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item.tcmInvStatPk, response.tcmInventoryStatus.tcmInvStatPk));
        this.domain.gridData = this.domain.originalGridData;
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.originalGridData.length) {
            this.domain.currentRecordIndex--;
        }
        this.setRecord( this.domain.originalGridData[this.domain.currentRecordIndex]);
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

    acceptChange() {
        this.scope.$broadcast('INVENTORY_STATUS_ADD');
    }

    cancelChange() {
        this.domain.newRecord = false;
        this.scope.$broadcast('INVENTORY_STATUS_CANCEL');
    }
    saveChanges() {
        this.scope.$broadcast('SAVE_INVENTORY_STATUS_CHANGES');
    }

    updateBtnStateAndSendBroadCast() {
        this.domain.setBrowseModeBtnState();
        this.scope.$broadcast('INVENTORY_STATUS_RECORD_CHANGED');
    }
}

export default InventoryStatusController;