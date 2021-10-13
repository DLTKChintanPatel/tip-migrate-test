// LINT_TAG C322B3F180D33A504E0C35B15103800192D95C6813270D7096284FDF56D6A71F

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
        this.gridSettings = {};
        this.originalCategoryListGridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedCategoryRecord = null;
        this.localizationService = {};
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
