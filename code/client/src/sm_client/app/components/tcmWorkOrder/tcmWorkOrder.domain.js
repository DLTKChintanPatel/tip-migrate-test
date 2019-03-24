'use strict';

const TWO = new WeakMap();

class tcmWorkOrderDomain {
    constructor() {
        TWO.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.currentSelectedRecord = {
            parentWorkOrder: "",
            childWorkOrder: ""
        }
        this.originalGridData = [
            {
                'parent': 'Parent 1', 'child': 'Child 1', 'part_number': 'part1', 'desc': 'Description 1', 'order_quantity': 100,
                'date_released': new Date(), 'date_scheduled': new Date()
            },
            {
                'parent': 'Parent 2', 'child': 'Child 2', 'part_number': 'part2', 'desc': 'Description 2', 'order_quantity': 200,     'date_released': new Date(), 'date_scheduled': new Date()
            },
            {
                'parent': 'Parent 3', 'child': 'Child 3', 'part_number': 'part3', 'desc': 'Description 3', 'order_quantity': 300,     'date_released': new Date(), 'date_scheduled': new Date()
            }
        ];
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
        this.currentSelectedRecord.parentWorkOrder = "";
    }

    clearChildWorkOrder() {
        this.currentSelectedRecord.childWorkOrder = "";
    }

    static factory() {
        return new tcmWorkOrderDomain();
    }
}

export default tcmWorkOrderDomain;