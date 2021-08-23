// LINT_TAG E84CDCCAD513880BD4BB8478ACE52A10E271946E128C9BA0646F1B3DB2066B0B
'use strict';

class CmTypeDomain {
    constructor () {
        this.clear();

        this.booleanFields = [
            "autoAssignAuthorWa",
            "autoAssignAuthorWcl",
            "restrictTaskCompletion",
            "editTaskPlanDateComplete",
            "activateParallelEmails",
            "loginApprWpPriInterCont",
            "loginApprWclPriInterCont",
        ];
        this.detailedDateFields = [
            "dateModified",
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

        this.savedIsScreenReadOnly = false;
        this.savedCmTypeGridResults = [];
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedCmTypeGridData = [];

        // this.relationDataEdited = false;
        // this.isCommentsUpdated = false;
        // this.comments = "";
        // this.cmTypeGridOriginalData = [];
        // this.savedCmTypeGridOriginalData = [];
        // this.mapSource = {};
        // this.timeOfDayWarn = false;
        // this.allAttachmentBarSettings = [];
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        // this.isCommentsUpdated = false;
        // this.comments = "";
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