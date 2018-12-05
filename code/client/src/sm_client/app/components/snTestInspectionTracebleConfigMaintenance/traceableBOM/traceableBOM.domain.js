// LINT_TAG 75E5845C629199B721061E55CBCB87B669C8EF07DFEFA10FF50E4BB01337F2AB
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
        this.traceableBOMUpperListGridData = [];
        this.query = {
            active: true
        }
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.ulMemoTextEdited = false;
    }

    dumpToLog () {
        $log.info( 'traceableBOMDomain ', AP.get( this ) );
    }

    static factory () {
        return new TraceableBOMDomain();
    }
}

export default TraceableBOMDomain;