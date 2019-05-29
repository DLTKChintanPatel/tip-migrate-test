// LINT_TAG E372D50C3F791ABF07471EE93E317F26F8103240459F4057AD73B3C26E9162FB
'use strict';
import $log from 'hlog';
import ProductGroupController from './productGroup.controller';

class ProductGroupStateController extends ProductGroupController {
    constructor(productgroupservice, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('productGroupState', productgroupservice, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
    }
}

export default ProductGroupStateController;
