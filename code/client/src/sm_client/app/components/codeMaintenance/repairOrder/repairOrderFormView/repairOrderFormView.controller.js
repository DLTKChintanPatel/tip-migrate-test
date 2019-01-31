// LINT_TAG 28D300EAF45DA07F2D9255054B0109A5974E6A9B7B80DCEA1C492E8648C6366E
'use strict';
import RepairOrderController from '../repairOrder.controller'

class RepairOrderFormViewController extends RepairOrderController {
    constructor(repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice) {
        super(repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairOrderFormViewService = repairOrderFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairOrderService = repairorderservice;
        this.domain = repairorderdomain;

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

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.repairNumber && self.record.repairNumber != ""){
                self.saveData(self.record);
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_PROGRAM_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                appliesToFracas: "F",
                useAutogenTraceInRi: "F",
                useProgramMrbAppr: "F",
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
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

export default RepairOrderFormViewController;
