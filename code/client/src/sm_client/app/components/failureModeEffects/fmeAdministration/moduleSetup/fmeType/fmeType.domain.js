
// LINT_TAG 8B70C6ACA17E9E50BB566F9C14139913A911BF9CEA313806F4DA773F99D165B4
'use strict';

const AP = new WeakMap();

class FmeTypeDomain {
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
            "forceFmeSummary",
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
        this.isCommentsUpdated = false;
        this.comments = "";
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.fmeTypeGridOriginalData = [];
        this.fmeTypeGridData = [];
        this.fmeTypeGridResults = [];
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedFmeTypeGridOriginalData = [];
        this.savedFmeTypeGridData = [];
        this.savedFmeTypeGridResults = [];
        this.showHistory = false;
        this.mapSource = {};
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
            "store":    this.fmeTypeGridData.slice(),
            "paginate": false
        });
    }

    static factory() {
        return new FmeTypeDomain();
    }
}

export default FmeTypeDomain;