// LINT_TAG 6C1C8C25D54D0118574C2DF1CF0ADE8597FF4323E64598396A1D61A5F9DE5F9F
'use strict';
import $log from 'hlog';
import ProductSubgroupController from './productSubgroup.controller';

class ProductSubgroupStateController extends ProductSubgroupController {
    constructor(productsubgroupservice, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('productSubgroupState', productsubgroupservice, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
    }
}

export default ProductSubgroupStateController;
