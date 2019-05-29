// LINT_TAG 75E0411C8A088AEF0EC8D8292CB7B292C3F6B3400A3DB88114CE30D60510147B
'use strict';
import $log from 'hlog';
import ProductGroupController from '../productGroup.controller';

class ProductGroupFormViewController extends ProductGroupController {
    constructor(productGroupFormViewService, dataService, $state, productgroupdomain, $stateParams, $q, $scope, $location, $timeout, productgroupservice, messageDialogBoxService) {
        super('productGroupFormView', productgroupservice, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.productGroupFormViewService = productGroupFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.productGroupService = productgroupservice;
        this.domain = productgroupdomain;
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        } else if (this.domain.newRecord && !this.record) {
            this.initRecord();
        } else if (!this.record) {
            this.record = {};
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.productGroup && self.record.productGroup != "") {
                self.saveData(self.record);
            } else {
                self.messageDialogBoxService.show(self.vari[0].ENTER_PRODUCT_GROUP, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.initRecord();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.messageDialogBoxService.show(self.vari[0].SAVE_DATA_WARNING, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    initRecord () {
        this.record = {
            "businessUnit": this.userData.businessUnit,
            "rstatus":      'A'
        };
    }
}

export default ProductGroupFormViewController;
