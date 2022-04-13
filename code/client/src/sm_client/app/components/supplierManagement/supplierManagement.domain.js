// LINT_TAG 16661BF010A83774602F02DD75B9C8626C6F43CF4D17B151536B5EDC9C4104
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