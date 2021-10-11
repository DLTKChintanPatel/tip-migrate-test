
// LINT_TAG A49C39945A0E763D0A7F7BF583B7D607C02FB29ADA5639D5F6AC8E2966490B16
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
        this.localizationService = {};
        this.saveDataWarningModalActive = false;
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