// LINT_TAG 96189D04B99F4A3E4CBA041E23CFAEA75DD53C23E678DD23D7376726EF658B35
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
