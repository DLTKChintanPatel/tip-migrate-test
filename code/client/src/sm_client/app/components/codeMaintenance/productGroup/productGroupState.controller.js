// LINT_TAG 140D84381A5B6647411BB799F5AD9310F70CEECB706E1281522A82613369D95A
'use strict';
import $log from 'hlog';
import ProductGroupController from './productGroup.controller';

class ProductGroupStateController extends ProductGroupController {
    constructor(productgroupservice, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('productGroupState', productgroupservice, dataService, $state, productgroupdomain, $stateParams, $q, $scope, messageDialogBoxService);
    }
}

export default ProductGroupStateController;
