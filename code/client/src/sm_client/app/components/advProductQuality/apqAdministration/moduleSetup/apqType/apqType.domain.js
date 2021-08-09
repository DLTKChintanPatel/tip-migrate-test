// LINT_TAG 8FFDED2214E21B8EF983FE825D53FD8AE9A8D9AA1467A11AB4D1ED7101861D1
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
        this.isCommentsUpdated = false;
        this.comments = "";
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
        this.timeOfDayWarn = false;
        this.allAttachmentBarSettings = [];
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isCommentsUpdated = false;
        this.comments = "";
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