// LINT_TAG 305119556BDA93A7A6437A5F5A0402434E5A38BC65A615548FC1483075D4017C
'use strict';
import AssetCategoryController from '../assetCategory.controller';

class AssetCategoryFormViewController extends AssetCategoryController {
    constructor(assetCategoryFormViewService, dataService, $state, assetcategorydomain, $stateParams, $q, $scope, $location, $timeout, assetcategoryservice) {
        super(assetCategoryFormViewService, dataService, $state, assetcategorydomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetCategoryFormViewService = assetCategoryFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetCategoryService = assetcategoryservice;
        this.domain = assetcategorydomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.category && self.record.category != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_CATEGORY_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#category').focus();
                    }, 500);
                };
                angular.element('#warningMessAssetCategoryFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessAssetCategoryFormView').modal('show');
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

export default AssetCategoryFormViewController;
