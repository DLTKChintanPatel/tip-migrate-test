// LINT_TAG EBDDF92A0804463CA4B0AF8CF50402E2451FA94CD5F34EF2F86082442E8A79AD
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
