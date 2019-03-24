'use strict';

const TWO = new WeakMap();

class tcmWorkOrderDomain {
    constructor() {
        TWO.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.currentSelectedTcmWorkOrderRecord = {
            parentWorkOrder: "",
            childWorkOrder: ""
        }
        this.tcmWorkOrderGridData = [
            {'parent': 'Parent 1', 'child': 'Child 1'},
            {'parent': 'Parent 2', 'child': 'Child 2'}
        ];
        this.firstLoad = true;
        this.currentRecordIndex = 0;
        this.currentSelectedTcmWorkOrderRecord = {};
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
        this.currentSelectedTcmWorkOrderRecord.parentWorkOrder = "";
    }

    clearChildWorkOrder() {
        this.currentSelectedTcmWorkOrderRecord.childWorkOrder = "";
    }

    static factory() {
        return new tcmWorkOrderDomain();
    }
}

export default tcmWorkOrderDomain;