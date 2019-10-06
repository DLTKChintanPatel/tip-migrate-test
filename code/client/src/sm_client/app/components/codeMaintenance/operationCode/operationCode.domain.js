// LINT_TAG AF553BBFF6175D6CE462F69C5FFF88FDD5C290894C81B80A482B2165A8BA3E2D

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
        this.showCurrentOperationSelected = true;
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
        this.showCurrentOperationSelected = true;
    }

    dumpToLog() {
        $log.info('operationCodeDomain', OC.get(this));
    }

    static factory () {
        return new OperationCodeDomain();
    }
}

export default OperationCodeDomain;
