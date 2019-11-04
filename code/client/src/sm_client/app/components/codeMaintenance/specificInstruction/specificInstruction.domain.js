// LINT_TAG 30AD36300011B3EF3591916601F039D1E62C1FA7EDDDA3F38AFF64E1246DF9BB
import $log from 'hlog';

const OC = new WeakMap();

class SpecificInstructionDomain {
    constructor() {
        OC.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.specificInstructionGridData = [];
        this.firstLoad = true;
        this.currentRecordIndex = 0;
        this.currentSelectedSpecificInstructionRecord = {};
        this.currentSpecificInstructionGridResults = [];
        this.saveDataDisable = true;
        this.isDataModified = false;
        this.deleteDisable = true;
        this.createNewDisable = true;
        this.isCopyHeaderDisable = true;
        this.reactivateDisable = true;
        this.auditTrailDisable = true;
        this.isCreatingNewSpecificInstruction = false;
        this.snSetupObj = {};
        this.selectedStep = {};
        this.showCurrentOperationSelected = true;
        this.reloadOpSteps = true;

        this.hideField = {
            "routeCode":      true,
            "routingNumber":  true,
            "planNumber":     false,
            "approvalStatus": false,
            "approvalType":   false,
            "planRevision":   false
        };
    }

    clearDomain() {
        this.initializeDomain();
    }

    dumpToLog() {
        $log.info('specificInstruction', OC.get(this));
    }

    dataModified() {
        this.isDataModified = true;
        this.createNewDisable = true;
        this.deleteDisable = true;
        this.saveDataDisable = false;
        // WR-2019-MFG-PLAN-0031.07
        if (this.currentSelectedSpecificInstructionRecord.planNumber) {
            this.currentSelectedSpecificInstructionRecord.planApprovalStatus = "NEW";
        }
    }

    static factory () {
        return new SpecificInstructionDomain();
    }
}

export default SpecificInstructionDomain;
