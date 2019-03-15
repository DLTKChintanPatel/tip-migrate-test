// LINT_TAG DC47990BC6064976E04F06ACE4D5652525B7B1F24543CE8049C2D7A2A1ED8635
'use strict';
import $log from 'hlog';
import TraceElementStatusController from '../traceElementStatus.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';


class TraceElementStatusFormViewController extends TraceElementStatusController {
    constructor(traceElementStatusFormViewService, dataService, $state, traceelementstatusdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('traceElementStatusFormView', dataService, traceelementstatusdomain, traceElementStatusFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = traceelementstatusdomain;
        this.traceElementStatusFormViewService = traceElementStatusFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("traceElementStatusFormView tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });


        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
            self.loadDates();
         });

         this.loadDates();

    }

    loadDates(){
        if(this.domain.selectedListRow){
            this.domain.selectedListRow.opdatetime = this.domain.selectedListRow ? this.frmtDateToDate(this.domain.selectedListRow.opdatetime) : null;
            this.domain.selectedListRow.dateModifiedString = this.domain.selectedListRow ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.dateModified) : "";
            this.domain.selectedListRow.dateUidConfirmedString = this.domain.selectedListRow ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.dateUidConfirmed) : "";
        }
    }

    openPartNumberFindFormModal(){
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows){
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.partNumber = selectedRows[0].partNumber;
            this.dataModified();
        }
    }

    openWorkOrderFindFormModal(){
        angular.element("#WorkOrderFind").modal("show")
        openWorkOrderFindForm(this, null, null);
    }

    selectWorkOrderFind(selectedListRow){
        angular.element("#WorkOrderFind").modal("hide")
        if(selectedListRow){
            this.domain.selectedListRow.workOrder = selectedListRow.workOrder;
            this.dataModified();
        }
    }

    openOperationFindFormModal(fld){
        this.fldType = fld;
        angular.element("#OperationFind").modal("show")
        let params ={
            appliesTo:[]
        }
        openOperationFindForm(this, params, false);
    }

    selectOperationFind(selectedListRows){
        if(selectedListRows && selectedListRows.length > 0 ){
            if(this.fldType == "LO"){
                this.domain.selectedListRow.lastOperation = selectedListRows[0].operationCode;
            }
            else if(this.fldType == "NO"){
                this.domain.selectedListRow.nextOperation = selectedListRows[0].operationCode;
            }
            this.dataModified();
        }
    }

    openFactoryFindFormModal(){
        openFactoryFindForm(this, "SN", false);
    }

    factoryFindFormGridClickOK(selectedRows){
        angular.element('#factoryQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.factoryCode = selectedRows[0].factoryCode;
            this.dataModified();
        }
    }

    openLocationFindFormModal(){
        angular.element("#locationQuery").modal("show");
        openLocationFindForm(this, {"moduleType" : "SN"}, false);
    }

    locationFindFormGridClickOK(selectedRows){
        angular.element('#locationQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.locateCode = selectedRows[0].locateCode;
            this.dataModified();
        }
    }

    openWorkCenterFindFormModal(){
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(selectedListRow){
        angular.element('#workCenterQuery').modal('hide');
        if(selectedListRow){
            this.domain.selectedListRow.workCenter = selectedListRow.workCenter;
            this.dataModified();
        }
    }


    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged && !super.getGoingToState().includes("traceelementstatus") ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#traceElementStatusFormViewWarningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
     }
  
}

export default TraceElementStatusFormViewController;
