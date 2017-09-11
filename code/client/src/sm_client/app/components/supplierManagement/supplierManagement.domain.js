'use strict';
import $log from 'hlog';


class SupplierManagementDomain {
    constructor(){

        this.supplierList = [];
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