
import $log from 'hlog';

const SC = new WeakMap();

class SupplierCategoryDomain{
    constructor() {
        SC.set(this, {});
        this.srCategorySpecificData = null;
    }

    dumpToLog() {
        $log.info('supplierCategoryDomain', SC.get(this));
    }

    static factory () {
        return new SupplierCategoryDomain();
    }
}

export default SupplierCategoryDomain
