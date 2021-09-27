// LINT_TAG 479CF4B391A50E6EDC073ACDD89A2760D7681C76E7894D3F80B5AEFD74B2E7E0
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
            "usingCaTrace",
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
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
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
