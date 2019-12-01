// LINT_TAG E93AD32B05F097550CC56B3F9C321C3E7602ED995EC26384F6EB3E94A4595C13
'use strict';
import $log from 'hlog';
import DefectLocationController from '../defectLocation.controller';

class DefectLocationFormViewController extends DefectLocationController {
    constructor(defectLocationFormViewService, dataService, $state, defectlocationdomain, $stateParams, $q, $scope, $location, $timeout, defectlocationservice, messageDialogBoxService) {
        super(defectLocationFormViewService, dataService, $state, defectlocationdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.defectLocationFormViewService = defectLocationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.defectLocationService = defectlocationservice;
        this.domain = defectlocationdomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
                "appliesToCa":  "F",
                "appliesToIp":  "F",
                "appliesToNc":  "F",
                "appliesToRi":  "F",
                "appliesToSfe": "F",
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.defectLocation && self.record.defectLocation != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_DEFECT_LOCATION);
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
                "appliesToCa":  "F",
                "appliesToIp":  "F",
                "appliesToNc":  "F",
                "appliesToRi":  "F",
                "appliesToSfe": "F",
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

export default DefectLocationFormViewController;
