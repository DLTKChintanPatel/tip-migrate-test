// LINT_TAG DBBD84838BCD5D6DCF6443D92F1E46E846D23AEBD1592922D42B22119DE19E8E
'use strict';
import $log from 'hlog';


class SupplierManagementDomain {
    constructor(){

        this.supplierList = [];
        this.businessUnitToMenuItemAcessMap = {};
    }

    setSupplierList(supplierList) {
        this.supplierList = supplierList;
    } 

    getSupplierList(){
        return this.supplierList;
    }

    static factory () {
        return new SupplierManagementDomain();
    }
}

export default SupplierManagementDomain;