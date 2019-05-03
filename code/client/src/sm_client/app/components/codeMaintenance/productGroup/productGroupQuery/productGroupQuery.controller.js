// LINT_TAG A1203F32B29ED2A68B84A9B1286DF2A47EB75796204C6C579B0B9F1B4ADCEA87
'use strict';
import $log from 'hlog';
import ProductGroupController from '../productGroup.controller';

class ProductGroupQueryController extends ProductGroupController {
    constructor(productGroupQueryService, dataService, $state, productgroupdomain, $stateParams, $q, $scope, $location, $timeout, productgroupservice, messageDialogBoxService) {
        super('productGroupQuery', productgroupservice, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.productGroupQueryService = productGroupQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.productGroupService = productgroupservice;
        this.domain = productgroupdomain;
        this.messageDialogBoxService = messageDialogBoxService;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "productGroup":     this.domain.queryData.productGroup,
            "productGroupDesc": this.domain.queryData.productGroupDesc,
            "rstatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit
        };
        this.dataService.getProductGroupList( params )
            .then( data => {
                $log.info( 'productGroupList: ', data );
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.data.productGroupList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default ProductGroupQueryController;
