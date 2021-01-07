// LINT_TAG 73D59E7B4ACA8C188031D36F82DFABCC358CC9CAFDC52BD0E24D4B5A62E3B518
'use strict';

import $log from 'hlog';
import ComponentController from '../../components.controller';

class AssetFamilyController extends ComponentController {
    constructor(name, assetFamilyService, dataService, $state, assetFamilyDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = assetFamilyDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetFamilyService = assetFamilyService;
        this.vari = this.dataService.returnLanguage();

        console.log("AssetFamily:", this);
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

        if (!this.$state.previousState.name.includes("app.codemaintenance.assetfamily")) {
            this.domain.clear();
        }

        if (this.userData.gtData.gtAccessMap && this.userData.gtData.gtAccessMap.GTfrmGtToolFamily475.accessType == 'E') {
            this.domain.readOnly = false;
        } else {
            this.domain.readOnly = true;
        }
    }

    changeMovementFlags() {
        if (this.domain.currentAssetFamilyGridResults.length <= 1) {
            this.domain.canMoveFirst = true;
            this.domain.canMoveLast = true;
        } else if (this.domain.currentRecordIndex == 0) {
            this.domain.canMoveFirst = true;
            this.domain.canMoveLast = false;
        } else if (this.domain.currentRecordIndex == this.domain.currentAssetFamilyGridResults.length - 1) {
            this.domain.canMoveFirst = false;
            this.domain.canMoveLast = true;
        } else {
            this.domain.canMoveFirst = false;
            this.domain.canMoveLast = false;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;
        if (this.domain.currentAssetFamilyGridResults && this.domain.currentAssetFamilyGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentAssetFamilyGridResults[this.domain.currentRecordIndex]);
        }
        this.changeMovementFlags();
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;
        if (this.domain.currentAssetFamilyGridResults && this.domain.currentAssetFamilyGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentAssetFamilyGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentAssetFamilyGridResults[this.domain.currentRecordIndex]);
        }
        console.log("MOVE FRONT!!!");
        this.changeMovementFlags();
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;
        if (this.domain.currentAssetFamilyGridResults && this.domain.currentAssetFamilyGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentAssetFamilyGridResults[this.domain.currentRecordIndex]);
        }
        this.changeMovementFlags();
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;
        if (this.domain.currentAssetFamilyGridResults && this.domain.currentAssetFamilyGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentAssetFamilyGridResults.length - 1;
            this.setRecord(this.domain.currentAssetFamilyGridResults[this.domain.currentRecordIndex]);
        }
        this.changeMovementFlags();
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        if (record == null) {
            this.domain.headerAssetFamily = null;
            this.domain.headerAssetFamilyDesc = null;
        } else {
            this.domain.headerAssetFamily = record.toolFamily;
            this.domain.headerAssetFamilyDesc = record.toolFamilyDesc;
        }
        this.Scope.$broadcast('ASSET_FAMILY_RECORD_CHANGED');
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

    reactivateRecordConfirmModal() {
        let warningMessage = this.getVariMessage('ARE_YOU_SURE_YOU_WANT_TO_REACTIVATE_THIS_ASSET_FAMILY');
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.reactivateSelectedRecord();
            }
        });
    }

    reactivateSelectedRecord() {
        let params = {
            ...this.domain.currentSelectedRecord
        };
        this.assetFamilyService.deleteOrReactivateAssetFamilyRecord(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    deleteSelectedRecord() {
        let params = {
            ...this.domain.currentSelectedRecord
        };
        params.isNew = false;
        this.assetFamilyService.deleteOrReactivateAssetFamilyRecord(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentAssetFamilyGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
        this.domain.currentAssetFamilyGridResults = this.domain.currentAssetFamilyGridResults.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
        if (this.domain.currentAssetFamilyGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentAssetFamilyGridResults.length) {
            this.domain.currentRecordIndex--;
        }
        this.changeMovementFlags();
        this.setRecord(this.domain.currentAssetFamilyGridResults[this.domain.currentRecordIndex]);
    }

    createNewAssetFamily() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.headerAssetFamily = null;
        this.domain.headerAssetFamilyDesc = null;
        this.$state.go('app.codemaintenance.assetfamily.assetfamilyformview');
        this.Scope.$broadcast('CREATE_ASSET_FAMILY_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        if (this.domain.currentSelectedRecord) {
            this.domain.headerAssetFamily = this.domain.currentSelectedRecord.toolFamily;
            this.domain.headerAssetFamilyDesc = this.domain.currentSelectedRecord.toolFamilyDesc;
        }
        this.Scope.$broadcast('CANCEL_ASSET_FAMILY_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_ASSET_FAMILY_CHANGES');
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
}

export default AssetFamilyController;
