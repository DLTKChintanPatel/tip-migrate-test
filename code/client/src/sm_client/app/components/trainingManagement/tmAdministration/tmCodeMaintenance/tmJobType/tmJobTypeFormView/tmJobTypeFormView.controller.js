// LINT_TAG 9228BBB1F949CB6A2C0043988B000FDA8B3187F956DF7135C1A67A7BBA848532
'use strict';
import $log from 'hlog';
import TmJobTypeController from '../tmJobType.controller';

class TmJobTypeFormViewController extends TmJobTypeController {
    constructor(tmJobTypeFormViewService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, $location, $timeout, tmjobtypeservice, messageDialogBoxService) {
        super(tmJobTypeFormViewService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmJobTypeFormViewService = tmJobTypeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmJobTypeService = tmjobtypeservice;
        this.domain = tmjobtypedomain;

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
            if (self.record.jobCode && self.record.jobCode != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_VALID_JOB_CODE);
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

export default TmJobTypeFormViewController;
