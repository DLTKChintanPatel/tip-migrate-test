// LINT_TAG CAD76EABC5871A301F81C75B86B163B433333B4A50F88667E2FB48EBFD2206F0
'use strict';
import $log from 'hlog';
import WorkCenterController from '../workCenter.controller';

class WorkCenterFormViewController extends WorkCenterController {
    constructor(workCenterFormViewService, dataService, $state, workcenterdomain, $stateParams, $q, $scope, $location, $timeout, workcenterservice) {
        super(workCenterFormViewService, dataService, $state, workcenterdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.workCenterFormViewService = workCenterFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workCenterService = workcenterservice;
        this.domain = workcenterdomain;
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");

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
            if (self.record.workCenter && self.record.workCenter != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_WORK_CENTER);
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

export default WorkCenterFormViewController;
