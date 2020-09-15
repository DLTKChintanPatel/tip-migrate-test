// LINT_TAG F475D2E17B3DD8FF6ED39D79A1B05FAFD175ABA5736A8D51EB15E0F18FEFB5CD
'use strict';

const AP = new WeakMap();

class ApqTypeDomain {
    constructor () {
        this.clear();
        this.dataToConvert = [
            "alwVdFromNew",
            "alwVdFromWp",
            "alwVdFromWa",
            "alwVdFromWcl",
            "alwVdFromCls",
            "autoAssignAuthorWa",
            "autoAssignAuthorWcl",
            "restrictTaskCompletion",
            "editTaskPlanDateComplete",
            "activateParallelEmails",
            "restrictCls",
            "alwRvrsFromCls",
            "rvrsCmntPrmpt",
            "forceReverseComment",
            "reasCmntPrmpt",
            "forceReassignComment",
            "resetEscIfReassign",
            "limitReassignToAuthor",
            "sendEmailReassigned",
            "reqTaskActionDueDate",
            "sendTaskEmailAssigned",
            "sendTaskEmailPrior",
            "forceApqSummary",
            "lockSupplierFld",
            "lockPnFld",
            "lockContractFld",
            "lockProjectFld",
            "lockPoFld",
            "lockPlannerFld",
            "lockProgramFld",
            "lockCustomerNumber",
            "lockPoLineFld",
            "lockSiteCode",
            "lockBuyerFld"
        ];
    }

    clear() {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.apqTypeGridOriginalData = [];
        this.apqTypeGridData = [];
        this.apqTypeGridResults = [];
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedApqTypeGridOriginalData = [];
        this.savedApqTypeGridData = [];
        this.savedApqTypeGridResults = [];
        this.showHistory = false;
        this.mapSource = {};
    }

    updateApqTypeGridData() {
        if (this.currentSelectedRecordOriginalData.typeRev > 1) {
            if (this.apqTypeGridOriginalData && this.apqTypeGridOriginalData.length > 0) {
                let rowIndex = this.apqTypeGridOriginalData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.apqTypeGridOriginalData[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
            if (this.apqTypeGridData && this.apqTypeGridData.length > 0) {
                let rowIndex = this.apqTypeGridData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.apqTypeGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if (this.apqTypeGridResults && this.apqTypeGridResults.length > 0) {
                let rowIndex = this.apqTypeGridResults.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.apqTypeGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.apqTypeGridOriginalData.push(this.currentSelectedRecordOriginalData);
            this.apqTypeGridData.push(this.currentSelectedRecordOriginalData);
            this.apqTypeGridResults.push(this.currentSelectedRecordOriginalData);
            this.createMapSource();
        }
    }

    convertDataForUi(item) {
        for (let prop in item) {
            if (this.dataToConvert.includes(prop)) {
                item[prop] = item[prop] == "T" ? true : false;
            }
        }
    }

    convertDataForServer(item) {
        for (let prop in item) {
            if (this.dataToConvert.includes(prop)) {
                item[prop] = item[prop] ? "T" : "F";
            }
        }
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.apqTypeGridData.slice(),
            "paginate": false
        });
    }

    static factory() {
        return new ApqTypeDomain();
    }
}

export default ApqTypeDomain;