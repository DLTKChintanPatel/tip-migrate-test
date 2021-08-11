// LINT_TAG B657AEC49BD7459E85A10B7F2CFBFB1B84669E398ADC9A9481FF5086DE060154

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
        this.deleteDisable = false;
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
