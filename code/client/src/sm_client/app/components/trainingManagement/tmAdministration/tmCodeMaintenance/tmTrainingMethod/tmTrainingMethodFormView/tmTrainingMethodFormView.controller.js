// LINT_TAG 55763ADA46A2473D7D4DB61969FB0C334A62CE6A5D725E598127314FE23EC953
'use strict';
import $log from 'hlog';
import TmTrainingMethodController from '../tmTrainingMethod.controller';

class TmTrainingMethodFormViewController extends TmTrainingMethodController {
    constructor(tmTrainingMethodFormViewService, dataService, $state, tmtrainingmethoddomain, $stateParams, $q, $scope, $location, $timeout, tmtrainingmethodservice, messageDialogBoxService) {
        super(tmTrainingMethodFormViewService, dataService, $state, tmtrainingmethoddomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmTrainingMethodFormViewService = tmTrainingMethodFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmTrainingMethodService = tmtrainingmethodservice;
        this.domain = tmtrainingmethoddomain;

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
            if (self.record.trainingMethod && self.record.trainingMethod != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_VALID_TRAINING_METHOD);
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

export default TmTrainingMethodFormViewController;
