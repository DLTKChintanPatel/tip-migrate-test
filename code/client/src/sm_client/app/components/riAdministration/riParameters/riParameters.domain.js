// LINT_TAG D3900C86D5882AE1709B7E935EAAE94A0A52B2FB2E7135717BC612FA4A94B42A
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
        this.currentRiSetupSn = 0;

        // DropDown options
        this.inspectionLevelList = [];
        this.methodList = [];

        // UI layout
        this.identificationUILayout = {};
        this.identificationUILayoutChanged = false;
        this.identificationScreenName = "receivingInspectionIdentification";
    }

    cancelChanges() {
        this.recordIsEdited = false;
        this.pageHeaderTextUpdated = false;
        this.pageFooterTextUpdated = false;
        this.commentsTextUpdated = false;
        this.identificationUILayout = {};
        this.identificationUILayoutChanged = false;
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
