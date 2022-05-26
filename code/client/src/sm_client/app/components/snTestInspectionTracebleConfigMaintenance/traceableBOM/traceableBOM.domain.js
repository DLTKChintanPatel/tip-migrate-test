// LINT_TAG E2C5D44C411C305A0F076E46C790DEC5F78331E7383B569E9F7321C1BA041BD5
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TraceableBOMDomain {
    constructor () {
        this.clear();
        this.upperAttachmentBarSettings = [];
        this.lowerAttachmentBarSettings = [];
        this.ulCommentsAttachSettings = {};
        this.memoText = null;
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentSelectedRecordOriginalData = {};
        this.traceableBOMUpperListGridData = [];
        this.traceableBOMUpperListOriginalGridData = [];
        this.traceableBOMUpperGridResults = [];
        this.query = {
            "active": true
        };
        this.itemConfigRequired = null;
        this.modKeyMemo = '';
        this.lowerLevelGridSettings = {};
        this.lowerRelSaveDeleteEnabled = true;
        this.memoText = null;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.memoTextEdited = false;
        this.itemConfigRequired = null;
        this.modKeyData = false;
        this.lowerRelSaveDeleteEnabled = true;
    }

    dumpToLog () {
        $log.info( 'traceableBOMDomain ', AP.get( this ) );
    }

    static factory () {
        return new TraceableBOMDomain();
    }
}

export default TraceableBOMDomain;