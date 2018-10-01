// LINT_TAG 4C0C7FBA1C76108ED7F962649FCDE78424899723D024FFACD5A1EC6AC2F564CE
'use strict';
import $log from 'hlog';
import WorkOrderTypeController from '../workOrderType.controller'

class WorkOrderTypeFormViewController extends WorkOrderTypeController {
    constructor(workOrderTypeFormViewService, dataService, $state, workordertypedomain, $stateParams, $q, $scope, $location, $timeout, workordertypeservice) {
        super(workOrderTypeFormViewService, dataService, $state, workordertypedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.workOrderTypeFormViewService = workOrderTypeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workOrderTypeService = workordertypeservice;
        this.domain = workordertypedomain;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                autoAssignSerialNumbers: "F",
                suppressAutoCreateTc: "F",
                updateUidOnReassign: "F",
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.workOrderType && self.record.workOrderType != ""){
                self.saveData(self.record);
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_WORK_ORDER_TYPE);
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
                autoAssignSerialNumbers: "F",
                suppressAutoCreateTc: "F",
                updateUidOnReassign: "F",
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

export default WorkOrderTypeFormViewController;
