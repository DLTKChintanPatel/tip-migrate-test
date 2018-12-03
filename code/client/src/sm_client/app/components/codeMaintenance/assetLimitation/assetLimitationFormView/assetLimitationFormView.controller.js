// LINT_TAG CCE9CEB808864C3FAC522AED0DC09531674A5A05D0596B1D792A5F592C454E6E
'use strict';
import AssetLimitationController from '../assetLimitation.controller'

class AssetLimitationFormViewController extends AssetLimitationController {
    constructor(assetLimitationFormViewService, dataService, $state, assetlimitationdomain, $stateParams, $q, $scope, $location, $timeout, assetlimitationservice) {
        super(assetLimitationFormViewService, dataService, $state, assetlimitationdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetLimitationFormViewService = assetLimitationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetLimitationService = assetlimitationservice;
        this.domain = assetlimitationdomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.toolLimitationCode && self.record.toolLimitationCode != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_LIMITATION_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#toolLimitationCode').focus(); }, 500);
                }
                angular.element('#warningMessAssetLimitationFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessAssetLimitationFormView').modal('show');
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

export default AssetLimitationFormViewController;
