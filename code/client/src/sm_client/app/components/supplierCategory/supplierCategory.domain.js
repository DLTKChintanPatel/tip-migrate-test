// LINT_TAG 2F4B688D83934C3E2EC91BB2FCAF75172945B14AA429A00499B4E3BEE6D509D7

import $log from 'hlog';

const SC = new WeakMap();

class SupplierCategoryDomain {
    constructor() {
        SC.set(this, {});
        this.srCategorySpecificData = null;
        this.originalSrCategorySpecificData = {};
        this.isSrSetupReadOnly = false;
        this.resetDataModifiedFlages();
        this.categoryListGridData = [];
        this.currentSelectedCategoryRecord = null;
    }

    dataModified() {
        this.saveDataDisable = false;
        this.createNewDisable = true;
        this.deleteDisable = true;
        this.dataEdited = true;
    }

    resetDataModifiedFlages() {
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.dataEdited = false;
    }

    setOriginalSrCategorySpecificData(record) {
        this.originalSrCategorySpecificData = angular.copy(record);
    }

    clearOriginalSrCategorySpecificData() {
        this.originalSrCategorySpecificData = {};
    }

    dumpToLog() {
        $log.info('supplierCategoryDomain', SC.get(this));
    }

    static factory () {
        return new SupplierCategoryDomain();
    }
}

export default SupplierCategoryDomain;
