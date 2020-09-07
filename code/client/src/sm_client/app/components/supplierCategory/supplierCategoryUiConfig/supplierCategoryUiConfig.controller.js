// LINT_TAG E0949BDDC107443C77ECD708B9F266026B778453AFFDDC8DE04A5C8B54FDB97E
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