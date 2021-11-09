// LINT_TAG 21F6E648C1F080265F1C9EFE64B5120AB8997635A4EBD6F781CA22C634D30136
'use strict';
import $log from 'hlog';
import SupplierCategoryController from '../supplierCategory.controller';

class SupplierCategoryUiConfigController extends SupplierCategoryController {
    constructor(dataService, supplierCategoryService, suppliercategorydomain, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, supplierCategoryService, suppliercategorydomain, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
    }
}

export default SupplierCategoryUiConfigController;