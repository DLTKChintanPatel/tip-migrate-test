// LINT_TAG A62143E95C1A679ED2C91C45CC17BCAE98914CC09E9FBD298AAE61E7D7706315
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class AllocationStatusController extends ComponentController {
    constructor(name, allocationStatusService, dataService, $state, $timeout, allocationStatusDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = allocationStatusDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.userData = this.userData;
        this.allocationStatusService = allocationStatusService;
        this.vari = this.dataService.returnLanguage();
        console.log("AllocationStatus:", this);
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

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
        if (!this.$state.previousState.name.includes("app.codemaintenance.allocationstatus")) {
            this.domain.clear();
        }

        this.readOnly = this.userData.menuAccessMap.TCMfrmAllocationStatus1007.accessType == 'E' ? false : true;
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentAllocationStatusGridResults && this.domain.currentAllocationStatusGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentAllocationStatusGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentAllocationStatusGridResults && this.domain.currentAllocationStatusGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentAllocationStatusGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentAllocationStatusGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentAllocationStatusGridResults && this.domain.currentAllocationStatusGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentAllocationStatusGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentAllocationStatusGridResults && this.domain.currentAllocationStatusGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentAllocationStatusGridResults.length - 1;
            this.setRecord(this.domain.currentAllocationStatusGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.checkDifferentBusinessUnit(record);
        this.domain.currentSelectedRecord = record;
        this.domain.setBrowseModeBtnState();
        this.Scope.$broadcast('ALLOCATION_STATUS_RECORD_CHANGED');
    }

    checkDifferentBusinessUnit(row) {
        this.domain.isDifferentBusinessUnit = row ? (row.businessUnit != this.userData.businessUnit) ? true : false : false;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_ALLOCATION_STATUS_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        this.domain.setEditModeBtnState();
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
        let params = {
            ...this.domain.currentSelectedRecord,
            "active": this.domain.currentSelectedRecord.active
        };
        delete params.authoredAt;
        delete params.revisedAt;
        this.allocationStatusService.deleteOrReactivateAllocationStatusRecord(params).then(data => {
            if (!data.tcmAllocationStatus) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    deleteSelectedRecord() {
        let params = {
            ...this.domain.currentSelectedRecord,
            "active": this.domain.currentSelectedRecord.active
        };
        delete params.authoredAt;
        delete params.revisedAt;
        params.defaultForNewAlloc = params.defaultForNewAlloc ? "T" : "F";
        params.preventMaterialUsage = params.preventMaterialUsage ? "T" : "F";
        this.allocationStatusService.deleteOrReactivateAllocationStatusRecord(params).then(data => {
            if (!data.tcmAllocationStatus) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentAllocationStatusGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
        if (this.domain.currentAllocationStatusGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
            this.setRecord(this.domain.currentSelectedRecord);
        } else if (this.domain.currentRecordIndex == this.domain.currentAllocationStatusGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentAllocationStatusGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewAllocationStatus() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.setEditModeBtnState();
        this.$state.go('app.codemaintenance.allocationstatus.allocationstatusformview');
        this.Scope.$broadcast('CREATE_ALLOCATION_STATUS_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.setBrowseModeBtnState();
        this.Scope.$broadcast('CANCEL_ALLOCATION_STATUS_CHANGES');
    }
}

export default AllocationStatusController;
