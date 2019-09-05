// LINT_TAG 698A68302E76A9865CD6A37655830A578A4FC4441F28C844A6EB864C6D81361E
'use strict';
import $log from 'hlog';
import SurveyApprovalController from '../surveyApproval.controller';

class SurveyApprovalFormViewController extends SurveyApprovalController {
    constructor(surveyApprovalFormViewService, dataService, $state, surveyapprovaldomain, $stateParams, $q, $scope, $location, $timeout, surveyapprovalservice) {
        super(surveyApprovalFormViewService, dataService, $state, surveyapprovaldomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.surveyApprovalFormViewService = surveyApprovalFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.surveyApprovalService = surveyapprovalservice;
        this.domain = surveyapprovaldomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.appClass && self.record.appClass != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_SURVEY_APPROVAL);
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

export default SurveyApprovalFormViewController;
