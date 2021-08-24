// LINT_TAG 8D1E58447D251691C9F600CCD65FD05AAC883749EDB9C97DE2145A21752AD40C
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