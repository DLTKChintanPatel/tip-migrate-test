// LINT_TAG 468FB11A0A5E6EF1F0A769D6FFDEA13C6387F7DA7DE1E0D27A1E89023F36A40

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
