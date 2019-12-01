// LINT_TAG 2B2C7590B2059877152C0E20526BA3DFDC50F5EBFAE4F11E82D55F69CB407E73
'use strict';
import $log from 'hlog';
import ComplaintCodeController from '../complaintCode.controller';

class ComplaintCodeFormViewController extends ComplaintCodeController {
    constructor(complaintCodeFormViewService, dataService, $state, complaintcodedomain, $stateParams, $q, $scope, $location, $timeout, complaintcodeservice, messageDialogBoxService) {
        super(complaintCodeFormViewService, dataService, $state, complaintcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.complaintCodeFormViewService = complaintCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.complaintCodeService = complaintcodeservice;
        this.domain = complaintcodedomain;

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
            if (self.record.complaintCode && self.record.complaintCode != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_COMPLAINT_CODE);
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

export default ComplaintCodeFormViewController;
