// LINT_TAG CFECFDDD53DC4756527282335B7B7F19B1AD9016B253AEBED297CDC16C2E0353
'use strict';
import $log from 'hlog';
import TmJobTypeController from '../tmJobType.controller';

class TmJobTypeQueryController extends TmJobTypeController {
    constructor(tmJobTypeQueryService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, $location, $timeout, tmjobtypeservice, messageDialogBoxService) {
        super(tmJobTypeQueryService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, messageDialogBoxService);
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
