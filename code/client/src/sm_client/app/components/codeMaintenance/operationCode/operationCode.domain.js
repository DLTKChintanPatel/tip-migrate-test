// LINT_TAG 4744834CCE9B0355BF844CF7150DEE88D12E22FBCE625DF2C244A86546C1BA1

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
        this.gridSettings = null;
        this.alwEditRouteInspStepOnly = false;
        this.allowedOperationMethods = [ "I", "S" ];
    }

    clearDomain() {
        this.operationCodeGridData = [];
        this.currentSelectedOperationRecord = {};
        this.currentRecordIndex = 0;
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true;
        this.deleteDisable = !this.isRecordEditableBasedOnOpMethod();
        this.saveDataDisable = true;
        this.isNewOperationCodeMode = false;
        this.showCurrentOperationSelected = true;
    }

    isRecordEditableBasedOnOpMethod() {
        return !this.alwEditRouteInspStepOnly
            || (this.currentSelectedOperationRecord
                && this.allowedOperationMethods.includes(this.currentSelectedOperationRecord.launchExternalType));
    }

    dumpToLog() {
        $log.info('operationCodeDomain', OC.get(this));
    }

    static factory () {
        return new OperationCodeDomain();
    }
}

export default OperationCodeDomain;
