// LINT_TAG DD59D739F71960CB9A9ACCC6DD07D2A4821CD18331C23E772480CC613C87D80B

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
        this.deleteDisable = !this.checkRecordIsEditable();
        this.saveDataDisable = true;
        this.isNewOperationCodeMode = false;
        this.showCurrentOperationSelected = true;
    }

    checkRecordIsEditable() {
        return !this.alwEditRouteInspStepOnly || (this.allowedOperationMethods.includes(this.currentSelectedOperationRecord.launchExternalType));
    }

    dumpToLog() {
        $log.info('operationCodeDomain', OC.get(this));
    }

    static factory () {
        return new OperationCodeDomain();
    }
}

export default OperationCodeDomain;
