// LINT_TAG A4632113C609EF0608F797E2000DA8DD275D416BF14791B8CADBBDC690BEC7B1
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

        // Revision History
        this.currentSelectedRevision = {};
        this.revisionHistoryData = [];
        this.currentRevisionHistoryGridResults = [];
        this.currentRevisionHistoryIndex = 0;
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

    dumpToLog() {
        $log.info('receivingInspectionDomain ', AP.get(this));
    }

    static factory() {
        return new RiParametersDomain();
    }
}

export default RiParametersDomain;
