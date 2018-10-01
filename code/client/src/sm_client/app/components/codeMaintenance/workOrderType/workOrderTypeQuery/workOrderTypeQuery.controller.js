// LINT_TAG A7636382987A22DDD6FB4B41B5ED83F8FF7A7E700CAC0783530B64890A054D60
'use strict';
import $log from 'hlog';
import WorkOrderTypeController from '../workOrderType.controller'

class WorkOrderTypeQueryController extends WorkOrderTypeController {
    constructor(workOrderTypeQueryService, dataService, $state, workordertypedomain, $stateParams, $q, $scope, $location, $timeout, workordertypeservice) {
        super(workOrderTypeQueryService, dataService, $state, workordertypedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.workOrderTypeQueryService = workOrderTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workOrderTypeService = workordertypeservice;
        this.domain = workordertypedomain;     

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );

    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            workOrderType: this.domain.queryData.workOrderType,
            workOrderTypeDesc: this.domain.queryData.workOrderTypeDesc,
            autoAssignSerialNumbers: this.domain.queryData.autoAssignSerialNumbers ? this.domain.queryData.autoAssignSerialNumbers == true ? "T" : "F" : null,
            suppressAutoCreateTc: this.domain.queryData.suppressAutoCreateTc ? this.domain.queryData.suppressAutoCreateTc == true ? "T" : "F" : null,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getWorkOrderTypeList( params )
            .then( data => {
                $log.info( 'getWorkOrderTypeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.workRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default WorkOrderTypeQueryController;
