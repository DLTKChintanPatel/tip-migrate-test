// LINT_TAG B016610658E612AAD80D509BC00C2FF62908AA705D4E15BBD5BA92B45C3CE542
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
