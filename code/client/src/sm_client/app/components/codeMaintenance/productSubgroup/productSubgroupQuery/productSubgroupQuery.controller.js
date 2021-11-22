// LINT_TAG 493C4FBACACAF0E6EDADB4BE3D0BE4AEC7595E154C3BED4DD4E54EA9248B384
'use strict';
import $log from 'hlog';
import ProductSubgroupController from '../productSubgroup.controller';

class ProductSubgroupQueryController extends ProductSubgroupController {
    constructor(productSubgroupQueryService, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, $location, $timeout, productsubgroupservice, messageDialogBoxService) {
        super('productSubgroupQuery', productsubgroupservice, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.productSubgroupQueryService = productSubgroupQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.productSubgroupService = productsubgroupservice;
        this.domain = productsubgroupdomain;
        this.messageDialogBoxService = messageDialogBoxService;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "productSubgroup":     this.domain.queryData.productSubgroup,
            "productSubgroupDesc": this.domain.queryData.productSubgroupDesc,
            "rstatus":             this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.queryData.usingChildren
        };
        this.dataService.getProductSubgroupList( params )
            .then( data => {
                $log.info( 'productSubgroupList: ', data );
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.data.productSubgroupList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default ProductSubgroupQueryController;
