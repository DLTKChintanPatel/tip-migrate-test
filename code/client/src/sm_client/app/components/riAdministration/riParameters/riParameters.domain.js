// LINT_TAG 81EA5DED3FDF7C36ED175DB058DDFC4DE8922CB93CEA9259BAC3F9B38AF5B9B5
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiParametersDomain {
    constructor() {
        AP.set(this, {});
        // Global
        this.isScreenReadOnly = true;
        this.riSetup = {};
        this.clear();
    }

    clear() {
        // General 
        this.recordIsEdited = false;
        this.loadRevisions = true;
        this.loadRiSetupByRevision = false;

        // Revision History
        this.currentSelectedRevision = {};
        this.revisionHistoryData = [];
        this.currentRevisionHistoryGridResults = [];
        this.currentRevisionHistoryIndex = 0;

        // DropDown options
        this.inspectionLevelList = [];
        this.methodList = [];
    }

    cancelChanges() {
        this.recordIsEdited = false;
        this.pageHeaderTextUpdated = false;
        this.pageFooterTextUpdated = false;
        this.commentsTextUpdated = false;
    }
    
    setRiSetup(riSetup) {
        this.riSetup = riSetup;
    }

    loadRevisionHistoryGrid() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.revisionHistoryData.slice(),
            paginate: false
        });
        this.currentRevisionHistoryGridResults = this.mapSource.store()._array;
    }

    dumpToLog() {
        $log.info('receivingInspectionDomain ', AP.get(this));
    }

    static factory() {
        return new RiParametersDomain();
    }
}

export default RiParametersDomain;
