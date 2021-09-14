// LINT_TAG E1F051AB6A63756B85329B346DDD881362690210E8E0D9F6B4941D24199990EE
'use strict';
import $log from 'hlog';
import DefectCodeController from '../defectCode.controller';

class DefectCodeFormViewController extends DefectCodeController {
    constructor(defectCodeFormViewService, dataService, $state, defectcodedomain, $stateParams, $q, $scope, $location, $timeout, defectcodeservice, messageDialogBoxService) {
        super(defectCodeFormViewService, dataService, $state, defectcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.defectCodeFormViewService = defectCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.defectCodeService = defectcodeservice;
        this.domain = defectcodedomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":             this.userData.businessUnit,
                "appliesToSpr":             "F",
                "appliesToIp":              "F",
                "appliesToCh":              "F",
                "appliesToNc":              "F",
                "appliesToFracas":          "F",
                "excludeFromDpm":           "F",
                "appliesToSn":              "F",
                "forceFailChain":           "F",
                "forceNcCreation":          "F",
                "useForExcessiveRework":    "F",
                "useForExcessiveDelidding": "F",
                "forceCompDetails":         "F",
                "componentDefect":          "F",
                "assembly":                 "F",
                "operErrorDefect":          "F",
                "appliesToMtbfReporting":   "F"
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.defectCode && self.record.defectCode != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_DEFECT_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                "businessUnit":             self.userData.businessUnit,
                "appliesToSpr":             "F",
                "appliesToIp":              "F",
                "appliesToCh":              "F",
                "appliesToNc":              "F",
                "appliesToFracas":          "F",
                "excludeFromDpm":           "F",
                "appliesToSn":              "F",
                "forceFailChain":           "F",
                "forceNcCreation":          "F",
                "useForExcessiveRework":    "F",
                "useForExcessiveDelidding": "F",
                "forceCompDetails":         "F",
                "componentDefect":          "F",
                "assembly":                 "F",
                "operErrorDefect":          "F",
                "appliesToMtbfReporting":   "F"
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

export default DefectCodeFormViewController;
