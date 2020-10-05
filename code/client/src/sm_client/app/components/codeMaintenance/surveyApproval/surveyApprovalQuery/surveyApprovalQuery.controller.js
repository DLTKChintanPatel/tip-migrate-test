// LINT_TAG 88B3DEF608B1BE41434DF05929DAB190F2232FC88B959DB5AF89F4ECDD275239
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
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "code":         this.domain.queryData.appClass,
            "codeDesc":     this.domain.queryData.appDescription,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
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
