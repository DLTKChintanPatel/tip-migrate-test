// LINT_TAG F6AD5E0D98DD6F8C532DC793B68807CED56F770FBA37AF209BA10132C3C6D3C5
'use strict';
import $log from 'hlog';
import DesignAuthorityController from '../designAuthority.controller';

class DesignAuthorityFormViewController extends DesignAuthorityController {
    constructor(designAuthorityFormViewService, dataService, $state, designauthoritydomain, $stateParams, $q, $scope, $location, $timeout, designauthorityservice, messageDialogBoxService) {
        super(designAuthorityFormViewService, dataService, $state, designauthoritydomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.designAuthorityFormViewService = designAuthorityFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.designAuthorityService = designauthorityservice;
        this.domain = designauthoritydomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.designAuthority && self.record.designAuthority != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_DESIGN_AUTHORITY);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
}

export default DesignAuthorityFormViewController;
