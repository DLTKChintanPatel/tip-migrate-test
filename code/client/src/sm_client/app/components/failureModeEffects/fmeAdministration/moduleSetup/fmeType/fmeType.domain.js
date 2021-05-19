// LINT_TAG 3F4CAE2691467BC3AEA48EFE74D36C5A4F5D727C77B7419A56D406A8E8C022CA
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
        this.savedIsScreenReadOnly = false;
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