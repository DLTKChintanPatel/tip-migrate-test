// LINT_TAG 2C7115DF7E760552C62532EC33F612FE38C98413EEFF7A18570347F8419CE07A
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../../grid/grid.controller';

class CACategoryController extends ComponentController {
    constructor ( name, dataService, cacategorydomain, cacategoryservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, messageDialogBoxService );
        this.domain = cacategorydomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.$state = $state;
        // this.$stateParams = $stateParams;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.caCategoryService = cacategoryservice;
        this.vari = this.dataService.returnLanguage();

        this.domain.viewOnly = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        if (this.userData.menuAccessMap.CAfrmCaDiscrepCatCodes168) {
            if (this.userData.menuAccessMap.CAfrmCaDiscrepCatCodes168.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
            }
        }

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("CACategoryController tip:logout");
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
        let idx = this.domain.caCategoryGridData.findIndex( function(elem) {
            return (elem.caCategory == record.caCategory && elem.businessUnit == record.businessUnit);
        });

        let done = false;
        let params = angular.copy(record);
        params.RStatus = newStatus;
        this.dataService.saveCaCategoryData(params).then( data => {
            $log.info("updateApprovalGroup:", data);
            if (!data.data.success) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#agWarningModal").modal("show");
            } else {
                done = data.data.success;
                if (!done) {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                }
                if ( done && idx >= 0 ) {
                    this.domain.caCategoryGridData.splice(idx, 1);
                    if (this.domain.caCategoryGridData.length > 0) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.caCategoryGridData[0];
                    } else {
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }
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
        if (this.$state.current.name != 'app.cacategory.cacategoryformview') {
            this.$state.go('app.cacategory.cacategoryformview', { "redirectToState": 'new' });
        } else {
            this.scope.$broadcast('CREATE_RECORD');
        }
    }

    deleteRecord() {
        let warningMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "I");
                }
            });
        this.scope.$broadcast('DELETE_RECORD');
    }

    reactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CA_CATEGORY);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    // this.scope.$broadcast('REACTIVATE_RECORD');
                    this.updateRecord(this.domain.currentSelectedRecord, "A");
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
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }
}

export default CACategoryController;
