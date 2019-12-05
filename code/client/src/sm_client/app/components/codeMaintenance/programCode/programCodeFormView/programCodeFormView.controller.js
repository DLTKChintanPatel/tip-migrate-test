// LINT_TAG E6D2B1CAF721EC93027B9EC2988F2EAE4E19EFEC032A9E44B7739254F1E04EBF
'use strict';
import ProgramCodeController from '../programCode.controller';

class ProgramCodeFormViewController extends ProgramCodeController {
    constructor(programCodeFormViewService, dataService, $state, programcodedomain, $stateParams, $q, $scope, $location, $timeout, programcodeservice, messageDialogBoxService) {
        super(programCodeFormViewService, dataService, $state, programcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.programCodeFormViewService = programCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.programCodeService = programcodeservice;
        this.domain = programcodedomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":        this.userData.businessUnit,
                "appliesToFracas":     "F",
                "useAutogenTraceInRi": "F",
                "useProgramMrbAppr":   "F",
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.programCode && self.record.programCode != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_PROGRAM_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit":        self.userData.businessUnit,
                "appliesToFracas":     "F",
                "useAutogenTraceInRi": "F",
                "useProgramMrbAppr":   "F",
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

export default ProgramCodeFormViewController;
