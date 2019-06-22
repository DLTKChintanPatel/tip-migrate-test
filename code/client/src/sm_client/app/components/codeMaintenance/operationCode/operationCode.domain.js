// LINT_TAG 33F3F428B1F0417132F00D2EBA9B6870CE73C7E04413AC0245EFB2C94CD00A59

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
        this.accessType = "";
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
