// LINT_TAG 1D0F782DD1CF56659860890667AF1C1AE4A9B44E1858EE3577A147C8C213F843
'use strict';
import $log from 'hlog';
import ProductGroupController from './productGroup.controller';

class ProductGroupStateController extends ProductGroupController {
    constructor(productgroupservice, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('productGroupState', productgroupservice, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
    }
}

export default ProductGroupStateController;
