// LINT_TAG 1D5A1B673CE53DDF65B6E2E9B2963A520AB766D726B88556421D67DB420B5F69
'use strict';

class CmTypeDomain {
    constructor () {
        this.clear();

        this.booleanFields = this.getBooleanFields();
        this.detailedDateFields = [
            "dateModified",
        ];
    }

    getBooleanFields() {
        return [
            "autoAssignAuthorWa",
            "autoAssignAuthorWcl",
            "restrictTaskCompletion",
            "editTaskPlanDateComplete",
            "activateParallelEmails",
            "loginApprWpPriInterCont",
            "loginApprWclPriInterCont",
            "reqlinkedCaClsBefCompCm",
            "useCmTypeToCaTypeRel",
            "restrictCls",
            "alwRvrsFromCls",
            "rvrsCmntPrmpt",
            "forceReverseComment",
            "reasCmntPrmpt",
            "forceReassignComment",
            "limitReassignToAuthor",
            "forceCmSummary",
            "forceChangeDisposition",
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
            "lockBuyerFld",
            "sendTaskEmailPrior",
            "transferTextGenCA",
            "reqCategoryCode",
            "reqChangeClassification",
            "reqChangeDesc",
            "reqChangeEffectivity",
            "reqChangePriority",
            "reqDmNumber",
            "reqReasonForChange",
            "alwVdFromNew",
            "alwVdFromWp",
            "alwVdFromWa",
            "alwVdFromWcl",
            "alwVdFromCls",
            "resetEscIfReassign",
            "reqTaskActionDueDate",
            "sendTaskEmailAssigned",
            "sendEmailReassigned",
            "sendTaskEmailApproved",
            "usingCaTrace",
            "useEmailForCm"
        ];
    }

    clear() {
        this.showHistory = false;
        this.newRecord = false;
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.cmTypeGridData = [];
        this.cmTypeGridResults = [];
        this.gridSettings = {};

        this.savedIsScreenReadOnly = false;
        this.savedCmTypeGridResults = [];
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedCmTypeGridData = [];
        this.savedGridSettings = {};
        this.isCommentsUpdated = false;
        this.comments = "";
        this.isStyleEngineering = false;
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
            "store":    this.cmTypeGridData.slice(),
            "paginate": false
        });
        this.cmTypeGridResults = this.mapSource.store()._array.slice();
    }

    static factory() {
        return new CmTypeDomain();
    }
}

export default CmTypeDomain;
