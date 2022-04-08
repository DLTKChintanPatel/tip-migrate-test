// LINT_TAG 2B63D740BE48216E22D17E92A638B70D172456DA0592CB5567E3E3EB16C6BA10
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