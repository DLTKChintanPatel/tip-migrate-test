// LINT_TAG EB49D71B9202E82406F1C3AC605414572D34950A732E9CDBBEA1030067DC16A2
'use strict';
import AssetStatusController from '../assetStatus.controller'

class AssetStatusFormViewController extends AssetStatusController {
    constructor(assetStatusFormViewService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, $location, $timeout, assetstatusservice) {
        super(assetStatusFormViewService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetStatusFormViewService = assetStatusFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetStatusService = assetstatusservice;
        this.domain = assetstatusdomain;
        this.warningMessOkClickAction = null;
        
        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.record.preventModUsage = this.record.preventModUsage,
            this.record.preventTransChkOut = this.record.preventTransChkOut,
            this.record.recalcCalDueChkOutEmp = this.record.recalcCalDueChkOutEmp,
            this.record.recalcCalDueChkOutSup = this.record.recalcCalDueChkOutSup,
            this.record.recalcCalDueTransOut = this.record.recalcCalDueTransOut,
            this.record.preventToolsFromReport = this.record.preventToolsFromReport
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            this.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.gtStatusCode && self.record.gtStatusCode != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ASSET_STATUS;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#gtStatusCode').focus(); }, 500);
                }
                angular.element('#warningMessassetStatusFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
            businessUnit: self.userData.businessUnit,
            preventModUsage : "F",
            preventTransChkOut : "F",
            recalcCalDueChkOutEmp : "F",
            recalcCalDueChkOutSup : "F",
            recalcCalDueTransOut : "F",
            preventToolsFromReport : "F"
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessAssetStatusFormView').modal('show');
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

export default AssetStatusFormViewController;
