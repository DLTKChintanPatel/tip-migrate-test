// LINT_TAG 87697C774A1857F814C030E7FDF56D51A6640FF7D3E43B36CF7B7984E2944097
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class LogEventsDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.queryData = {};
        this.active = true;
        this.activeQuery = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = null;
        this.originalLogEventGridData = [];
        this.currentLogEventGridResults = [];
        this.currentLogEventIndex = 0;
        this.currentSelectedLogEvent = null;
        this.recordMapSource = null;
        this.logEventMapSource = null;

        this.allAttachmentBarSettings = [];
    }

    createRecord() {
        this.recordCreationInProcess = true;
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
        this.mapSource = [];
        this.queryData = {};
        this.active = true;
        this.activeQuery = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = null;
    }

    dumpToLog () {
        $log.info( 'logEventsDomain ', AP.get( this ) );
    }

    setUiConfig ( type ) {
        this.uiConfig = type;
    }

    getUiConfig () {
        return this.uiConfig;
    }

    static factory () {
        return new LogEventsDomain();
    }
}

export default LogEventsDomain;
