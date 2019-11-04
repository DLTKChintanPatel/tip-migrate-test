// LINT_TAG C06EA814077A442E21D4056CA80E9537D9BD76AC9B1C5486E12041609F2450AA
'use strict';
import $log from 'hlog';
import TmPersonnelClassController from '../tmPersonnelClass.controller';

class TmPersonnelClassFormViewController extends TmPersonnelClassController {
    constructor(tmPersonnelClassFormViewService, dataService, $state, tmpersonnelclassdomain, $stateParams, $q, $scope, $location, $timeout, tmpersonnelclassservice) {
        super(tmPersonnelClassFormViewService, dataService, $state, tmpersonnelclassdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmPersonnelClassFormViewService = tmPersonnelClassFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmPersonnelClassService = tmpersonnelclassservice;
        this.domain = tmpersonnelclassdomain;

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
            if (self.record.personnelClass && self.record.personnelClass != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_VALID_PERSONNEL_CLASS);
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

export default TmPersonnelClassFormViewController;
