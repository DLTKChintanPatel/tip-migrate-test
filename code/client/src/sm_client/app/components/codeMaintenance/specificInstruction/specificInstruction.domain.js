import $log from 'hlog';

const OC = new WeakMap();

class SpecificInstructionDomain {
    constructor(){
        OC.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.specificInstructionGridData = [];
        this.firstLoad = true;
        this.currentRecordIndex = 0;
        this.currentSelectedSpecificInstructionRecord = {};
        this.currentSpecificInstructionGridResults = [];
        this.saveDataDisable = true;
        this.isDataModified = false;
        this.deleteDisable = true;
        this.createNewDisable = false;
        this.isCopyHeaderDisable = true;
        this.isCreatingNewSpecificInstruction = false;
        this.snSetupObj = {};
    }

    clearDomain() {
        this.initializeDomain();
    }

    dumpToLog() {
        $log.info('specificInstruction', OC.get(this));
    }

    dataModified() {
        this.isDataModified = true;
        this.saveDataDisable = false;
    }

    static factory () {
        return new SpecificInstructionDomain();
    }
}

export default SpecificInstructionDomain;