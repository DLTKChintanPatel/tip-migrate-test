// LINT_TAG CAD706CE1B95BF36D6DD37765090C80FA03E474155AEB940EDFB43595EB56DB7
'use strict';
import $log from 'hlog';
import TmSurveyFollowUpFreqController from '../tmSurveyFollowUpFreq.controller';

class TmSurveyFollowUpFreqFormViewController extends TmSurveyFollowUpFreqController {
    constructor(tmSurveyFollowUpFreqFormViewService, dataService, $state, tmsurveyfollowupfreqdomain, $stateParams, $q, $scope, $location, $timeout, tmsurveyfollowupfreqservice, messageDialogBoxService) {
        super(tmSurveyFollowUpFreqFormViewService, dataService, $state, tmsurveyfollowupfreqdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSurveyFollowUpFreqFormViewService = tmSurveyFollowUpFreqFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSurveyFollowUpFreqService = tmsurveyfollowupfreqservice;
        this.domain = tmsurveyfollowupfreqdomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
            this.record.revisedBy = this.userData.loginId;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.surveyFreq && self.record.surveyFreq != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_VALID_SURVEY_FOLLOWUP_FREQUENCY);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
                "revisedBy":    self.userData.loginId
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
}

export default TmSurveyFollowUpFreqFormViewController;
