// LINT_TAG 6AAAE69EAA3C4B4B1E8EF6A7E5C8C446D38B9311D3FCF345820B1537D6F7526C
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class CostWorkTypeController extends ComponentController {
    constructor(name, costWorkTypeService, dataService, $state, costWorkTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, costWorkTypeDomain);
        this.costWorkTypeService = costWorkTypeService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = costWorkTypeDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        console.log("CostWorkType:", this);
        if (!this.vari) {
            this.initLanguage(timeout);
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

        if (!this.$state.previousState.name.includes("app.codemaintenance.costworktype")) {
            this.domain.clear();
        }

        this.setAccess();
    }

    setAccess() {
        if (this.userData.menuAccessMap.CHfrmChCostWorkType509 && this.userData.menuAccessMap.CHfrmChCostWorkType509.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.originalGridData.length && this.domain.currentRecordIndex != this.domain.originalGridData.length - 1;
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.originalGridData.length && this.domain.currentRecordIndex;
    }

    disableAdd() {
        return this.domain.recordEdited || !(this.userData.menuAccessMap.CHfrmChCostWorkType509 && this.userData.menuAccessMap.CHfrmChCostWorkType509.accessType == 'E');
    }

    disableDelete() {
        return this.domain.recordEdited || this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRecord);
    }

    canSaveOrCancel() {
        return this.domain.recordEdited && !this.domain.isScreenReadOnly;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.Scope.$broadcast('COST_WORK_TYPE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('I');
                }
            });
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].COST_WORK_TYPE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('A');
                }
            });
    }

    deleteOrReactivateSelectedRecord(rStatus) {
        let params = {
            "costWorkType": {
                ...this.domain.currentSelectedRecord,
                "rstatus": rStatus
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        false,
        };
        if (rStatus == "A") {
            params.isReactivating = true;
        }

        this.costWorkTypeService.updateSaveCostWorkType(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].COST_WORK_TYPE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.Scope.$broadcast('COST_WORK_TYPE_RECORD_CHANGED');
    }

    createNewCostWorkType() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.Scope.$broadcast('COST_WORK_TYPE_RECORD_CHANGED');
        this.$state.go('app.codemaintenance.costworktype.costworktypeformview');
    }

    cancelChanges() {
        this.clearFlags();
        this.Scope.$broadcast('COST_WORK_TYPE_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_COST_WORK_TYPE_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }
}

export default CostWorkTypeController;
