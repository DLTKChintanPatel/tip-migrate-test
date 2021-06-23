// LINT_TAG 1C58566FAF4D81B6832EB0F24EFD424876FAEEE7CEDF4AF09833398138420478
'use strict';
import $log from 'hlog';
import WorkOrderTypeController from '../workOrderType.controller';

class WorkOrderTypeQueryController extends WorkOrderTypeController {
    constructor(workOrderTypeQueryService, dataService, $state, workordertypedomain, $stateParams, $q, $scope, $location, $timeout, workordertypeservice) {
        super(workOrderTypeQueryService, dataService, $state, workordertypedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.workOrderTypeQueryService = workOrderTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workOrderTypeService = workordertypeservice;
        this.domain = workordertypedomain;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "workOrderType":           this.domain.queryData.workOrderType,
            "workOrderTypeDesc":       this.domain.queryData.workOrderTypeDesc,
            "autoAssignSerialNumbers": this.domain.queryData.autoAssignSerialNumbers == true ? "T" : this.domain.queryData.autoAssignSerialNumbers == false ? "F" : null,
            "suppressAutoCreateTc":    this.domain.queryData.suppressAutoCreateTc == true ? "T" : this.domain.queryData.suppressAutoCreateTc == false ? "F" : null,
            "updateUidOnReassign":     this.domain.queryData.updateUidOnReassign == true ? "T" : this.domain.queryData.updateUidOnReassign == false ? "F" : null,
            "rStatus":                 this.domain.active == true ? "A" : "I",
            "businessUnit":            this.userData.businessUnit
        };
        this.dataService.getWorkOrderTypeList( params )
            .then( data => {
                $log.info( 'getWorkOrderTypeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.workRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default WorkOrderTypeQueryController;
