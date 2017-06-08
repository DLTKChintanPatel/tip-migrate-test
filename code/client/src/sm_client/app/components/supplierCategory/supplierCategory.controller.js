'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SupplierCategoryController extends ComponentController {
    constructor(dataService, supplierCategoryService, suppliercategorydomain, $state, $stateParams, $q, $scope) {
        super("supplierCategory", dataService, $state, $q, $scope);

        $log.info('Suppier category Constructor for[', name, ']');

	}

   
}

export default SupplierCategoryController;