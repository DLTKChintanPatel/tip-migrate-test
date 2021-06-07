// LINT_TAG 6E0AAFA93E3AD59D3E184C37F7FFF72AB787A8051CC5ED3D5462D4FADD5DEBA5
'use strict';
import AssetCriticalitycodeController from '../assetCriticalitycode.controller';

class AssetCriticalitycodeFormViewController extends AssetCriticalitycodeController {
    constructor(assetCriticalitycodeFormViewService, dataService, $state, assetcriticalitycodedomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, assetcriticalitycodeservice) {
        super(assetCriticalitycodeFormViewService, dataService, $state, assetcriticalitycodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetCriticalitycodeFormViewService = assetCriticalitycodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetcriticalitycodeservice = assetcriticalitycodeservice;
        this.domain = assetcriticalitycodedomain;
        this.warningMessOkClickAction = null;
        this.priorityArray = [ '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10' ];

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.record.priority = (this.domain.currentSelectedRecord.priority).toString();
            this.record.isDefault = this.domain.currentSelectedRecord.isDefault;

            // if (this.domain.currentSelectedRecord.isDefault == "T")
            //     this.record.isDefault = this.domain.currentSelectedRecord.isDefault == "T" ? true : false;
            // else
            //     this.record.isDefault = this.domain.currentSelectedRecord.isDefault == true ? true : false;
        }
        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
                "priority":     "",
                "isDefault":    "F",
            };
        }
        let self = this;
        $scope.$on('RECORD_CHANGED', function () {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.record.priority = (self.domain.currentSelectedRecord.priority).toString();
        });
        $scope.$on('SAVE_DATA', function () {
            if (self.record.toolCriticalityCode && self.record.toolCriticalityCode != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_ASSET_CRITICALITY_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#assetCriticalitycode').focus();
                    }, 500);
                };
                angular.element('#warningMessAssetCriticalityFormView').modal('show');
            }
        });
        $scope.$on('CANCEL_DATA', function () {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.record.priority = (self.domain.currentSelectedRecord.priority).toString();
        });
        $scope.$on('CREATE_DATA', function () {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
                "priority":     self.record.priority,
                "isDefault":    "F",
            };
        });
        $scope.$on('DELETE_DATA', function () {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });

        $scope.$on('$stateChangeStart', function (event) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessAssetCriticalityFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        });
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }
}

export default AssetCriticalitycodeFormViewController;
