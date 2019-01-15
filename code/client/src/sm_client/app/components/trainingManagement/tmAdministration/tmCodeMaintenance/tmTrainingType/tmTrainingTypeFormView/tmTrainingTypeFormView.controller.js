// LINT_TAG 3836A60316B272D00D64D5205C17F3846E1EB77A6D417EB44E303C991487EBD3
'use strict';
import $log from 'hlog';
import TmTrainingTypeController from '../tmTrainingType.controller'

class TmTrainingTypeFormViewController extends TmTrainingTypeController {
    constructor(tmTrainingTypeFormViewService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope, $location, $timeout, tmtrainingtypeservice) {
        super(tmTrainingTypeFormViewService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmTrainingTypeFormViewService = tmTrainingTypeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmTrainingTypeService = tmtrainingtypeservice;
        this.domain = tmtrainingtypedomain;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record.businessUnit = this.userData.businessUnit;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.trainingType && self.record.trainingType != ""){
                self.saveData(self.record);
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_VALID_TRAINING_TYPE);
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

export default TmTrainingTypeFormViewController;
