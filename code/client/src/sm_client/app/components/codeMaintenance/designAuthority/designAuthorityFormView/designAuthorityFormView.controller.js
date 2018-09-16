// LINT_TAG C5D0CAE66FE119FF96FC12578E47CD27DF04B44F852B6B9A2B4D7D1D6B6DE746
'use strict';
import $log from 'hlog';
import DesignAuthorityController from '../designAuthority.controller'

class DesignAuthorityFormViewController extends DesignAuthorityController {
    constructor(designAuthorityFormViewService, dataService, $state, designauthoritydomain, $stateParams, $q, $scope, $location, $timeout, designauthorityservice) {
        super(designAuthorityFormViewService, dataService, $state, designauthoritydomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.designAuthorityFormViewService = designAuthorityFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.designAuthorityService = designauthorityservice;
        this.domain = designauthoritydomain;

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
            if(self.record.designAuthority && self.record.designAuthority != ""){
                self.saveData(self.record);
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_DESIGN_AUTHORITY);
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

export default DesignAuthorityFormViewController;
