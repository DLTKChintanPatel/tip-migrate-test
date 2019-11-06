// LINT_TAG 5A8FA17178078B62CF9EA15B7869A903165C34161E15E79B4BD8D77A42DB3081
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
        this.goToFormViewWithSingleInst = true;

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

    cancelDataModified() {
        this.isDataModified = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
    }

    static factory () {
        return new SpecificInstructionDomain();
    }
}

export default SpecificInstructionDomain;
