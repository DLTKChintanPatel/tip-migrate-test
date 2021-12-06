// LINT_TAG 100F34AC0E9C81CFD00B485A1F4F06709A415441B8F6582F7002C8992C2FD713
'use strict';
import $log from 'hlog';
import WorkCenterController from '../workCenter.controller';

class WorkCenterQueryController extends WorkCenterController {
    constructor(workCenterQueryService, dataService, $state, workcenterdomain, $stateParams, $q, $scope, $location, $timeout, workcenterservice) {
        super(workCenterQueryService, dataService, $state, workcenterdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.workCenterQueryService = workCenterQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workCenterService = workcenterservice;
        this.domain = workcenterdomain;
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        if (this.domain.queryData.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        let params = {
            "workCenter":   this.domain.queryData.workCenter,
            "description":  this.domain.queryData.wcDesc,
            "businessUnit": this.userData.businessUnit,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.dataService.findWorkCenterList( params )
            .then( data => {
                $log.info( 'getWorkCenterList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.workCenterList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default WorkCenterQueryController;
