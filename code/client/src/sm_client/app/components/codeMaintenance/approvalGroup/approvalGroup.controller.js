// LINT_TAG 9E31F1B642CF803950C8C816C7869B054A27160823F03AB8B3C022C0E5D0EFAE
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../grid/grid.controller';

class ApprovalGroupController extends ComponentController {
    constructor ( name, dataService, approvalgroupdomain, approvalgroupservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = approvalgroupdomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.$state = $state;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.approvalGroupService = approvalgroupservice;
        this.vari = this.dataService.returnLanguage();

        this.domain.viewOnly = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.screenIsViewOnly = true;
        // this.domain.saveDataDisable = true;
        if (this.userData.menuAccessMap.ACfrmGApprGroups330) {
            if (this.userData.menuAccessMap.ACfrmGApprGroups330.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.screenIsViewOnly = false;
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
        })
        return relationForModule;
    }

    saveRecord(record) {
        let idx = this.domain.approvalGroupGridData.findIndex( function(elem) {
            return (elem.approvalGroup == record.approvalGroup && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let params = angular.copy(record);
        return this.dataService.updateApprovalGroup(params).then( data => {
            $log.info("updateApprovalGroup:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#agWarningModal").modal("show");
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
                } else {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                }
            }
        });
    }

    updateRecord(record, newStatus) {
        let idx = this.domain.approvalGroupGridData.findIndex( function(elem) {
            return (elem.approvalGroup == record.approvalGroup && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let params = angular.copy(record);
        params.rstatus = newStatus;
        this.dataService.updateApprovalGroup(params).then( data => {
            $log.info("updateApprovalGroup:", data);
            if (data.data.message) {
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

    // save data
    saveData(){
        this.scope.$broadcast('SAVE_DATA');
    }

    cancelData(){
        this.scope.$broadcast('CANCEL_DATA');
    }

    createRecord(){
        $log.info("createRecord");
        if (this.$state.current.name != 'app.approvalgroup.approvalgroupformview') {
            this.$state.go('app.approvalgroup.approvalgroupformview', {redirectToState: 'new'});
        } else {
            this.scope.$broadcast('CREATE_RECORD');
        }
    }

    deleteRecord(){
        this.updateRecord(this.domain.currentSelectedRecord, "I");
        // this.scope.$broadcast('DELETE_RECORD');
    }

    reactivate(){
        this.updateRecord(this.domain.currentSelectedRecord, "A");
        this.scope.$broadcast('REACTIVATE_RECORD');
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

export default ApprovalGroupController;
