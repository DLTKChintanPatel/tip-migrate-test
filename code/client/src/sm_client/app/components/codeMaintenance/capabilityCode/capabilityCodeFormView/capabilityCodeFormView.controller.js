// LINT_TAG 72AE1C6F9374CC4C10A78EF304C7FAC6BE29202CB5582F844DF6B13908313553
'use strict';
import $log from 'hlog';
import CapabilityCodeController from '../capabilityCode.controller';

class CapabilityCodeFormViewController extends CapabilityCodeController {
    constructor(capabilityCodeFormViewService, dataService, $state, capabilitycodedomain, $stateParams, $q, $scope, $location, $timeout, capabilitycodeservice) {
        super(capabilityCodeFormViewService, dataService, $state, capabilitycodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.capabilityCodeFormViewService = capabilityCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.capabilityCodeService = capabilitycodeservice;
        this.domain = capabilitycodedomain;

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
            if (self.record.statusCode && self.record.statusCode != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_CAPABILITY_CODE);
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

export default CapabilityCodeFormViewController;
