// LINT_TAG 2D85D706C709D740D50BFABFAE6903684FC962EE7BED9F43CA32C160242848A2
'use strict';
import $log from 'hlog';
import ProductGroupController from '../productGroup.controller';

class ProductGroupFormViewController extends ProductGroupController {
    constructor(productGroupFormViewService, dataService, $state, productgroupdomain, $stateParams, $q, $scope, $location, $timeout, productgroupservice, messageDialogBoxService) {
        super(productGroupFormViewService, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.productGroupFormViewService = productGroupFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.productGroupService = productgroupservice;
        this.domain = productgroupdomain;
        this.messageDialogBoxService = messageDialogBoxService;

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
            this.scope.$apply();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.productGroup && self.record.productGroup != "") {
                self.saveData(self.record);
            } else {
                this.messageDialogBoxService.show(self.vari[0].ENTER_PRODUCT_GROUP, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            this.scope.$apply();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            this.scope.$apply();
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
            this.scope.$apply();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            this.scope.$apply();
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                this.messageDialogBoxService.show(self.vari[0].SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
            this.scope.$apply();
        } );
    }
}

export default ProductGroupFormViewController;
