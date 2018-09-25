// LINT_TAG FE06F239DFE2E9C067C9BFB953C8BB29F5678023AE8702C6A09C0F83A6CDF7CF
'use strict';
import $log from 'hlog';
import ProgramCodeController from '../programCode.controller'

class ProgramCodeFormViewController extends ProgramCodeController {
    constructor(programCodeFormViewService, dataService, $state, programcodedomain, $stateParams, $q, $scope, $location, $timeout, programcodeservice) {
        super(programCodeFormViewService, dataService, $state, programcodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.programCodeFormViewService = programCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.programCodeService = programcodeservice;
        this.domain = programcodedomain;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                appliesToFracas: "F",
                useAutogenTraceInRi: "F",
                useProgramMrbAppr: "F",
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.programCode && self.record.programCode != ""){
                self.saveData(self.record);
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_PROGRAM_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                appliesToFracas: "F",
                useAutogenTraceInRi: "F",
                useProgramMrbAppr: "F",
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }   
}

export default ProgramCodeFormViewController;
