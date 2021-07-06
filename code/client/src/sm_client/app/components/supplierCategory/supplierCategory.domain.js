// LINT_TAG 88ACE7691A30810FF9D60D10908AAA06A8E2CD29E05102FD49E3EEFB8CE70E0F

import $log from 'hlog';

const SC = new WeakMap();

class SupplierCategoryDomain {
    constructor() {
        SC.set(this, {});
        this.srCategorySpecificData = null;
        this.originalSrCategorySpecificData = {};
        this.isSrSetupReadOnly = false;
        this.resetDataModifiedFlags();
        this.categoryListGridData = [];
        this.currentSelectedCategoryRecord = null;
        this.isCategoryCreating = false;
        this.allAttachmentBarSettings = [];
        this.lastCheckedSupplierCategory = '';
    }

    dataModified() {
        this.saveDataDisable = false;
        this.createNewDisable = true;
        this.deleteDisable = true;
        this.dataEdited = true;
        this.lastCheckedSupplierCategory = '';
    }

    resetDataModifiedFlags() {
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.dataEdited = false;
        this.shouldUpdateCategoryList = false;
        this.lastCheckedSupplierCategory = '';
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
