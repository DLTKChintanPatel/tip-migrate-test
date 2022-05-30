// LINT_TAG 5B29DBF3D2BE8CCCF1BDF5DC718C82AD90DE442F237E9C629446C89DBB69B37C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TraceableBOMDomain {
    constructor () {
        this.clear();
        this.upperAttachmentBarSettings = [];
        this.lowerAttachmentBarSettings = [];
        this.ulCommentsAttachSettings = {};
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