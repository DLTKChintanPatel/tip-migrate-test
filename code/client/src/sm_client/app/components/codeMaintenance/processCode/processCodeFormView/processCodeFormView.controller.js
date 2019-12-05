// LINT_TAG 4B7CA6ECBB758DEBDF600AC5C81B544D52EE0A150F48DEC9CB0B486BE738D3B0
'use strict';
import ProcessCodeController from '../processCode.controller';

class ProcessCodeFormViewController extends ProcessCodeController {
    constructor(processCodeFormViewService, dataService, $state, processcodedomain, $stateParams, $q, $scope, $location, $timeout, processcodeservice, messageDialogBoxService) {
        super(processCodeFormViewService, dataService, $state, processcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.processCodeFormViewService = processCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.processCodeService = processcodeservice;
        this.domain = processcodedomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":      this.userData.businessUnit,
                "appliesToAm":       "F",
                "appliesToCa":       "F",
                "appliesToIp":       "F",
                "appliesToNcCreate": "F",
                "appliesToNcIdent":  "F",
                "appliesToSr":       "F",
                "customerApproval":  "N/A",
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.processCode && self.record.processCode != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_PROCESS_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit":      self.userData.businessUnit,
                "appliesToAm":       "F",
                "appliesToCa":       "F",
                "appliesToIp":       "F",
                "appliesToNcCreate": "F",
                "appliesToNcIdent":  "F",
                "appliesToSr":       "F",
                "customerApproval":  "N/A",
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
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

export default ProcessCodeFormViewController;
