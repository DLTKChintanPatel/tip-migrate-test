// LINT_TAG 277BA732FD6A0E396283983029EA943012282049559B9C083BE2F7D8FEC7490D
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

        // UI layout
        this.traceableResultUILayout = {};
        this.traceableResultUILayoutChanged = false;

        // UI layout
        this.nontraceableResultUILayout = {};
        this.nontraceableResultUILayoutChanged = false;

        // Memo text
        this.commentsTextUpdated = false;
        this.actualCommentsText = "";
        this.pageHeaderTextUpdated = false;
        this.actualPageHeaderText = "";
        this.pageFooterTextUpdated = false;
        this.actualPageFooterText = "";

        this.allAttachmentBarSettings = [];
    }

    cancelChanges() {
        this.recordIsEdited = false;
        this.pageHeaderTextUpdated = false;
        this.pageFooterTextUpdated = false;
        this.commentsTextUpdated = false;
        this.identificationUILayout = {};
        this.identificationUILayoutChanged = false;
        this.commentsTextUpdated = false;
        this.actualCommentsText = "";
        this.pageHeaderTextUpdated = false;
        this.actualPageHeaderText = "";
        this.pageFooterTextUpdated = false;
        this.actualPageFooterText = "";
        this.traceableResultUILayout = {};
        this.traceableResultUILayoutChanged = false;
        this.nontraceableResultUILayout = {};
        this.nontraceableResultUILayoutChanged = false;
    }

    setRiSetup(riSetup) {
        this.riSetup = riSetup;
    }

    loadRevisionHistoryGrid() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.revisionHistoryData.slice(),
            "paginate": false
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
