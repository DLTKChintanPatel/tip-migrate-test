// LINT_TAG F05EDD8AEEDAAACA9ACE5CB61878FABAA827EDDA925026E2BA7E8EC295E4CBA
'use strict';

import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';

class PotentialAreasOfImpactController extends ComponentController {
    constructor(name, dataService, potentialAreasOfImpactDomain, potentialAreasOfImpactService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, messageDialogBoxService);
        this.domain = potentialAreasOfImpactDomain;
        this.scope = $scope;
        this.$stateParams = $stateParams;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.potentialAreasOfImpactService = potentialAreasOfImpactService;
        this.vari = this.dataService.returnLanguage();
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.setAccess();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        if (this.$stateParams.module && this.$stateParams.module != this.domain.module) {
            this.domain.clear();
            this.domain.module = this.$stateParams.module;
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("PotentialAreasOfImpactController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    setAccess() {
        this.domain.screenIsViewOnly = (this.$stateParams.accessType && this.$stateParams.accessType == 'E') ? false : true;
    }

    getLoginIdRelationByModule(allRelations, module) {
        let relationForModule = allRelations.filter(relation => {
            return relation.appliesToModule == module;
        });
        return relationForModule;
    }

    updateRecord(record, newStatus, deleteOrReactivate) {
        record.appliesToCa = record.appliesToCa != null ? (record.appliesToCa ? "T" : "F") : "F";
        record.appliesToApq = record.appliesToApq != null ? (record.appliesToApq ? "T" : "F") : "F";
        record.appliesToFme = record.appliesToFme != null ? (record.appliesToFme ? "T" : "F") : "F";
        record.appliesToRsk = record.appliesToRsk != null ? (record.appliesToRsk ? "T" : "F") : "F";
        record.RStatus = newStatus;
        let params = {
            "gCategory":    angular.copy(record),
            "businessUnit": this.userData.businessUnit
        };
        this.potentialAreasOfImpactService.updateSaveRskTypePotentialAreasOfImpactRecord(params).then(data => {
            $log.info("updateApprovalGroup:", data);
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (deleteOrReactivate) {
                    this.removeFromList();
                } else {
                    this.updateList(data.gCategory);
                }
            }
        });
    }

    updateList(record) {
        if (!this.domain.isNew) {
            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                let rowIndex = this.domain.originalGridData.findIndex(item => {
                    return item.category == record.category && item.businessUnit == record.businessUnit;
                });
                if (rowIndex != -1) {
                    this.domain.originalGridData[rowIndex] = record;
                }
            }
        } else {
            this.domain.potentialAreasOfImpactGridData.push(record);
            this.domain.createMapSource();
            this.domain.isNew = false;
        }
        this.setRecord(record);
    }

    removeFromList() {
        let index = this.domain.originalGridData.findIndex(item => {
            return item.category == this.domain.currentSelectedRecord.category && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
        });
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        index = this.domain.potentialAreasOfImpactGridData.findIndex(item => {
            return item.category == this.domain.currentSelectedRecord.category && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
        });
        if (index != -1) {
            this.domain.potentialAreasOfImpactGridData.splice(index, 1);
        }
        this.domain.createMapSource();
        if (this.domain.originalGridData.length > 0) {
            if (this.domain.originalGridData.length == this.domain.currentRecordIndex) {
                this.domain.currentRecordIndex--;
            }
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        } else {
            this.domain.currentRecordIndex = 0;
            this.setRecord(null);
        }
    }

    saveData() {
        this.scope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.scope.$broadcast('CANCEL_DATA');
    }

    createRecord() {
        this.domain.isNew = true;
        this.scope.$broadcast('CREATE_RECORD');
        this.$state.go('app.codemaintenance.potentialareasofimpact.potentialareasofimpactformview');
    }

    deleteRecord() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "I", true);
                }
            });
    }

    reactivate() {
        let warningMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE");
        warningMessage = warningMessage.replace("%1%", this.getVariMessage("CATEGORY_CODE"));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "A", true);
                }
            });
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.scope.$broadcast('RECORD_CHANGED');
    }

    allowPrev() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1);
    }
}

export default PotentialAreasOfImpactController;
