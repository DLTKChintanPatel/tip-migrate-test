// LINT_TAG 4FCD4945C87DFB58070AB0392526F1B20A42404D71D92D0BE7E2BCB73A0B3351
'use strict';
import $log from 'hlog';
import CauseCodeController from '../causeCode.controller';

class CauseCodeFormViewController extends CauseCodeController {
    constructor(causeCodeFormViewService, dataService, $state, causecodedomain, $stateParams, $q, $scope, $location, $timeout, causecodeservice, messageDialogBoxService) {
        super(causeCodeFormViewService, dataService, $state, causecodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.causeCodeFormViewService = causeCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.causeCodeService = causecodeservice;
        this.domain = causecodedomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":         this.userData.businessUnit,
                "chargeV":              'F',
                "allowPortalView":      'F',
                "ncTrace":              'F',
                "ncTraceCauseScr":      'F',
                "caTrace":              'F',
                "chTrace":              'F',
                "appliesToFracas":      'F',
                "appliesToSpr":         'F',
                "resetSkipLot":         'F',
                "appliesToSampling":    'F',
                "updateSkipLotWca":     'F',
                "updateSkipLotWcl":     'F',
                "updateSkipLotCls":     'F',
                "costpointDisposition": 'C',
                "preventClosureIfUsed": 'N',
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.causeCode && self.record.causeCode != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_CAUSE_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                "businessUnit":         self.userData.businessUnit,
                "chargeV":              'F',
                "allowPortalView":      'F',
                "ncTrace":              'F',
                "ncTraceCauseScr":      'F',
                "caTrace":              'F',
                "chTrace":              'F',
                "appliesToFracas":      'F',
                "appliesToSpr":         'F',
                "resetSkipLot":         'F',
                "appliesToSampling":    'F',
                "updateSkipLotWca":     'F',
                "updateSkipLotWcl":     'F',
                "updateSkipLotCls":     'F',
                "costpointDisposition": 'C',
                "preventClosureIfUsed": 'N',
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

    skipLotEdit(box) {
        if (box == "wca") {
            this.record.updateSkipLotWca = 'T';
            this.record.updateSkipLotWcl = 'F';
            this.record.updateSkipLotCls = 'F';
        }
        if (box == "wcl") {
            this.record.updateSkipLotWca = 'F';
            this.record.updateSkipLotWcl = 'T';
            this.record.updateSkipLotCls = 'F';
        }
        if (box == "cls") {
            this.record.updateSkipLotWca = 'F';
            this.record.updateSkipLotWcl = 'F';
            this.record.updateSkipLotCls = 'T';
        }
        this.domain.recordIsEdited();
    }
}

export default CauseCodeFormViewController;
