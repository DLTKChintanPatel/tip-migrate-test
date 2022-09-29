// LINT_TAG 7A094A157937BB564E9BC8A4D8DE88C2AF9F912C10D1E3D2EBB0F606551A7BE9
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../grid/grid.controller';

class ApprovalGroupController extends ComponentController {
    constructor ( name, dataService, approvalgroupdomain, approvalgroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = approvalgroupdomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.timeout = $timeout;
        this.$state = $state;
        // this.$stateParams = $stateParams;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.approvalGroupService = approvalgroupservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("ApprovalGroupController tip:logout");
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

    saveRecord(record) {
        let idx = this.domain.approvalGroupGridData.findIndex( function(elem) {
            return (elem.approvalGroup == record.approvalGroup && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let deferred = this.$q.defer();
        let params = angular.copy(record);
        params.isCreating = this.domain.isNew;
        this.dataService.updateApprovalGroup(params).then( data => {
            $log.info("updateApprovalGroup:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                //DUPLICATE_RECORD_IN_OTHER_BU
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].APPROVAL_GROUP);
                angular.element("#warningModal").modal("show");
                deferred.reject();
            } else {
                done = data.data.success;
                if (done) {
                    if (idx < 0) {
                        let newrec = angular.copy(record);
                        this.domain.approvalGroupGridData.push(newrec);
                        this.domain.currentSelectedRecord = newrec;
                        this.domain.currentRecordIndex = this.domain.approvalGroupGridData.length - 1;
                    } else {
                        this.domain.currentSelectedRecord = this.domain.approvalGroupGridData[idx];
                        angular.copy(record, this.domain.currentSelectedRecord);
                        this.domain.currentRecordIndex = idx;
                    }
                    deferred.resolve();
                } else {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                    deferred.reject();
                }
            }
        });
        return deferred.promise;
    }

    updateRecord(record, newStatus) {
        let idx = this.domain.approvalGroupGridData.findIndex( function(elem) {
            return (elem.approvalGroup == record.approvalGroup && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let params = angular.copy(record);
        params.rstatus = newStatus;
        params.isReactivating = newStatus == "A";
        this.dataService.updateApprovalGroup(params).then( data => {
            $log.info("updateApprovalGroup:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                //DUPLICATE_RECORD_IN_OTHER_BU
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].APPROVAL_GROUP);
                angular.element("#agWarningModal").modal("show");
            } else {
                done = data.data.success;
                if (!done) {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                }
                if ( done && idx >= 0 ) {
                    this.domain.approvalGroupGridData.splice(idx, 1);
                    if (this.domain.approvalGroupGridData.length > 0) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.approvalGroupGridData[0];
                    } else {
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }
                    this.$state.go( 'app.approvalgroup.approvalgrouplist', {}, { "reload": 'app.approvalgroup.approvalgrouplist' } );
                }
            }
        });
    }

    dataModified() {
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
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
        if (this.$state.current.name != 'app.approvalgroup.approvalgroupformview') {
            this.$state.go('app.approvalgroup.approvalgroupformview', { "redirectToState": 'new' }, { "reload": 'app.approvalgroup.approvalgroupformview' });
        } else {
            this.scope.$broadcast('CREATE_RECORD');
        }
    }

    deleteRecord() {
        // this.scope.$broadcast('DELETE_RECORD');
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_GROUP);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "A");
                    this.scope.$broadcast('REACTIVATE_RECORD');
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
    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             if ( !this.domain.saveDataDisable ) {
    //                 event.preventDefault();
    //                 this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             }
    //             break;
    //     }
    //     return false;
    // }
}

export default ApprovalGroupController;
