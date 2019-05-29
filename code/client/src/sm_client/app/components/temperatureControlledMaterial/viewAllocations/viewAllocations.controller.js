// LINT_TAG CC533E57CCA77539D71CE464A3EE6EBAD19BD069ED9E888DAFA07F054CEF12FB
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';

class ViewAllocationsController extends ComponentController {
    constructor ( name, dataService, viewAllocationsDomain, viewAllocationsService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = viewAllocationsDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.viewAllocationsService = viewAllocationsService;
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("ViewAllocationsController tip:logout");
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

    prevRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.viewAllocationsListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.viewAllocationsListGridData.length - 1;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.viewAllocationsListGridData && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.viewAllocationsListGridData && this.domain.currentRecordIndex < ( this.domain.viewAllocationsListGridData.length - 1 ) ) ? true : false;
    }

    getPwAdmin(e) {
        const self = this;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'TCM'
        };

        this.dataService.getModuleSetupData(params)
            .then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.pwAdmin = data.data.tcmPwadmin;
                    self.timeout(() => {
                        e.component.option({
                            "disabled": !self.domain.pwAdmin.conditionalFormattingAllowance
                        });
                    }, 0);
                }
            });
    }
}

export default ViewAllocationsController;
