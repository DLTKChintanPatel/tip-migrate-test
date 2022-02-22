// LINT_TAG D84FC9850A0804F383C0CCED1656C091DD5E84EE71D532FB2C741E7EBC204DE4
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../../grid/grid.controller';

class CAHumanFactoryCategoryController extends ComponentController {
    constructor ( name, dataService, cahumanfactorycategorydomain, cahumanfactorycategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, messageDialogBoxService );
        this.domain = cahumanfactorycategorydomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.$state = $state;
        // this.$stateParams = $stateParams;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.caHumanFactoryCategoryService = cahumanfactorycategoryservice;
        this.vari = this.dataService.returnLanguage();

        this.domain.viewOnly = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.isActive = this.domain.active;
        if (this.userData.menuAccessMap.CAfrmCaHumanFactorCategory168) {
            if (this.userData.menuAccessMap.CAfrmCaHumanFactorCategory168.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
            }
        }

        super.activate();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("CAHumanFactoryCategoryController tip:logout");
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

    getLoginIdRelationByModule( allRelations, module ) {
        let relationForModule = allRelations.filter( relation => {
            return relation.appliesToModule == module;
        });
        return relationForModule;
    }

    updateRecord(record, newStatus) {
        let idx = this.domain.caHumanFactoryCategoryGridData.indexOf(record);

        let done = false;
        let params = angular.copy(record);
        params.RStatus = newStatus;
        this.dataService.saveCaHumanFactoryCategoryData(params).then( data => {
            $log.info("saveCaHumanFactoryCategoryData:", data);
            if (!data.data.success) {
                let message = this.getVariMessage(data.data.message);
                // DUPLICATE_RECORD_IN_OTHER_BU
                this.warningMessage = message.replace("%1%", this.vari[0].HUMAN_FACTORY_CATEGORY);
                angular.element("#agWarningModal").modal("show");
            } else {
                done = data.data.success;
                if (!done) {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                }
                if ( done && idx >= 0 ) {
                    this.domain.caHumanFactoryCategoryGridData.splice(idx, 1);
                    if (this.domain.caHumanFactoryCategoryGridData.length > 0) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.caHumanFactoryCategoryGridData[0];
                    } else {
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }
                    this.scope.$broadcast('DELETE_RECORD');
                }
            }
        });
    }

    // save data
    saveData() {
        this.scope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.scope.$broadcast('CANCEL_DATA');
    }

    createRecord() {
        $log.info("createRecord");
        if (this.$state.current.name != 'app.cahumanfactorycategory.cahumanfactorycategoryformview') {
            this.$state.go('app.cahumanfactorycategory.cahumanfactorycategoryformview', { "redirectToState": 'new' });
        } else {
            this.scope.$broadcast('CREATE_RECORD');
        }
    }

    deleteRecord() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "I");
                }
            });
    }

    reactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].HUMAN_FACTORY_CATEGORY);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.domain.currentSelectedRecord.reactivating = true;
                    this.updateRecord(this.domain.currentSelectedRecord, "A");
                    // this.scope.$broadcast('REACTIVATE_RECORD');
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

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }
}

export default CAHumanFactoryCategoryController;
