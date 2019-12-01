// LINT_TAG 4F422CD883430C5DF78C1710B18C1D41D6BCA3641328DB738E22C40DB16F8C8B
'use strict';
import $log from 'hlog';
import TmPersonnelTypeController from '../tmPersonnelType.controller';

class TmPersonnelTypeFormViewController extends TmPersonnelTypeController {
    constructor(tmPersonnelTypeFormViewService, dataService, $state, tmpersonneltypedomain, $stateParams, $q, $scope, $location, $timeout, tmpersonneltypeservice, messageDialogBoxService) {
        super(tmPersonnelTypeFormViewService, dataService, $state, tmpersonneltypedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmPersonnelTypeFormViewService = tmPersonnelTypeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmPersonnelTypeService = tmpersonneltypeservice;
        this.domain = tmpersonneltypedomain;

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
            if (self.record.personnelType && self.record.personnelType != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_VALID_PERSONNEL_TYPE);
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

export default TmPersonnelTypeFormViewController;
