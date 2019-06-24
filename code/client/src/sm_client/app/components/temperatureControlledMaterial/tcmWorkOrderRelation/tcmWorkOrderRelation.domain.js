// LINT_TAG C819E142C8D853FCE99C08814102FD0C54FFFA804918A16389C071AD1E786030
'use strict';

const TWO = new WeakMap();

class tcmWorkOrderRelationDomain {
    constructor() {
        TWO.set(this, {});
        this.initializeDomain();
        this.setBrowseModeButtonState();
    }

    initializeDomain() {
        this.currentInputField = {
            "parentWorkOrder": "",
            "childWorkOrder":  ""
        };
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
        this.currentSelectedModule = "";
        this.accessTypeChanged = false;
        this.canSubmit = false;

        this.currentBuffer = [];
    }

    clearParentWorkOrder() {
        this.currentInputField.parentWorkOrder = "";
    }

    clearChildWorkOrder() {
        this.currentInputField.childWorkOrder = "";
    }

    setBrowseModeButtonState() {
        //console.log("i'm here");
        let index = this.currentRecordIndex;
        if (this.originalGridData.length > 1) {
            // when grid has data at least 2 rows
            this.buttonDisableState = {
                "first":  index == 0,
                "prev":   index == 0,
                "next":   index == (this.originalGridData.length - 1),
                "last":   index == (this.originalGridData.length - 1),
                "new":    false,
                "delete": (this.originalGridData.length == 0) ||
                        (this.currentRecordIndex == -1),
                "accept": true,
                "cancel": true
            };
        } else {
            // when grid has only 1 row or no rows
            this.buttonDisableState = {
                "first":  true,
                "prev":   true,
                "next":   true,
                "last":   true,
                "new":    false,
                "delete": (this.originalGridData.length == 0) ||
                        (this.currentRecordIndex == -1),
                "accept": true,
                "cancel": true
            };
        }
    }

    setNewModeButtonState() {
        this.buttonDisableState = {
            "first":  true,
            "prev":   true,
            "next":   true,
            "last":   true,
            "new":    true,
            "delete": true,
            "accept": false,
            "cancel": false
        };
    }

    setEditModeButtonState() {
        this.buttonDisableState = {
            "first":  true,
            "prev":   true,
            "next":   true,
            "last":   true,
            "new":    true,
            "delete": true,
            "accept": false,
            "cancel": false
        };
    }

    static factory() {
        return new tcmWorkOrderRelationDomain();
    }
}

export default tcmWorkOrderRelationDomain;