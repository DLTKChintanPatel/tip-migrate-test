// LINT_TAG B5976ECF5641C101D8110D7B348E20ABAD6134182F726508366E06883123E771
'use strict';
import $log from 'hlog';
import TmTrainingTypeController from '../tmTrainingType.controller';

class TmTrainingTypeFormViewController extends TmTrainingTypeController {
    constructor(tmTrainingTypeFormViewService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope, $location, $timeout, tmtrainingtypeservice, messageDialogBoxService) {
        super(tmTrainingTypeFormViewService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmTrainingTypeFormViewService = tmTrainingTypeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmTrainingTypeService = tmtrainingtypeservice;
        this.domain = tmtrainingtypedomain;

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
            if (self.record.trainingType && self.record.trainingType != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_VALID_TRAINING_TYPE);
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

export default TmTrainingTypeFormViewController;
