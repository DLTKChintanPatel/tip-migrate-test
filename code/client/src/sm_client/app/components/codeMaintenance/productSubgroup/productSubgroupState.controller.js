// LINT_TAG C416B59C7617E479CE9C24EB422F9C25AC036625C93861A99AC48F57E8543036
'use strict';
import $log from 'hlog';
import ProductSubgroupController from './productSubgroup.controller';

class ProductSubgroupStateController extends ProductSubgroupController {
    constructor(productsubgroupservice, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('productSubgroupState', productsubgroupservice, dataService, $state, productsubgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
    }
}

export default ProductSubgroupStateController;
