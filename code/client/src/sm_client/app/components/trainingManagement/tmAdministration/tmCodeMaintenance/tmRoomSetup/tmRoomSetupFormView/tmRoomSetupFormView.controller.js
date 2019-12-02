// LINT_TAG DE046BCDF67E68767891DC4547BA186DEB1DCA76CBA1DA5060C8D287B3634FE0
'use strict';
import $log from 'hlog';
import TmRoomSetupController from '../tmRoomSetup.controller';

class TmRoomSetupFormViewController extends TmRoomSetupController {
    constructor(tmRoomSetupFormViewService, dataService, $state, tmroomsetupdomain, $stateParams, $q, $scope, $location, $timeout, tmroomsetupservice, messageDialogBoxService) {
        super(tmRoomSetupFormViewService, dataService, $state, tmroomsetupdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmRoomSetupFormViewService = tmRoomSetupFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmRoomSetupService = tmroomsetupservice;
        this.domain = tmroomsetupdomain;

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
            if (self.record.roomSetup && self.record.roomSetup != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_VALID_TRAINING_ROOM_SETUP);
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

export default TmRoomSetupFormViewController;
