// LINT_TAG ACCEA4B3CB4532C50FFADC88214F99BBE01179D04FF356645BA591CA17139CE4
'use strict';
import AssetStatusController from '../assetStatus.controller';

class AssetStatusFormViewController extends AssetStatusController {
    constructor(assetStatusFormViewService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, $location, $timeout, assetstatusservice, messageDialogBoxService) {
        super(assetStatusFormViewService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, messageDialogBoxService);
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
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            // this.record.preventModUsage = this.record.preventModUsage,
            // this.record.preventTransChkOut = this.record.preventTransChkOut,
            // this.record.recalcCalDueChkOutEmp = this.record.recalcCalDueChkOutEmp,
            // this.record.recalcCalDueChkOutSup = this.record.recalcCalDueChkOutSup,
            // this.record.recalcCalDueTransOut = this.record.recalcCalDueTransOut,
            // this.record.preventToolsFromReport = this.record.preventToolsFromReport
        } else {
            this.record = {
                "businessUnit":           this.userData.businessUnit,
                "preventModUsage":        "F",
                "preventTransChkOut":     "F",
                "recalcCalDueChkOutEmp":  "F",
                "recalcCalDueChkOutSup":  "F",
                "recalcCalDueTransOut":   "F",
                "preventToolsFromReport": "F"
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.gtStatusCode && self.record.gtStatusCode != "") {
                self.saveData(self.record);
            } else {
                // let warningMessage = self.vari[0].ASSET_STATUS;
                // self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                //     $('#gtStatusCode').focus();
                // });
                self.warningMessage = self.vari[0].ASSET_STATUS;
                angular.element('#warningMesslistAssetStatusForm').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit":           self.userData.businessUnit,
                "preventModUsage":        "F",
                "preventTransChkOut":     "F",
                "recalcCalDueChkOutEmp":  "F",
                "recalcCalDueChkOutSup":  "F",
                "recalcCalDueTransOut":   "F",
                "preventToolsFromReport": "F"
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                // let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                // self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMesslistAssetStatusForm').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
}

export default AssetStatusFormViewController;
