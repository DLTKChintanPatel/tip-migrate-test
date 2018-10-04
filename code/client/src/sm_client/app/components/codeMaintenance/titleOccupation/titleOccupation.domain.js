// LINT_TAG A10B96F3C9596D0ECC8CB6112075C9AD27986BA34861AA239F3CED7247C4A961
import $log from 'hlog';

const OC = new WeakMap();

class TitleOccupationDomain {
    constructor(){
        OC.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.titleOccupationGridData = [];
        this.firstLoad = true;
        this.currentRecordIndex = 0;
        this.currentSelectedTitleOccupationRecord = {};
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

    static factory () {
        return new TitleOccupationDomain();
    }
}

export default TitleOccupationDomain;
