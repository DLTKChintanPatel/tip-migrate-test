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
    }

    clearDomain() {
        this.initializeDomain();
    }

    dumpToLog() {
        $log.info('specificInstruction', OC.get(this));
    }

    static factory () {
        return new SpecificInstructionDomain();
    }
}

export default SpecificInstructionDomain;