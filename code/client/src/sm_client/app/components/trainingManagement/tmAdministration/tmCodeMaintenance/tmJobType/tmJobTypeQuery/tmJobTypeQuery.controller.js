// LINT_TAG 6044588F73C2D3CBF5156DBEDD98951FB137E8DEDF86AD7808578F4F89462D21
'use strict';
import $log from 'hlog';
import TmJobTypeController from '../tmJobType.controller';

class TmJobTypeQueryController extends TmJobTypeController {
    constructor(tmJobTypeQueryService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, $location, $timeout, tmjobtypeservice) {
        super(tmJobTypeQueryService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmJobTypeQueryService = tmJobTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmJobTypeService = tmjobtypeservice;
        this.domain = tmjobtypedomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "jobCode":      this.domain.queryData.jobCode,
            "jobCodeDesc":  this.domain.queryData.jobCodeDesc,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getTmJobTypeList( params )
            .then( data => {
                $log.info( 'getTmJobTypeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.jobCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmJobTypeQueryController;
