// LINT_TAG E7D82099ED5FA863F1FF3C173599FB525989ECECE0DF06237C4EA4050C0DE6DD

import $log from 'hlog';

const SC = new WeakMap();

class SupplierCategoryDomain {
    constructor() {
        SC.set(this, {});
        this.srCategorySpecificData = null;
        this.isSrSetupReadOnly = false;
        this.resetDataModifiedFlages();
        this.categoryListGridData = [];
        this.currentSelectedCategoryRecord = null;
    }

    resetDataModifiedFlages() {
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.dataEdited = false;
    }

    dumpToLog() {
        $log.info('supplierCategoryDomain', SC.get(this));
    }

    static factory () {
        return new SupplierCategoryDomain();
    }
}

export default SupplierCategoryDomain;
