// LINT_TAG 33893F9B984449E7A52F1631E87B7022616C3C52598B11A0C8027643CD9A911B
'use strict';
import $log from 'hlog';
import ProductSubgroupController from '../productSubgroup.controller';

class ProductSubgroupFormViewController extends ProductSubgroupController {
    constructor(productSubgroupFormViewService, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, $location, $timeout, productsubgroupservice, messageDialogBoxService) {
        super('productSubgroupFormView', productsubgroupservice, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.productSubgroupFormViewService = productSubgroupFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.productSubgroupService = productsubgroupservice;
        this.domain = productsubgroupdomain;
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
            if (self.record.productSubgroup && self.record.productSubgroup != "") {
                self.saveData(self.record);
            } else {
                self.messageDialogBoxService.show(self.vari[0].ENTER_PRODUCT_SUBGROUP, self.enums.MESSAGE_DIALOG_BOX.OK);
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

export default ProductSubgroupFormViewController;
