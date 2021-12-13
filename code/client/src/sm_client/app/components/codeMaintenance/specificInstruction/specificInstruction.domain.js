
// LINT_TAG 939C8D449A25FE1F566D81905F0D8FC2EFC765DE1ECF06B4D65C9F19DAA7D8BA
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
        this.currentSelectedSpecificInstructionRecord.RStatus = 'A';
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
        this.activeRecords = true;
        this.syncSpecificInstructionSelection = false;
        this.syncOperationStepSelection = false;
        this.operationStepsLoaded = false;
        this.isListCreatedOutsideOfPlan = false;
        this.allAttachmentBarSettings = [];
        this.alwEditRouteInspStepOnly = false;
        this.allowedOpMethods = [ "I", "S" ];
        this.usingChildren = false;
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
        if (this.currentSelectedSpecificInstructionRecord.planNumber && this.currentSelectedSpecificInstructionRecord.planApprovalStatus == null || this.currentSelectedSpecificInstructionRecord.planApprovalStatus == undefined) {
            this.currentSelectedSpecificInstructionRecord.planApprovalStatus = "NEW";
        }
    }

    cancelDataModified(self) {
        this.isDataModified = false;
        this.createNewDisable = !self.canCreateSpecificInstruction();
        this.deleteDisable = !self.canEditSpecInst();
        this.saveDataDisable = true;
    }

    static factory () {
        return new SpecificInstructionDomain();
    }
}

export default SpecificInstructionDomain;
