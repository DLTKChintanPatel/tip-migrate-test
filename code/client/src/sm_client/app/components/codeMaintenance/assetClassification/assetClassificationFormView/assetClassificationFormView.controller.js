// LINT_TAG 25226B12D8C4A73165DD675979570D345250BF181B3ED4D7E9A9255CE533CF2A
'use strict';
import AssetClassificationController from '../assetClassification.controller';

class assetClassificationFormViewController extends AssetClassificationController {
    constructor(assetClassificationFormViewService, dataService, $state, assetclassificationdomain, $stateParams, $q, $scope, $location, $timeout, assetclassificationservice) {
        super(assetClassificationFormViewService, dataService, $state, assetclassificationdomain, $stateParams, $q, $scope)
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
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                toolClass: this.domain.queryData.toolClass,
                toolClassDesc: this.domain.queryData.toolClassDesc
             }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            console.log('hello');
            if(self.record.toolClass && self.record.toolClassDesc != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_CLASSIFICATION;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#toolClass').focus(); }, 500);
                }
                angular.element('#warningMessassetClassificationFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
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
        if(action) {
            action();
        }
    }
}

export default assetClassificationFormViewController;

