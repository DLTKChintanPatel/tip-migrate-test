// LINT_TAG 9E03A16A9226A997F0A2CB3D97B181D5654DFC3582988B49CD1556E31DB9BCD5
'use strict';
import $log from 'hlog';
import BinLocationController from '../binLocation.controller';

class BinLocationFormViewController extends BinLocationController {
    constructor(binLocationFormViewService, dataService, $state, binlocationdomain, $stateParams, $q, $scope, $location, $timeout, binlocationservice, messageDialogBoxService) {
        super(binLocationFormViewService, dataService, $state, binlocationdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.binLocationFormViewService = binLocationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.binLocationService = binlocationservice;
        this.domain = binlocationdomain;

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
            if (self.record.binLocationCode && self.record.binLocationCode != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_BIN_LOCATION);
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

export default BinLocationFormViewController;
