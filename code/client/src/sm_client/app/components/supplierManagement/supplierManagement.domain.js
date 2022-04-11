// LINT_TAG 3C77841F29BDB2EB2516B3351D27964A784595F21183CA92822D748B37D34914
'use strict';
import $log from 'hlog';

class SupplierManagementDomain {
    constructor() {
        this.supplierList = [];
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
