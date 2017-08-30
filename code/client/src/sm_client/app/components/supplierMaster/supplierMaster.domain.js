'use strict';
import $log from 'hlog';


class SupplierMasterDomain {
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
        return new SupplierMasterDomain();
    }
}

export default SupplierMasterDomain;