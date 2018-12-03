// LINT_TAG C918DC51BC498EFA22C3560159B26AE26EA58929544679095C1C42C1A2447F76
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
        this.traceableBOMUpperGridData = [];
        this.query = {}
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