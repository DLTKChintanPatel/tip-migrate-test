// LINT_TAG E022FCA4A3341EF015D708AC8CDF76767C4AA62D8671D4DB1E8C038FD93FC775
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