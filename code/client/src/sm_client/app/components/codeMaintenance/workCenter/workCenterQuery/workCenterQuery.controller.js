// LINT_TAG B10BCB1E9E6C7A065E5B319BE1619061B4EE32B6E3EB66CC764B76339782FB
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

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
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
            "workCenter":   this.domain.queryData.workCenter,
            "description":  this.domain.queryData.wcDesc,
            "businessUnit": this.userData.businessUnit,
            "rStatus":      this.domain.active == true ? "A" : "I",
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
