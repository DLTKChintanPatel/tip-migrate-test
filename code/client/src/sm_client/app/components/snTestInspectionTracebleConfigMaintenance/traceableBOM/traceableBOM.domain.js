// LINT_TAG 1383E589F1B76FB30BF11E013AE5F59C3F4AC84D93CEA0738F66E960FC2B6E5B
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TraceableBOMDomain {
    constructor () {
        this.clear();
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
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.memoTextEdited = false;
        this.itemConfigRequired = null;
        this.modKeyData = false;
    }

    dumpToLog () {
        $log.info( 'traceableBOMDomain ', AP.get( this ) );
    }

    static factory () {
        return new TraceableBOMDomain();
    }
}

export default TraceableBOMDomain;