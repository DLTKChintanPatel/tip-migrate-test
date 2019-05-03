// LINT_TAG A95B285B6BC4424DE3D6EF28DCC82EEF3546DF483F7748602665CE3C747B766E
'use strict';
import $log from 'hlog';
import ProductSubgroupController from './productSubgroup.controller';

class ProductSubgroupStateController extends ProductSubgroupController {
    constructor(productsubgroupservice, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('productSubgroupState', productsubgroupservice, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
    }
}

export default ProductSubgroupStateController;
