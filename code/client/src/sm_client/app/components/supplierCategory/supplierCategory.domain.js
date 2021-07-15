// LINT_TAG 5011A508F7AEC3D9C276854114177963BDC7F3270A06BA3BB5BD3CD2F1EA49A3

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
