// LINT_TAG 97E865EC2372E41822B6C0C09E58FB4B462BCA53FC59C27FE30F49737EC2599F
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