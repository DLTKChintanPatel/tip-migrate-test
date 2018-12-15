// LINT_TAG 2BAE7A984B57E1D95CB393E43F7DFADF6B04FB4FD1864FB44F21A1511DA6B53A
'use strict';
import ProcedureCodeController from '../procedureCode.controller'

class ProcedureCodeFormViewController extends ProcedureCodeController {
    constructor(procedureCodeFormViewService, dataService, $state, procedurecodedomain, $stateParams, $q, $scope, $location, $timeout, procedurecodeservice) {
        super(procedureCodeFormViewService, dataService, $state, procedurecodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.procedureCodeFormViewService = procedureCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.procedureCodeService = procedurecodeservice;
        this.domain = procedurecodedomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
            if(this.domain.currentSelectedRecord.appliesToCalibration==true && this.domain.currentSelectedRecord.appliesToPm==true)
            {
                this.record.appliesToCalibration=this.domain.currentSelectedRecord.appliesToCalibration;    
                this.record.appliesToPm=this.domain.currentSelectedRecord.appliesToPm;    
            }
            else if(this.domain.currentSelectedRecord.appliesToCalibration==true && this.domain.currentSelectedRecord.appliesToPm==false)
            {
                this.record.appliesToCalibration=this.domain.currentSelectedRecord.appliesToCalibration;    
                this.record.appliesToPm=this.domain.currentSelectedRecord.appliesToPm;    
            }
            else if(this.domain.currentSelectedRecord.appliesToCalibration==false && this.domain.currentSelectedRecord.appliesToPm==true)
            {
                this.record.appliesToCalibration=this.domain.currentSelectedRecord.appliesToCalibration;    
                this.record.appliesToPm=this.domain.currentSelectedRecord.appliesToPm;    
            }
            else
            {
                this.record.appliesToCalibration=this.domain.currentSelectedRecord.appliesToCalibration=== "T" ? true : false;
                this.record.appliesToPm=this.domain.currentSelectedRecord.appliesToPm== "T" ? true : false;
            }
            
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                appliesToCalibration: this.domain.queryData.appliesToCalibration,
                appliesToPm: this.domain.queryData.appliesToPm               
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.commRefNum && self.record.commRefNum != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].PROCEDURE_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#commRefNum').focus(); }, 500);
                }
                angular.element('#warningMessProcedureCodeFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                appliesToCalibration: 'F',
                appliesToPm: 'F'
                
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessprocedureCodeFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }
}

export default ProcedureCodeFormViewController;
