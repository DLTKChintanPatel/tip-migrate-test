// LINT_TAG 9FB51E30F241F0208EFAA8A7DC137ED5E7FB91F2E214578538EA1844F1E22A71
'use strict';
import $log from 'hlog';
import TmSurveyFollowUpFreqController from '../tmSurveyFollowUpFreq.controller'

class TmSurveyFollowUpFreqFormViewController extends TmSurveyFollowUpFreqController {
    constructor(tmSurveyFollowUpFreqFormViewService, dataService, $state, tmsurveyfollowupfreqdomain, $stateParams, $q, $scope, $location, $timeout, tmsurveyfollowupfreqservice) {
        super(tmSurveyFollowUpFreqFormViewService, dataService, $state, tmsurveyfollowupfreqdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmSurveyFollowUpFreqFormViewService = tmSurveyFollowUpFreqFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSurveyFollowUpFreqService = tmsurveyfollowupfreqservice;
        this.domain = tmsurveyfollowupfreqdomain;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record.businessUnit = this.userData.businessUnit;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.surveyFreq && self.record.surveyFreq != ""){
                self.saveData(self.record);
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_VALID_SURVEY_FOLLOWUP_FREQUENCY);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }   
}

export default TmSurveyFollowUpFreqFormViewController;
