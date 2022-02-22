// LINT_TAG 10BDE37C9C2C07A864857ADDFFC57AEC5AAF29F8706F70216809A297E4BD424C
'use strict';
import $log from 'hlog';
import SurveyApprovalController from '../surveyApproval.controller';

class SurveyApprovalQueryController extends SurveyApprovalController {
    constructor(surveyApprovalQueryService, dataService, $state, surveyApprovaldomain, $stateParams, $q, $scope, $location, $timeout, surveyApprovalservice) {
        super(surveyApprovalQueryService, dataService, $state, surveyApprovaldomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.surveyApprovalQueryService = surveyApprovalQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.surveyApprovalService = surveyApprovalservice;
        this.domain = surveyApprovaldomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "code":         this.domain.queryData.appClass,
            "codeDesc":     this.domain.queryData.appDescription,
            "RStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getSurveyApprovalClass( params )
            .then( data => {
                $log.info( 'getSurveyApprovalClass: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.gAppClass;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default SurveyApprovalQueryController;
