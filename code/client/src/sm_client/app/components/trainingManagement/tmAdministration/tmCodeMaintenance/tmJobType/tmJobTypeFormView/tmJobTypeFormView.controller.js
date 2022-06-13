// LINT_TAG A227E7ADF0E522196B5343445D8FA7CF42F4F1248B827E498189C595C6F475C0
'use strict';
import $log from 'hlog';
import MDCategoryController from '../mdCategory.controller';

class MDCategoryFormViewController extends MDCategoryController {
    constructor(mdCategoryFormViewService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, $location, $timeout, tmjobtypeservice, messageDialogBoxService) {
        super(mdCategoryFormViewService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.mdCategoryFormViewService = mdCategoryFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.mdCategoryService = tmjobtypeservice;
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

export default MDCategoryFormViewController;
