// LINT_TAG F1A762B5A9A68846FF6C97D66DD5D369BF902136A2BAAA009AC57BB47C7064B8
'use strict';
import $log from 'hlog';
import CorrectiveActionCodeController from '../correctiveActionCode.controller';

class CorrectiveActionCodeFormViewController extends CorrectiveActionCodeController {
    constructor(correctiveActionCodeFormViewService, dataService, $state, correctiveactioncodedomain, $stateParams, $q, $scope, $location, $timeout, correctiveactioncodeservice, messageDialogBoxService) {
        super(correctiveActionCodeFormViewService, dataService, $state, correctiveactioncodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.correctiveActionCodeFormViewService = correctiveActionCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.correctiveActionCodeService = correctiveactioncodeservice;
        this.domain = correctiveactioncodedomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":    this.userData.businessUnit,
                "ncTrace":         "F",
                "caTrace":         "F",
                "chTrace":         "F",
                "appliesToFracas": "F",
                "appliesToSpr":    "F",
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.correctCode && self.record.correctCode != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_CORRECTIVE_CATION_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                "businessUnit":    self.userData.businessUnit,
                "ncTrace":         "F",
                "caTrace":         "F",
                "chTrace":         "F",
                "appliesToFracas": "F",
                "appliesToSpr":    "F",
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

export default CorrectiveActionCodeFormViewController;
