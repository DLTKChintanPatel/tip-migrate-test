// LINT_TAG 85BD0211EDEA2F4C9DB372FBC2F06E38EF73750E6B1E5B65C61BA4BA38CDA722
'use strict';
import $log from 'hlog';
import FailureModeController from '../failureMode.controller';

class FailureModeQueryController extends FailureModeController {
    constructor(failureModeQueryService, dataService, $state, failuremodedomain, $stateParams, $q, $scope, $location, $timeout, failuremodeservice, messageDialogBoxService) {
        super(failureModeQueryService, dataService, $state, failuremodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.failureModeQueryService = failureModeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.failureModeService = failuremodeservice;
        this.domain = failuremodedomain;

        let self = this;

        //        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
        //        } );
    }

    clearQuery() {
        this.domain.queryData = [];
    }

    queryData() {
        let params = {
            "failureMode":  this.domain.queryData.failureMode,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getFailureModeList( params )
            .then( data => {
                $log.info( 'failureModeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.binRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default FailureModeQueryController;
