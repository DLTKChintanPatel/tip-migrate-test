
// LINT_TAG AA62E70ADCB07F5C9C0CB79FBDA85D241239C3279B8E69535513A414D88C0EC0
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
        this.deleteDisable = false;
        this.saveDataDisable = true;
    }

    static factory () {
        return new SpecificInstructionDomain();
    }
}

export default SpecificInstructionDomain;
