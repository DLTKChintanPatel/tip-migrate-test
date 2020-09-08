// LINT_TAG ACD247474A33555895129C2139F051E80160032B31B16FE60F5A20CF40243EFC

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
        this.isCategoryCreating = false;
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
