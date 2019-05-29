// LINT_TAG 748A9FCA6C04D2C881C63AEF6C6987D98B22ED5E471A00C10A5600229237E1DF
'use strict';
import AssetClassificationController from '../assetClassification.controller';

class assetClassificationFormViewController extends AssetClassificationController {
    constructor(assetClassificationFormViewService, dataService, $state, assetclassificationdomain, $stateParams, $q, $scope, $location, $timeout, assetclassificationservice) {
        super(assetClassificationFormViewService, dataService, $state, assetclassificationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetClassificationFormViewService = assetClassificationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetClassificationService = assetclassificationservice;
        this.domain = assetclassificationdomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.toolClass && self.record.toolClass != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_CLASSIFICATION;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#toolClass').focus();
                    }, 500);
                };
                angular.element('#warningMessassetClassificationFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessassetClassificationFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }
}

export default assetClassificationFormViewController;

