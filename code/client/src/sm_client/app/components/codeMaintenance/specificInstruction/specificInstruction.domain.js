import $log from 'hlog';

const OC = new WeakMap();

class SpecificInstructionDomain {
    constructor(){
        OC.set(this, {});
        this.specificInstructionGridData = [];
    }

    clearDomain(){
        this.specificInstructionGridData = [];
    }

    dumpToLog() {
        $log.info('specificInstruction', OC.get(this));
    }

    static factory () {
        return new SpecificInstructionDomain();
    }
}

export default SpecificInstructionDomain;