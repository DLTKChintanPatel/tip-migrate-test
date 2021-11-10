// LINT_TAG 202500908A3F3C3E624EF20F21B3464FFCB614B12B8CBF09C94D8BD32D6E35C0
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
