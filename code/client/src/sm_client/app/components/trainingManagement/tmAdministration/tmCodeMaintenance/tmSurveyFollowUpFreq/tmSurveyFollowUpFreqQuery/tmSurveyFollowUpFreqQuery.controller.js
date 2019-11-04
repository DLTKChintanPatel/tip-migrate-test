// LINT_TAG EE3F112E8C01A8E841714242CC2B95003F07FAA674A0C0DDDCF632EDC49F098C
'use strict';
import $log from 'hlog';
import TmSurveyFollowUpFreqController from '../tmSurveyFollowUpFreq.controller';

class TmSurveyFollowUpFreqQueryController extends TmSurveyFollowUpFreqController {
    constructor(tmSurveyFollowUpFreqQueryService, dataService, $state, tmsurveyfollowupfreqdomain, $stateParams, $q, $scope, $location, $timeout, tmsurveyfollowupfreqservice) {
        super(tmSurveyFollowUpFreqQueryService, dataService, $state, tmsurveyfollowupfreqdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSurveyFollowUpFreqQueryService = tmSurveyFollowUpFreqQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSurveyFollowUpFreqService = tmsurveyfollowupfreqservice;
        this.domain = tmsurveyfollowupfreqdomain;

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
            "surveyFreq":     this.domain.queryData.surveyFreq,
            "surveyFreqDesc": this.domain.queryData.surveyFreqDesc,
            "rStatus":        this.domain.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit
        };
        this.dataService.getTmSurveyFollowUpFreqList( params )
            .then( data => {
                $log.info( 'getTmSurveyFollowUpFreqList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.surveyFollowUpList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmSurveyFollowUpFreqQueryController;
