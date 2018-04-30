
import $log from 'hlog';

const OC = new WeakMap();

class OperationCodeDomain {
    constructor() {
        OC.set(this, {});
        this.operationCodeGridData = []
        this.currentSelectedOperationRecord = {}
        this.currentRecordIndex = 0
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true
        this.deleteDisable = false
        this.saveDataDisable = true
    }

    clearDomain(){
        this.operationCodeGridData = []
        this.currentSelectedOperationRecord = {}
        this.currentRecordIndex = 0
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true
        this.deleteDisable = false
        this.saveDataDisable = true
    }

    dumpToLog() {
        $log.info('operationCodeDomain', OC.get(this));
    }

    static factory () {
        return new OperationCodeDomain();
    }
}

export default OperationCodeDomain
