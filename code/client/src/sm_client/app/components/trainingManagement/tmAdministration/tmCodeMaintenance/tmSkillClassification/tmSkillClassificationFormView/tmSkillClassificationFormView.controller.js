// LINT_TAG 8462B91958134131178039A6E7452A1B282D175226A629ED99F00215A7FAAF9A
'use strict';
import $log from 'hlog';
import TmSkillClassificationController from '../tmSkillClassification.controller';

class TmSkillClassificationFormViewController extends TmSkillClassificationController {
    constructor(tmSkillClassificationFormViewService, dataService, $state, tmskillclassificationdomain, $stateParams, $q, $scope, $location, $timeout, tmskillclassificationservice, messageDialogBoxService) {
        super(tmSkillClassificationFormViewService, dataService, $state, tmskillclassificationdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSkillClassificationFormViewService = tmSkillClassificationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSkillClassificationService = tmskillclassificationservice;
        this.domain = tmskillclassificationdomain;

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
            if (self.record.skillClass && self.record.skillClass != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_VALID_SKILL_CLASSIFICATION);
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

export default TmSkillClassificationFormViewController;
