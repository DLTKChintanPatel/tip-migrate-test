'use strict';

const TWO = new WeakMap();

class tcmWorkOrderDomain {
    constructor() {
        TWO.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.currentInputField = {
            parentWorkOrder: "",
            childWorkOrder: ""
        }
        this.originalGridData = [];
        this.firstLoad = true;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentTcmWorkOrderGridResults = [];
        this.saveDataDisable = true;
        this.isDataModified = false;
        this.deleteDisable = true;
        this.createNewDisable = true;
        this.isCopyHeaderDisable = true;
        this.reactivateDisable = true;
        this.auditTrailDisable = true;
        this.isCreatingNewSpecificInstruction = false;
        this.moduleList = [];
        this.currentSelectedModule="";
        this.accessTypeChanged = false;
      }

    clearParentWorkOrder() {
        this.currentInputField.parentWorkOrder = "";
    }

    clearChildWorkOrder() {
        this.currentInputField.childWorkOrder = "";
    }

    static factory() {
        return new tcmWorkOrderDomain();
    }
}

export default tcmWorkOrderDomain;