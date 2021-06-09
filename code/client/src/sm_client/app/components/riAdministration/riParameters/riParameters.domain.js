// LINT_TAG D43EF95967AC634BD1A6BD6E1FEC5F1B77ED21650CB92C16F407236040F09513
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
