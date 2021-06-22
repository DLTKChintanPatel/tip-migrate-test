// LINT_TAG 686C2E8E3C457CDBA2E038DADA4015506E2EBF316AE56B19711E37F4CB1EB8E5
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
                    this.domain.currentGridResults = data.data.jobCodeList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = new Date(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmJobTypeQueryController;
