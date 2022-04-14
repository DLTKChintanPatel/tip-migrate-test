// LINT_TAG 102FAB55B495062484ADB1F2ADFFB89E9AA57596F49A906D2612CB808B8B553E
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
        this.active = true;
        this.isActive = true;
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
