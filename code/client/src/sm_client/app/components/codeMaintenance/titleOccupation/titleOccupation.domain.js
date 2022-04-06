// LINT_TAG 4F4AA3DE3D978B4BF98681B802598FDC7A61C8DBE620CDFF5198AC5A298E75E4
import $log from 'hlog';

const OC = new WeakMap();

class TitleOccupationDomain {
    constructor() {
        OC.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.titleOccupationGridData = [];
        this.firstLoad = true;
        this.currentRecordIndex = 0;
        this.currentSelectedTitleOccupationRecord = null;
        this.currentTitleOccupationGridResults = [];
        this.saveDataDisable = true;
        this.isDataModified = false;
        this.deleteDisable = true;
        this.createNewDisable = true;
        this.isCopyHeaderDisable = true;
        this.reactivateDisable = true;
        this.auditTrailDisable = true;
        this.isCreatingNewTitleOccupation = false;
        this.snSetupObj = {};
        this.gridSettings = {};
    }

    clearDomain() {
        this.initializeDomain();
    }

    dumpToLog() {
        $log.info('titleOccupation', OC.get(this));
    }

    dataModified() {
        this.isDataModified = true;
        this.createNewDisable = true;
        this.deleteDisable = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    static factory () {
        return new TitleOccupationDomain();
    }
}

export default TitleOccupationDomain;
