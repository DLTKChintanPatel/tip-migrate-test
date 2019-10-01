// LINT_TAG 6D24265E8532DED76986CBA96625FDCDA6A1B6BEF2442F174B7C2312965E0FE7

import $log from 'hlog';

const OC = new WeakMap();

class OperationCodeDomain {
    constructor() {
        OC.set(this, {});
        this.operationCodeGridData = [];
        this.currentSelectedOperationRecord = {};
        this.currentRecordIndex = 0;
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.accessType = "";
        this.isNewOperationCodeMode = false;
    }

    clearDomain() {
        this.operationCodeGridData = [];
        this.currentSelectedOperationRecord = {};
        this.currentRecordIndex = 0;
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.isNewOperationCodeMode = false;
    }

    dumpToLog() {
        $log.info('operationCodeDomain', OC.get(this));
    }

    static factory () {
        return new OperationCodeDomain();
    }
}

export default OperationCodeDomain;
