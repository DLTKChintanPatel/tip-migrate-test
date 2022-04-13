// LINT_TAG 4A60DFDCF67B41422560F5F703AB08A8BAE64436236FBA1BBEFEDC867CC02F0B
'use strict';
import $log from 'hlog';

class SupplierManagementDomain {
    constructor() {
        this.supplierList = [];
        this.businessUnitToMenuItemAcessMap = {};
    }

    setSupplierList(supplierList) {
        this.supplierList = supplierList;
    }

    getSupplierList() {
        return this.supplierList;
    }

    static factory () {
        return new SupplierManagementDomain();
    }
}

export default SupplierManagementDomain;