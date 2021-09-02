// LINT_TAG 8D2E0959ADEA9AEDC009BC14FD19A3EC0B8861D2E0440EF1580D2FEC25E9E2A0
'use strict';

class CmTypeDomain {
    constructor () {
        this.clear();

        this.booleanFields = this.getBooleaFields();
        this.detailedDateFields = [
            "dateModified",
        ];
    }

    getBooleaFields() {
        return [
            "autoAssignAuthorWa",
            "autoAssignAuthorWcl",
            "restrictTaskCompletion",
            "editTaskPlanDateComplete",
            "activateParallelEmails",
            "loginApprWpPriInterCont",
            "loginApprWclPriInterCont",
            "reqlinkedCaClsBefCompCm",
            "transferTextGenCA",
            "useCmTypeToCaTypeRel",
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
            "restrictCls",
            "alwRvrsFromCls",
            "rvrsCmntPrmpt",
            "forceReverseComment",
            "reasCmntPrmpt",
            "forceReassignComment",
            "resetEscIfReassign",
            "limitReassignToAuthor",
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
