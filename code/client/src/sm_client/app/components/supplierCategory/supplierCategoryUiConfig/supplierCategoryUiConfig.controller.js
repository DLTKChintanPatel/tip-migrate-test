// LINT_TAG 4B06C13D90FE1B4171D8A35EC1F9BDEB779CB42050C522081D17AA2FBB26E4B6
'use strict';
import $log from 'hlog';
import SupplierCategoryController from '../supplierCategory.controller';

class SupplierCategoryUiConfigController extends SupplierCategoryController {
    constructor(dataService, supplierCategoryService, suppliercategorydomain, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, supplierCategoryService, suppliercategorydomain, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.domain = suppliercategorydomain;
        this.userData = this.dataService.getUser().getUserData();
        if (this.domain.srCategorySpecificData && this.domain.srCategorySpecificData.supplierCategory
            && this.domain.srCategorySpecificData.supplierCategory.businessUnit != this.userData.businessUnit) {
            this.domain.isSrSetupReadOnly = true;
        }
    }
}

export default SupplierCategoryUiConfigController;